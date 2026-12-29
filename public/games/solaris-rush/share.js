      (() => {
        const params = new URLSearchParams(location.search);
        const from = (params.get('from') || '').slice(0, 20);
        const target = params.get('time');
        if (target && !Number.isNaN(Number(target))) {
          const b = document.createElement('div');
          b.id = 'sr-chal-banner';
          b.textContent = from
            ? `BEAT ${from.toUpperCase()}'S ${Number(target).toFixed(1)}S!`
            : `TARGET TIME: ${Number(target).toFixed(1)}S`;
          b.title = 'Tap to dismiss';
          b.addEventListener('click', () => b.remove());
          document.body.appendChild(b);
        }

        const shareBtn = document.getElementById('sr-share-btn');
        const syncVisibility = () => {
          const m = document.body.dataset.mode || 'title';
          const show = m === 'title' || m === 'finished' || m === 'wrecked' || m === 'timeout';
          shareBtn.classList.toggle('show', show);
        };
        new MutationObserver(syncVisibility).observe(document.body, {
          attributes: true,
          attributeFilter: ['data-mode'],
        });
        syncVisibility();

        shareBtn.addEventListener('click', async () => {
          const base = 'https://govibearcade.com/play/solaris-rush';
          const url = base;
          const text = 'Can you beat my run on SOLARIS RUSH? Play free in your browser:';
          try {
            if (navigator.share) {
              await navigator.share({ title: 'SOLARIS RUSH', text, url });
            } else if (navigator.clipboard) {
              await navigator.clipboard.writeText(`${text} ${url}`);
              const prev = shareBtn.textContent;
              shareBtn.textContent = '✓ COPIED';
              setTimeout(() => { shareBtn.textContent = prev; }, 1600);
            }
          } catch {}
        });
      })();
