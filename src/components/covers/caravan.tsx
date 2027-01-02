import type { Cover } from './boards'

/** Comet Caravan: a cargo freighter slipping past a raider's flak ring, a ringed trade hub and crystals in its wake. */
const cometCaravan: Cover = (u) => (
  <g>
    <rect width="160" height="90" fill="#070b1a" />
    <ellipse cx="42" cy="22" rx="60" ry="34" fill="#3b2a78" opacity=".55" filter={`url(#${u}-glow)`} />
    <ellipse cx="132" cy="74" rx="40" ry="22" fill="#14506e" opacity=".5" filter={`url(#${u}-glow)`} />
    <g fill="#dfe8ff">{[[12, 10, 0.6], [30, 40, 0.5], [58, 8, 0.7], [76, 30, 0.4], [104, 12, 0.6], [150, 20, 0.5], [142, 48, 0.4], [20, 70, 0.6], [92, 80, 0.5], [66, 62, 0.35]].map(([x, y, r]) => <circle key={`${x}${y}`} cx={x} cy={y} r={r} />)}</g>
    <g transform="translate(128 26)">
      <circle r="11" fill="#2d3f66" />
      <circle r="11" fill="#fff" opacity=".12" transform="translate(-3 -3) scale(.7)" />
      <ellipse rx="21" ry="5.5" fill="none" stroke="#ffd23f" strokeWidth="1.6" transform="rotate(-14)" />
      <circle r="3" fill="#ffd23f" />
    </g>
    <path d="M22 84Q60 60 128 26" stroke="#4fa8ff" strokeWidth="1" strokeDasharray="3 2" fill="none" opacity=".7" />
    <g transform="translate(96 60)">
      <circle r="13" fill="#ff3b3b" opacity=".18" />
      <circle r="13" fill="none" stroke="#ff5a5a" strokeWidth="1.1" strokeDasharray="3 1.8" />
      <circle r="6" fill="#ff5a5a" opacity=".35" />
    </g>
    <g transform="translate(64 52) rotate(28) scale(2.1)">
      <path d="M-1.6 4.2L0 11 1.6 4.2Z" fill="#ffb347" filter={`url(#${u}-glow)`} />
      <path d="M-1.2 4.2L0 8 1.2 4.2Z" fill="#fff1c4" />
      <rect x="-6" y="-1.2" width="12" height="1.4" rx=".6" fill="#6c7a99" />
      <rect x="-7.2" y="-2.6" width="3" height="5" rx="1" fill="#ffb347" />
      <rect x="4.2" y="-2.6" width="3" height="5" rx="1" fill="#7ee8ff" />
      <path d="M0-5.5C2.6-5.5 3-1 2.8 4.4H-2.8C-3-1-2.6-5.5 0-5.5Z" fill="#e8edf7" />
      <path d="M-1.4-3.2Q0-4.6 1.4-3.2V-1.6H-1.4Z" fill="#4fa8ff" />
    </g>
    <g transform="translate(34 30)"><circle r="6" fill="#7ee8ff" opacity=".3" filter={`url(#${u}-glow)`} /><path d="M0-5L3 0 0 5-3 0Z" fill="#7ee8ff" /></g>
    <g transform="translate(46 76)"><circle r="5" fill="#ffb347" opacity=".3" filter={`url(#${u}-glow)`} /><path d="M-3.4 1L-1.8-2.6 1.8-3.4 3.6-.4 1.8 3-2.2 3Z" fill="#ffb347" /></g>
    <path d="M140 84L146 78 152 82 150 88 142 89Z" fill="#6f6a7d" />
  </g>
)

export const CARAVAN_COVERS: Record<string, Cover> = { 'comet-caravan': cometCaravan }
