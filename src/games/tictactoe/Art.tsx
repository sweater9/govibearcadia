import { memo } from 'react'

const GRID = ['M98 6Q101 90 97 160T100 294', 'M201 5Q198 100 202 170T200 295', 'M5 99Q90 102 170 98T295 101', 'M6 201Q100 198 180 202T294 199']

export const ChalkGrid = memo(function ChalkGrid({ line }: { line: readonly number[] | null }) {
  const at = (i: number) => [(i % 3) * 100 + 50, Math.floor(i / 3) * 100 + 50]
  let strike = ''
  if (line) {
    const [x1, y1] = at(line[0])
    const [x2, y2] = at(line[line.length - 1])
    const dx = (x2 - x1) * 0.18
    const dy = (y2 - y1) * 0.18
    strike = `M${x1 - dx} ${y1 - dy}Q${(x1 + x2) / 2 + 4} ${(y1 + y2) / 2 - 4} ${x2 + dx} ${y2 + dy}`
  }
  return (
    <svg className="ttt-chalk" viewBox="0 0 300 300" aria-hidden="true">
      {GRID.map((d) => <g key={d}><path d={d} stroke="#f4f7f0" strokeWidth="5" opacity=".82" /><path d={d} stroke="#2b6552" strokeWidth="1.2" strokeDasharray="5 9 2 7" opacity=".7" transform="translate(1 1)" /></g>)}
      {strike ? <path className="ttt-strike" d={strike} pathLength="1" stroke="#fff3a8" strokeWidth="8" /> : null}
    </svg>)
})
export const Mark = memo(function Mark({ p }: { p: 1 | 2 }) {
  const strokes = p === 1 ? ['M24 25Q48 46 77 76', 'M77 23Q54 47 23 78'] : ['M55 20C30 16 17 36 20 55S42 84 60 79 84 54 78 38 62 19 50 21']
  return (
    <svg className="ttt-mark" viewBox="0 0 100 100" aria-hidden="true">
      {strokes.map((d, i) => <g key={d}><path d={d} pathLength="1" data-late={i || undefined} stroke={p === 1 ? '#8fe3ff' : '#ffa9c6'} strokeWidth="11" /><path d={d} pathLength="1" data-late={i || undefined} stroke="#fff" strokeWidth="3" opacity=".55" /></g>)}
    </svg>)
})
