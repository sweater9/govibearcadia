import { memo } from 'react'
import type { Kind } from './rules'

// One hole is 100 x 100. The mound and hole are drawn behind, whoever is in it rises in the middle layer, and the
// front lip of the mound is drawn over their feet.

export const Mound = memo(function Mound() {
  return (
    <svg viewBox="0 0 100 100" className="mm-layer" aria-hidden="true">
      <ellipse cx="50" cy="79" rx="47" ry="17" fill="#0004" />
      <path d="M4 78Q8 58 50 56t46 22q-4 16-46 16T4 78Z" fill="#6f4526" /><path d="M10 74Q18 60 50 59t40 15q-8-7-40-7t-40 7Z" fill="#95633a" />
      <ellipse cx="50" cy="75" rx="34" ry="11.5" fill="#1c0f07" /><ellipse cx="50" cy="78" rx="29" ry="8" fill="#0b0603" />
    </svg>)
})
export const Lip = memo(function Lip() {
  return (
    <svg viewBox="0 0 100 100" className="mm-layer" aria-hidden="true">
      <path d="M4 78q3 16 46 16t46-16q-3-4-12-6-2 14.5-34 14.5T16 72Q7 74 4 78Z" fill="#85552f" /><path d="M8 82q8 10 42 10t42-10q-6 12-42 12T8 82Z" fill="#5c3820" />
      <g fill="#a87447"><circle cx="20" cy="86" r="2.6" /><circle cx="44" cy="91" r="2" /><circle cx="70" cy="89" r="2.6" /><circle cx="84" cy="83" r="1.8" /></g>
      <path d="M6 88q2-8 4 0M11 90q3-9 4 0M88 89q2-9 4 0M83 92q2-7 4 0" stroke="#4fae62" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </svg>)
})

/** Hats and scarves take the target colour from --mc; the fur stays brown, or gold for the triple-score one. */
export const Critter = memo(function Critter({ kind, dizzy = false }: { kind: Kind; dizzy?: boolean }) {
  if (kind === 'bomb') return (
    <svg viewBox="0 0 100 100" className="mm-layer" aria-hidden="true">
      <circle cx="50" cy="55" r="28" fill="#1d222b" stroke="#05070a" strokeWidth="2" /><ellipse cx="40" cy="44" rx="9" ry="6" fill="#fff" opacity=".28" transform="rotate(-35 40 44)" />
      <rect x="43" y="22" width="14" height="9" rx="2" fill="#4a5362" /><path d="M50 22q2-12 14-10" stroke="#c9a36a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <g className="mm-fuse"><path d="m66 2 2.5 6.5L75 11l-6.5 2.5L66 20l-2.5-6.5L57 11l6.5-2.5Z" fill="#ffd23f" /><circle cx="66" cy="11" r="3" fill="#ff6b35" /></g>
      <path d="M39 50l7 7m0-7-7 7M54 50l7 7m0-7-7 7" stroke="#ff5d5d" strokeWidth="3.5" strokeLinecap="round" />
    </svg>)
  const gold = kind === 'gold'
  const [fur, dark, belly] = gold ? ['#ffce3d', '#b57c00', '#fff0b8'] : ['#9a6a43', '#5b3820', '#e6c39c']
  return (
    <svg viewBox="0 0 100 100" className="mm-layer" aria-hidden="true">
      <path d="M24 92V48q0-28 26-28t26 28v44Z" fill={fur} stroke={dark} strokeWidth="2.5" /><path d="M34 92V74q0-13 16-13t16 13v18Z" fill={belly} />
      <path d="M25 64q25 11 50 0v9q-25 11-50 0Z" fill="var(--mc)" stroke="#0004" />
      <g fill={belly} stroke={dark} strokeWidth="2"><path d="M22 76q-9-4-8 6 3 8 12 5ZM78 76q9-4 8 6-3 8-12 5Z" /></g>
      {dizzy ? <path d="m35 41 7 7m0-7-7 7M58 41l7 7m0-7-7 7" stroke="#1a0f08" strokeWidth="3.2" strokeLinecap="round" />
        : <g><circle cx="39" cy="45" r="5.5" fill="#fff" /><circle cx="61" cy="45" r="5.5" fill="#fff" /><circle cx="40" cy="46" r="3.2" fill="#1a0f08" /><circle cx="60" cy="46" r="3.2" fill="#1a0f08" /><circle cx="41" cy="44.5" r="1.1" fill="#fff" /><circle cx="61" cy="44.5" r="1.1" fill="#fff" /></g>}
      <ellipse cx="50" cy="53" rx="6.5" ry="4.8" fill="#ff7d92" /><ellipse cx="48" cy="51.5" rx="2" ry="1.3" fill="#fff" opacity=".7" />
      {dizzy ? <ellipse cx="50" cy="62" rx="4" ry="3" fill="#5a1f1a" /> : <path d="M46 59h8v5h-8Z" fill="#fff" stroke={dark} />}
      <path d="M22 32Q24 7 50 7t28 25Z" fill="var(--mc)" stroke="#0005" strokeWidth="2" /><path d="M29 26q3-13 16-15" stroke="#fff" strokeWidth="4" fill="none" opacity=".45" strokeLinecap="round" /><rect x="16" y="29" width="68" height="6.5" rx="3.2" fill="var(--mc)" stroke="#0005" strokeWidth="2" />
      {gold ? <path d="m83 36 3 8 8.5.5-6.5 5.5 2 8.5-7-4.5-7 4.5 2-8.5-6.5-5.5 8.5-.5Z" fill="#fff6c9" stroke="#b57c00" strokeWidth="1.5" className="mm-star" /> : null}
    </svg>)
})

export const Mallet = memo(function Mallet() {
  return <svg viewBox="0 0 100 100" aria-hidden="true"><rect x="46" y="42" width="9" height="56" rx="4" fill="#c98d4f" stroke="#6b431f" strokeWidth="2" /><rect x="16" y="14" width="68" height="32" rx="7" fill="#e0454f" stroke="#7c1b22" strokeWidth="2.5" /><path d="M28 14v32M72 14v32" stroke="#ffd23f" strokeWidth="5" /><rect x="34" y="18" width="32" height="6" rx="3" fill="#fff" opacity=".35" /></svg>
})
