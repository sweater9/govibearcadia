/** The picture for picture mode: an original dusk scene over desert dunes, drawn for this game. */
export function Picture({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#241a4f" />
          <stop offset=".45" stopColor="#8a3d7a" />
          <stop offset=".75" stopColor="#ff8a5c" />
          <stop offset="1" stopColor="#ffd27a" />
        </linearGradient>
        <radialGradient id={`${id}-sun`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#fff6cf" />
          <stop offset=".6" stopColor="#ffcf5a" />
          <stop offset="1" stopColor="#ff8a3d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-dune1`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e0894a" />
          <stop offset="1" stopColor="#9c4a2c" />
        </linearGradient>
        <linearGradient id={`${id}-dune2`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c0603a" />
          <stop offset="1" stopColor="#6b2a24" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill={`url(#${id}-sky)`} />
      {[[8, 7, 0.6], [22, 14, 0.4], [40, 5, 0.5], [63, 10, 0.7], [80, 4, 0.4], [91, 17, 0.5], [52, 18, 0.35], [14, 26, 0.3]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity=".85" />
      ))}
      <path d="M70 12 a6 6 0 1 0 6 8 a5 5 0 1 1 -6 -8z" fill="#fff3d0" opacity=".9" />
      <circle cx="38" cy="62" r="20" fill={`url(#${id}-sun)`} />
      <circle cx="38" cy="62" r="9" fill="#fff0b8" />
      <g transform="translate(74 30)">
        <ellipse cx="0" cy="0" rx="7" ry="8.5" fill="#3fc3c9" />
        <path d="M-7 0 Q0 2 7 0 Q6 6 2 9 L-2 9 Q-6 6 -7 0z" fill="#ff6b8b" />
        <path d="M-2 0 Q0 -8 2 0 L1 9 L-1 9z" fill="#ffd23f" opacity=".9" />
        <path d="M-2 9 L-1.6 13 M2 9 L1.6 13" stroke="#3a2418" strokeWidth=".5" />
        <rect x="-2" y="13" width="4" height="3" rx=".6" fill="#7a4e2a" />
      </g>
      <path d="M0 70 Q20 58 42 68 T84 62 T100 66 V100 H0z" fill={`url(#${id}-dune1)`} />
      <path d="M0 82 Q28 70 52 80 T100 76 V100 H0z" fill={`url(#${id}-dune2)`} />
      <path d="M0 92 Q30 86 60 93 T100 90 V100 H0z" fill="#4d1d1f" />
      {[[16, 78, 1], [86, 74, 0.8]].map(([x, y, k], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${k})`}>
          <path d="M0 0 Q1 -9 -1 -18" stroke="#2b1412" strokeWidth="1.6" fill="none" />
          <path d="M-1 -18 Q-8 -20 -11 -14 M-1 -18 Q6 -21 10 -15 M-1 -18 Q-6 -24 -12 -22 M-1 -18 Q4 -25 10 -23 M-1 -18 Q-1 -24 2 -26" stroke="#2b1412" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        </g>
      ))}
      <g transform="translate(58 86)" fill="#2b1412">
        <ellipse cx="0" cy="0" rx="6" ry="2.6" />
        <path d="M3 -1 Q5 -6 8 -6 L9 -4 L6 -3z" />
        <path d="M-3 -2 Q-2 -5 0 -4 Q2 -5 3 -2z" />
        <path d="M-4 1 l-1 4 M-1 1 l0 4 M2 1 l0 4 M4 1 l1 4" stroke="#2b1412" strokeWidth=".8" />
      </g>
    </>
  )
}
