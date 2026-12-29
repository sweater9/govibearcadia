    (() => {
      'use strict';

      const canvas = document.getElementById('gameCanvas');
      const ctx = canvas.getContext('2d');

      const startOverlay = document.getElementById('start-overlay');
      const statusOverlay = document.getElementById('status-overlay');
      const statusTitle = document.getElementById('status-title');
      const statusSub = document.getElementById('status-sub');
      const statusBtn = document.getElementById('status-btn');
      const startBtn = document.getElementById('startBtn');
      const muteBtn = document.getElementById('mute-btn');
      const editBtn = document.getElementById('edit-btn');
      const editorBar = document.getElementById('editor-bar');
      const touchControls = document.getElementById('touch-controls');

      const hudSector = document.getElementById('hud-sector');
      const hudNodes = document.getElementById('hud-nodes');
      const hudBest = document.getElementById('hud-best');
      const dashFill = document.getElementById('dash-fill');

      const TILE = 40;
      const COLS = 20; // 20 * 40 = 800
      const ROWS = 15; // 15 * 40 = 600
      const BEST_KEY = 'shade_spark_best_sector_v1';
      const CUSTOM_MAP_KEY = 'shade_spark_custom_map_v1';

      let mode = 'menu'; // 'menu' | 'playing' | 'caught' | 'cleared' | 'editor'
      let editorTool = 'wall';
      let isPainting = false;
      let usingCustomMap = false;
      let sector = 1;
      let bestSector = Math.max(1, parseInt(localStorage.getItem(BEST_KEY) || '1', 10) || 1);
      // The arcade keeps one sound setting for every game; start from it so the label tells the truth.
      let muted = false;
      try { muted = localStorage.getItem('govibearcadia.sound') !== 'on'; } catch {}
      let elapsed = 0;

      const keys = Object.create(null);
      let map = [];
      let nodes = [];
      let enemies = [];
      let particles = [];
      let trails = [];
      let exitGate = { x: 0, y: 0, r: 18, open: false };

      const player = {
        x: TILE * 1.5,
        y: TILE * 1.5,
        vx: 0,
        vy: 0,
        r: 11,
        dashTimer: 0,
        dashCooldown: 0,
        dirX: 1,
        dirY: 0,
      };

      // --- "Synthetic Noir" Dynamic Web Audio Synthesizer ---
      let audioCtx = null;
      let humOsc = null;
      let humFilter = null;
      let humGain = null;
      let alertCarrier = null;
      let alertLfo = null;
      let alertLfoGain = null;
      let alertGain = null;

      function initAudio() {
        try {
          if (!audioCtx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return;
            audioCtx = new AC();

            // Filtered sine stealth hum (BiquadFilterNode lowpass opens with speed/tension)
            humOsc = audioCtx.createOscillator();
            humFilter = audioCtx.createBiquadFilter();
            humGain = audioCtx.createGain();
            humOsc.type = 'sine';
            humOsc.frequency.value = 110;
            humFilter.type = 'lowpass';
            humFilter.frequency.value = 420;
            humFilter.Q.value = 2.5;
            humGain.gain.value = 0;
            humOsc.connect(humFilter);
            humFilter.connect(humGain);
            humGain.connect(audioCtx.destination);
            humOsc.start();

            // FM-modulated sawtooth alert siren (proper modulator -> gain -> carrier.frequency)
            alertCarrier = audioCtx.createOscillator();
            alertLfo = audioCtx.createOscillator();
            alertLfoGain = audioCtx.createGain();
            alertGain = audioCtx.createGain();
            alertCarrier.type = 'sawtooth';
            alertCarrier.frequency.value = 320;
            alertLfo.type = 'sine';
            alertLfo.frequency.value = 5.5;
            alertLfoGain.gain.value = 85;
            alertGain.gain.value = 0;
            alertLfo.connect(alertLfoGain);
            alertLfoGain.connect(alertCarrier.frequency);
            alertCarrier.connect(alertGain);
            alertGain.connect(audioCtx.destination);
            alertCarrier.start();
            alertLfo.start();
          }
          if (audioCtx.state === 'suspended') {
            audioCtx.resume().catch(() => {});
          }
        } catch {
          // ignore audio failures
        }
      }

      function updateHum(speed, alerted) {
        if (!audioCtx || !humOsc || !humFilter || !humGain || !alertGain || !alertCarrier) return;
        const now = audioCtx.currentTime;
        if (muted || mode !== 'playing') {
          humGain.gain.setTargetAtTime(0, now, 0.08);
          alertGain.gain.setTargetAtTime(0, now, 0.08);
          return;
        }
        // Dynamic stealth hum mix
        const humFreq = alerted ? 190 + speed * 0.45 : 95 + speed * 0.32;
        const cutoff = alerted ? 1450 : Math.min(1200, 360 + speed * 3.1);
        const humVol = alerted ? 0.04 : Math.min(0.036, 0.008 + speed * 0.00012);
        humOsc.frequency.setTargetAtTime(humFreq, now, 0.08);
        humFilter.frequency.setTargetAtTime(cutoff, now, 0.1);
        humGain.gain.setTargetAtTime(humVol, now, 0.08);

        // FM siren smoothly rises in pitch & volume only while detected
        alertCarrier.frequency.setTargetAtTime(alerted ? 390 + Math.sin(elapsed * 8) * 65 : 280, now, 0.09);
        alertGain.gain.setTargetAtTime(alerted ? 0.028 : 0, now, 0.1);
      }

      function playTone(freqStart, freqEnd, duration, type = 'triangle', volume = 0.12) {
        if (muted || !audioCtx) return;
        try {
          const now = audioCtx.currentTime;
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(freqStart, now);
          osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
          gain.gain.setValueAtTime(volume, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + duration + 0.02);
        } catch {
          // ignore
        }
      }

      function playHackSuccess() {
        // Sharp square-wave burst with rapid pitch drop + harmonic confirmation
        playTone(860, 220, 0.14, 'square', 0.075);
        setTimeout(() => playTone(920, 1340, 0.16, 'triangle', 0.08), 65);
      }

      function playDash() {
        playTone(280, 620, 0.12, 'sawtooth', 0.05);
      }

      function playDetected() {
        playTone(300, 95, 0.35, 'sawtooth', 0.14);
      }

      function playSectorClear() {
        playTone(523, 523, 0.12, 'triangle', 0.11);
        setTimeout(() => playTone(659, 659, 0.14, 'triangle', 0.11), 90);
        setTimeout(() => playTone(784, 1046, 0.28, 'sine', 0.12), 180);
      }

      // --- Level Generation ---
      function isWall(tx, ty) {
        if (tx < 0 || ty < 0 || tx >= COLS || ty >= ROWS) return true;
        return map[ty][tx] === 1;
      }

      function tileCenter(tx, ty) {
        return { x: tx * TILE + TILE * 0.5, y: ty * TILE + TILE * 0.5 };
      }

      function randomOpenTile(minDistFromPlayer = 0) {
        for (let tries = 0; tries < 200; tries++) {
          const tx = 1 + Math.floor(Math.random() * (COLS - 2));
          const ty = 1 + Math.floor(Math.random() * (ROWS - 2));
          if (map[ty][tx] !== 0) continue;
          const c = tileCenter(tx, ty);
          if (Math.hypot(c.x - player.x, c.y - player.y) < minDistFromPlayer) continue;
          return { tx, ty, x: c.x, y: c.y };
        }
        return { tx: COLS - 2, ty: ROWS - 2, ...tileCenter(COLS - 2, ROWS - 2) };
      }

      function generateSector(sec, densityOverride = null) {
        map = Array.from({ length: ROWS }, () => new Array(COLS).fill(0));

        // Solid perimeter walls
        for (let x = 0; x < COLS; x++) {
          map[0][x] = 1;
          map[ROWS - 1][x] = 1;
        }
        for (let y = 0; y < ROWS; y++) {
          map[y][0] = 1;
          map[y][COLS - 1] = 1;
        }

        // Clean architectural cover blocks (guaranteed open stealth corridors)
        const pillarCount = densityOverride !== null
          ? densityOverride
          : Math.min(24, 14 + sec * 2);
        for (let i = 0; i < pillarCount; i++) {
          const tx = 2 + Math.floor(Math.random() * (COLS - 4));
          const ty = 2 + Math.floor(Math.random() * (ROWS - 4));
          // Keep spawn and exit corners clear
          if (tx <= 3 && ty <= 3) continue;
          if (tx >= COLS - 4 && ty >= ROWS - 4) continue;
          map[ty][tx] = 1;
          if (Math.random() > 0.45 && tx + 1 < COLS - 3) map[ty][tx + 1] = 1;
          else if (Math.random() > 0.5 && ty + 1 < ROWS - 3) map[ty + 1][tx] = 1;
        }

        // Ensure open inner loop highway so every node & exit is reachable
        for (let x = 1; x < COLS - 1; x++) {
          map[1][x] = 0;
          map[ROWS - 2][x] = 0;
        }
        for (let y = 1; y < ROWS - 1; y++) {
          map[y][1] = 0;
          map[y][COLS - 2] = 0;
        }

        // Reset player at top-left safe zone
        const spawn = tileCenter(1, 1);
        player.x = spawn.x;
        player.y = spawn.y;
        player.vx = 0;
        player.vy = 0;
        player.dashTimer = 0;
        player.dashCooldown = 0;
        player.dirX = 1;
        player.dirY = 0;

        // Exit gate at bottom-right
        const exitPos = tileCenter(COLS - 2, ROWS - 2);
        exitGate = { x: exitPos.x, y: exitPos.y, r: 16, open: false };

        // Place hackable Data Nodes
        nodes = [];
        const nodeCount = Math.min(7, 3 + Math.floor(sec * 0.7));
        for (let i = 0; i < nodeCount; i++) {
          const t = randomOpenTile(170);
          const tooClose =
            Math.hypot(t.x - exitGate.x, t.y - exitGate.y) < 90 ||
            nodes.some((n) => Math.hypot(n.x - t.x, n.y - t.y) < 95);
          if (tooClose && i < 60) {
            nodes.push({ x: t.x, y: t.y, hacked: false, pulse: i * 1.3 });
          } else {
            nodes.push({ x: t.x, y: t.y, hacked: false, pulse: i * 1.3 });
          }
        }

        // Spawn patrolling sentinel drones
        enemies = [];
        const enemyCount = Math.min(7, 2 + sec);
        for (let i = 0; i < enemyCount; i++) {
          const start = randomOpenTile(210);
          const patrol = randomOpenTile(160);
          enemies.push({
            x: start.x,
            y: start.y,
            r: 12,
            angle: Math.atan2(patrol.y - start.y, patrol.x - start.x),
            baseSpeed: 68 + sec * 9 + (i % 2) * 14,
            chaseSpeed: 138 + sec * 11,
            visionRange: 155 + Math.min(60, sec * 8),
            visionHalfFov: 0.42,
            waypoints: [
              { x: start.x, y: start.y },
              { x: patrol.x, y: patrol.y },
            ],
            wpIndex: 1,
            alerted: false,
            alertTimer: 0,
            lastSeenX: start.x,
            lastSeenY: start.y,
          });
        }

        particles = [];
        trails = [];
        updateHud();
      }

      // --- Collision & Line-of-Sight ---
      function resolveWallCollision(entity) {
        const r = entity.r;
        const minTx = Math.floor((entity.x - r) / TILE);
        const maxTx = Math.floor((entity.x + r) / TILE);
        const minTy = Math.floor((entity.y - r) / TILE);
        const maxTy = Math.floor((entity.y + r) / TILE);

        for (let ty = minTy; ty <= maxTy; ty++) {
          for (let tx = minTx; tx <= maxTx; tx++) {
            if (!isWall(tx, ty)) continue;
            const left = tx * TILE;
            const top = ty * TILE;
            const closestX = Math.max(left, Math.min(entity.x, left + TILE));
            const closestY = Math.max(top, Math.min(entity.y, top + TILE));
            const dx = entity.x - closestX;
            const dy = entity.y - closestY;
            const distSq = dx * dx + dy * dy;
            if (distSq < r * r) {
              const dist = Math.sqrt(distSq) || 0.0001;
              const push = r - dist;
              entity.x += (dx / dist) * push;
              entity.y += (dy / dist) * push;
            }
          }
        }
      }

      function hasLineOfSight(x1, y1, x2, y2) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        const dist = Math.hypot(dx, dy);
        const steps = Math.max(2, Math.ceil(dist / 10));
        for (let i = 1; i < steps; i++) {
          const t = i / steps;
          const tx = Math.floor((x1 + dx * t) / TILE);
          const ty = Math.floor((y1 + dy * t) / TILE);
          if (isWall(tx, ty)) return false;
        }
        return true;
      }

      function spawnBurst(x, y, color, count = 16) {
        for (let i = 0; i < count; i++) {
          const a = Math.random() * Math.PI * 2;
          const spd = 40 + Math.random() * 140;
          particles.push({
            x,
            y,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd,
            color,
            size: 2 + Math.random() * 3.5,
            life: 0.35 + Math.random() * 0.35,
            maxLife: 0.7,
          });
        }
      }

      function triggerDash() {
        if (mode !== 'playing' || player.dashCooldown > 0) return;
        player.dashTimer = 0.16;
        player.dashCooldown = 1.6;
        playDash();
        spawnBurst(player.x, player.y, '#00f5ff', 10);
      }

      function updateHud() {
        const done = nodes.filter((n) => n.hacked).length;
        hudSector.textContent = String(sector);
        hudNodes.textContent = `${done}/${nodes.length}`;
        hudBest.textContent = String(bestSector);
        const dashReady = 1 - Math.min(1, player.dashCooldown / 1.6);
        dashFill.style.width = `${Math.round(dashReady * 100)}%`;
      }

      function showStatus(nextMode, title, sub, btnLabel) {
        mode = nextMode;
        statusTitle.textContent = title;
        statusSub.textContent = sub;
        statusBtn.textContent = btnLabel;
        statusOverlay.classList.remove('hidden');
        touchControls.classList.remove('active');
      }

      function startGame(resetSector = false) {
        initAudio();
        if (resetSector) sector = 1;
        generateSector(sector);
        mode = 'playing';
        startOverlay.classList.add('hidden');
        statusOverlay.classList.add('hidden');
        touchControls.classList.add('active');
      }

      // --- Update ---
      function update(dt) {
        elapsed += dt;
        if (mode !== 'playing') {
          updateHum(0, false);
          return;
        }

        // Cooldowns
        player.dashTimer = Math.max(0, player.dashTimer - dt);
        player.dashCooldown = Math.max(0, player.dashCooldown - dt);

        // Input direction
        let ix = 0;
        let iy = 0;
        if (keys['ArrowUp'] || keys['KeyW']) iy -= 1;
        if (keys['ArrowDown'] || keys['KeyS']) iy += 1;
        if (keys['ArrowLeft'] || keys['KeyA']) ix -= 1;
        if (keys['ArrowRight'] || keys['KeyD']) ix += 1;
        const mag = Math.hypot(ix, iy);
        if (mag > 0) {
          ix /= mag;
          iy /= mag;
          player.dirX = ix;
          player.dirY = iy;
        }

        const speedTarget = player.dashTimer > 0 ? 430 : 210;
        if (player.dashTimer > 0) {
          player.vx = player.dirX * speedTarget;
          player.vy = player.dirY * speedTarget;
          trails.push({ x: player.x, y: player.y, life: 0.22, maxLife: 0.22 });
        } else {
          const accel = 1600;
          player.vx += (ix * speedTarget - player.vx) * Math.min(1, accel * dt / speedTarget);
          player.vy += (iy * speedTarget - player.vy) * Math.min(1, accel * dt / speedTarget);
        }

        player.x += player.vx * dt;
        player.y += player.vy * dt;
        resolveWallCollision(player);

        // Check Data Nodes
        let remaining = 0;
        for (const n of nodes) {
          if (n.hacked) continue;
          if (Math.hypot(player.x - n.x, player.y - n.y) < player.r + 16) {
            n.hacked = true;
            playHackSuccess();
            spawnBurst(n.x, n.y, '#ffe066', 20);
          } else {
            remaining++;
          }
        }
        if (remaining === 0 && !exitGate.open) {
          exitGate.open = true;
          spawnBurst(exitGate.x, exitGate.y, '#00ff9d', 24);
          playTone(720, 1180, 0.24, 'triangle', 0.12);
        }

        // Check extraction victory
        if (exitGate.open && Math.hypot(player.x - exitGate.x, player.y - exitGate.y) < player.r + exitGate.r) {
          playSectorClear();
          spawnBurst(exitGate.x, exitGate.y, '#00ff9d', 36);
          sector += 1;
          if (sector > bestSector) {
            bestSector = sector;
            try { localStorage.setItem(BEST_KEY, String(bestSector)); } catch {}
          }
          showStatus(
            'cleared',
            'Sector Cleared!',
            `Extraction complete. Ready for Sector ${sector}?`,
            `Enter Sector ${sector}`
          );
          updateHud();
          return;
        }

        // Sentinel AI + Vision Cone detection
        let anyAlert = false;
        for (const e of enemies) {
          const dx = player.x - e.x;
          const dy = player.y - e.y;
          const dist = Math.hypot(dx, dy);
          const angleToPlayer = Math.atan2(dy, dx);
          let diff = angleToPlayer - e.angle;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;

          const canSee =
            dist < e.visionRange &&
            Math.abs(diff) < e.visionHalfFov &&
            hasLineOfSight(e.x, e.y, player.x, player.y);

          if (canSee) {
            e.alerted = true;
            e.alertTimer = 2.6;
            e.lastSeenX = player.x;
            e.lastSeenY = player.y;
          } else if (e.alertTimer > 0) {
            e.alertTimer -= dt;
            if (e.alertTimer <= 0) e.alerted = false;
          }

          if (e.alerted) anyAlert = true;

          const target = e.alerted
            ? { x: e.lastSeenX, y: e.lastSeenY }
            : e.waypoints[e.wpIndex];
          const tdx = target.x - e.x;
          const tdy = target.y - e.y;
          const tdist = Math.hypot(tdx, tdy);

          if (tdist < 14 && !e.alerted) {
            e.wpIndex = (e.wpIndex + 1) % e.waypoints.length;
          } else if (tdist > 2) {
            const spd = e.alerted ? e.chaseSpeed : e.baseSpeed;
            const desiredAngle = Math.atan2(tdy, tdx);
            let adiff = desiredAngle - e.angle;
            while (adiff > Math.PI) adiff -= Math.PI * 2;
            while (adiff < -Math.PI) adiff += Math.PI * 2;
            e.angle += adiff * Math.min(1, dt * (e.alerted ? 9 : 4.5));
            e.x += (tdx / tdist) * spd * dt;
            e.y += (tdy / tdist) * spd * dt;
            resolveWallCollision(e);
          }

          if (dist < player.r + e.r - 2) {
            playDetected();
            spawnBurst(player.x, player.y, '#ff3b5c', 28);
            showStatus(
              'caught',
              'Detected!',
              `A sentinel intercepted you in Sector ${sector}.`,
              'Retry Sector'
            );
            return;
          }
        }

        // Particles & dash trails
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.life -= dt;
          if (p.life <= 0) { particles.splice(i, 1); continue; }
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vx *= 0.94;
          p.vy *= 0.94;
        }
        for (let i = trails.length - 1; i >= 0; i--) {
          trails[i].life -= dt;
          if (trails[i].life <= 0) trails.splice(i, 1);
        }

        updateHum(Math.hypot(player.vx, player.vy), anyAlert);
        updateHud();
      }

      // --- Draw ---
      function drawVisionCone(e) {
        const rays = 18;
        ctx.beginPath();
        ctx.moveTo(e.x, e.y);
        for (let i = 0; i <= rays; i++) {
          const a = e.angle - e.visionHalfFov + (i / rays) * e.visionHalfFov * 2;
          let rx = e.x;
          let ry = e.y;
          for (let d = 10; d <= e.visionRange; d += 8) {
            const nx = e.x + Math.cos(a) * d;
            const ny = e.y + Math.sin(a) * d;
            if (isWall(Math.floor(nx / TILE), Math.floor(ny / TILE))) {
              break;
            }
            rx = nx;
            ry = ny;
          }
          ctx.lineTo(rx, ry);
        }
        ctx.closePath();
        const grad = ctx.createRadialGradient(e.x, e.y, 4, e.x, e.y, e.visionRange);
        if (e.alerted) {
          grad.addColorStop(0, 'rgba(255, 45, 85, 0.45)');
          grad.addColorStop(1, 'rgba(255, 45, 85, 0.03)');
        } else {
          grad.addColorStop(0, 'rgba(255, 196, 61, 0.30)');
          grad.addColorStop(1, 'rgba(255, 196, 61, 0.02)');
        }
        ctx.fillStyle = grad;
        ctx.fill();
      }

      function draw() {
        // Dark stealth grid background
        ctx.fillStyle = '#080e16';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.strokeStyle = 'rgba(0, 255, 213, 0.055)';
        ctx.lineWidth = 1;
        for (let x = 0; x <= canvas.width; x += TILE) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, canvas.height);
          ctx.stroke();
        }
        for (let y = 0; y <= canvas.height; y += TILE) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(canvas.width, y);
          ctx.stroke();
        }

        // Vision cones underneath walls & actors
        for (const e of enemies) drawVisionCone(e);

        // Walls
        for (let ty = 0; ty < ROWS; ty++) {
          for (let tx = 0; tx < COLS; tx++) {
            if (map[ty][tx] !== 1) continue;
            const px = tx * TILE;
            const py = ty * TILE;
            ctx.fillStyle = '#152233';
            ctx.fillRect(px + 1, py + 1, TILE - 2, TILE - 2);
            ctx.strokeStyle = 'rgba(0, 245, 255, 0.22)';
            ctx.strokeRect(px + 1.5, py + 1.5, TILE - 3, TILE - 3);
          }
        }

        // Exit gate
        const pulse = 0.75 + Math.sin(elapsed * 5) * 0.25;
        ctx.save();
        ctx.translate(exitGate.x, exitGate.y);
        ctx.strokeStyle = exitGate.open ? '#00ff9d' : 'rgba(130, 170, 190, 0.45)';
        ctx.lineWidth = exitGate.open ? 3 : 2;
        if (exitGate.open) {
          ctx.shadowBlur = 18;
          ctx.shadowColor = '#00ff9d';
        }
        ctx.beginPath();
        ctx.arc(0, 0, exitGate.r * (exitGate.open ? pulse * 0.2 + 0.9 : 1), 0, Math.PI * 2);
        ctx.stroke();
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = exitGate.open ? '#00ff9d' : 'rgba(180, 210, 220, 0.55)';
        ctx.fillText(exitGate.open ? 'EXIT' : 'LOCK', 0, 3);
        ctx.restore();

        // Data Nodes
        for (const n of nodes) {
          if (n.hacked) continue;
          const bob = Math.sin(elapsed * 4 + n.pulse) * 3;
          ctx.save();
          ctx.translate(n.x, n.y + bob);
          ctx.rotate(elapsed * 1.4 + n.pulse);
          ctx.shadowBlur = 14;
          ctx.shadowColor = '#ffe066';
          ctx.fillStyle = '#ffe066';
          ctx.fillRect(-7, -7, 14, 14);
          ctx.fillStyle = '#fff9db';
          ctx.fillRect(-3.5, -3.5, 7, 7);
          ctx.restore();
        }

        // Player dash afterimage trails
        for (const tr of trails) {
          ctx.save();
          ctx.globalAlpha = (tr.life / tr.maxLife) * 0.45;
          ctx.fillStyle = '#00f5ff';
          ctx.beginPath();
          ctx.arc(tr.x, tr.y, player.r * 0.9, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Player
        ctx.save();
        ctx.shadowBlur = player.dashTimer > 0 ? 24 : 16;
        ctx.shadowColor = '#00f5ff';
        ctx.fillStyle = player.dashTimer > 0 ? '#a8ffff' : '#00f5ff';
        ctx.beginPath();
        ctx.arc(player.x, player.y, player.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(player.x + player.dirX * 3.5, player.y + player.dirY * 3.5, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Enemies
        for (const e of enemies) {
          ctx.save();
          ctx.shadowBlur = e.alerted ? 22 : 12;
          ctx.shadowColor = e.alerted ? '#ff2d55' : '#ff6b35';
          ctx.fillStyle = e.alerted ? '#ff2d55' : '#ff5252';
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#fff';
          ctx.beginPath();
          ctx.arc(e.x + Math.cos(e.angle) * 5, e.y + Math.sin(e.angle) * 5, 3.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Particles
        for (const p of particles) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // Main loop
      let lastTs = performance.now();
      function loop(ts) {
        const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
        lastTs = ts;
        update(dt);
        draw();
        requestAnimationFrame(loop);
      }

      // Input handlers
      window.addEventListener('keydown', (e) => {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
          e.preventDefault();
        }
        keys[e.code] = true;
        if (!e.repeat) {
          if (e.code === 'Space' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
            triggerDash();
          } else if (e.code === 'KeyM') {
            muted = !muted;
            muteBtn.textContent = muted ? 'SFX OFF' : 'SFX ON';
          } else if (e.code === 'KeyR' && mode !== 'menu') {
            startGame(false);
          }
        }
      }, { passive: false });

      window.addEventListener('keyup', (e) => {
        keys[e.code] = false;
      });

      // Touch controls
      document.querySelectorAll('.tbtn[data-key]').forEach((btn) => {
        const code = btn.getAttribute('data-key');
        const down = (e) => { e.preventDefault(); initAudio(); keys[code] = true; };
        const up = (e) => { e.preventDefault(); keys[code] = false; };
        btn.addEventListener('pointerdown', down);
        btn.addEventListener('pointerup', up);
        btn.addEventListener('pointercancel', up);
        btn.addEventListener('lostpointercapture', up);
      });
      const dashBtn = document.querySelector('.tbtn[data-dash]');
      if (dashBtn) {
        dashBtn.addEventListener('pointerdown', (e) => { e.preventDefault(); initAudio(); triggerDash(); });
      }

      // --- "Procedural Studio" Level Editor ---
      function enterEditor() {
        initAudio();
        mode = 'editor';
        startOverlay.classList.add('hidden');
        statusOverlay.classList.add('hidden');
        touchControls.classList.remove('active');
        editorBar.classList.add('active');
        editBtn.classList.add('active');
        editBtn.textContent = 'EXIT';
        updateHud();
      }

      function exitEditorToPlay(keepCurrent = false) {
        editorBar.classList.remove('active');
        editBtn.classList.remove('active');
        editBtn.textContent = 'STUDIO';
        if (!keepCurrent) {
          usingCustomMap = false;
          generateSector(sector);
        } else {
          const spawn = tileCenter(1, 1);
          player.x = spawn.x;
          player.y = spawn.y;
          player.vx = 0;
          player.vy = 0;
          nodes.forEach((n) => { n.hacked = false; });
          exitGate.open = false;
          enemies.forEach((e) => {
            e.alerted = false;
            e.alertTimer = 0;
            e.x = e.waypoints[0].x;
            e.y = e.waypoints[0].y;
          });
          usingCustomMap = true;
        }
        mode = 'playing';
        touchControls.classList.add('active');
        updateHud();
      }

      function applyEditorTool(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        const cx = ((clientX - rect.left) / rect.width) * canvas.width;
        const cy = ((clientY - rect.top) / rect.height) * canvas.height;
        const tx = Math.floor(cx / TILE);
        const ty = Math.floor(cy / TILE);
        if (tx <= 0 || ty <= 0 || tx >= COLS - 1 || ty >= ROWS - 1) return;
        if ((tx === 1 && ty === 1) || (tx === COLS - 2 && ty === ROWS - 2)) return;

        const center = tileCenter(tx, ty);
        if (editorTool === 'wall') {
          map[ty][tx] = 1;
        } else if (editorTool === 'erase') {
          map[ty][tx] = 0;
          nodes = nodes.filter((n) => Math.hypot(n.x - center.x, n.y - center.y) > TILE * 0.6);
          enemies = enemies.filter((e) => Math.hypot(e.x - center.x, e.y - center.y) > TILE * 0.6);
        } else if (editorTool === 'node') {
          map[ty][tx] = 0;
          if (!nodes.some((n) => Math.hypot(n.x - center.x, n.y - center.y) < TILE * 0.5)) {
            nodes.push({ x: center.x, y: center.y, hacked: false, pulse: nodes.length * 1.1 });
            playHackSuccess();
          }
        } else if (editorTool === 'enemy') {
          map[ty][tx] = 0;
          if (!enemies.some((e) => Math.hypot(e.x - center.x, e.y - center.y) < TILE * 0.6)) {
            const patrol = randomOpenTile(100);
            enemies.push({
              x: center.x,
              y: center.y,
              r: 12,
              angle: 0,
              baseSpeed: 76,
              chaseSpeed: 148,
              visionRange: 165,
              visionHalfFov: 0.42,
              waypoints: [{ x: center.x, y: center.y }, { x: patrol.x, y: patrol.y }],
              wpIndex: 1,
              alerted: false,
              alertTimer: 0,
              lastSeenX: center.x,
              lastSeenY: center.y,
            });
            playTone(320, 480, 0.09, 'triangle', 0.08);
          }
        }
        updateHud();
      }

      function saveCustomMap() {
        try {
          const payload = {
            map,
            nodes: nodes.map((n) => ({ x: n.x, y: n.y })),
            enemies: enemies.map((e) => ({ x: e.x, y: e.y, wp: e.waypoints[1] || e.waypoints[0] })),
          };
          localStorage.setItem(CUSTOM_MAP_KEY, JSON.stringify(payload));
          playTone(520, 880, 0.14, 'triangle', 0.1);
        } catch {}
      }

      function loadCustomMap() {
        try {
          const raw = localStorage.getItem(CUSTOM_MAP_KEY);
          if (!raw) return;
          const data = JSON.parse(raw);
          if (Array.isArray(data.map)) map = data.map;
          if (Array.isArray(data.nodes)) {
            nodes = data.nodes.map((n, i) => ({ x: n.x, y: n.y, hacked: false, pulse: i * 1.1 }));
          }
          if (Array.isArray(data.enemies)) {
            enemies = data.enemies.map((e) => ({
              x: e.x, y: e.y, r: 12, angle: 0,
              baseSpeed: 76, chaseSpeed: 148, visionRange: 165, visionHalfFov: 0.42,
              waypoints: [{ x: e.x, y: e.y }, e.wp || { x: e.x, y: e.y }],
              wpIndex: 1, alerted: false, alertTimer: 0, lastSeenX: e.x, lastSeenY: e.y,
            }));
          }
          playTone(440, 660, 0.12, 'triangle', 0.1);
          updateHud();
        } catch {}
      }

      editBtn.addEventListener('click', () => {
        if (mode === 'editor') exitEditorToPlay(false);
        else enterEditor();
      });

      document.querySelectorAll('.ed-btn[data-tool]').forEach((btn) => {
        btn.addEventListener('click', () => {
          editorTool = btn.getAttribute('data-tool');
          document.querySelectorAll('.ed-btn[data-tool]').forEach((b) => b.classList.remove('selected'));
          btn.classList.add('selected');
        });
      });
      document.getElementById('ed-open').addEventListener('click', () => generateSector(sector, 8));
      document.getElementById('ed-dense').addEventListener('click', () => generateSector(sector, 32));
      document.getElementById('ed-save').addEventListener('click', saveCustomMap);
      document.getElementById('ed-load').addEventListener('click', loadCustomMap);
      document.getElementById('ed-play').addEventListener('click', () => exitEditorToPlay(true));

      canvas.addEventListener('pointerdown', (e) => {
        if (mode !== 'editor') return;
        isPainting = true;
        applyEditorTool(e.clientX, e.clientY);
      });
      canvas.addEventListener('pointermove', (e) => {
        if (mode !== 'editor' || !isPainting) return;
        if (editorTool === 'wall' || editorTool === 'erase') {
          applyEditorTool(e.clientX, e.clientY);
        }
      });
      window.addEventListener('pointerup', () => { isPainting = false; });

      muteBtn.addEventListener('click', () => {
        initAudio();
        muted = !muted;
        muteBtn.textContent = muted ? 'SFX OFF' : 'SFX ON';
      });

      startBtn.addEventListener('click', () => { usingCustomMap = false; startGame(false); });
      statusBtn.addEventListener('click', () => startGame(false));

      muteBtn.textContent = muted ? 'SFX OFF' : 'SFX ON';
      // Initialize preview map behind start screen
      generateSector(sector);
      requestAnimationFrame(loop);
    })();