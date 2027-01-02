import { StrictMode } from 'react'
import { render, screen } from '@testing-library/react'
import { existsSync } from 'node:fs'
import { expect, it, vi } from 'vitest'
import { ApexSpin } from './ApexSpin'
import { CrownBowl } from './CrownBowl'
import { SolarisCourt } from './SolarisCourt'

it.each([['apex-spin', /Apex Spin/, ApexSpin], ['solaris-court', /Solaris Court/, SolarisCourt], ['crown-bowl', /Crown Bowl/, CrownBowl]] as const)('%s is shown from this site, with a title and a full screen button', (id, title, Game) => {
  const onFinish = vi.fn()
  render(<StrictMode><Game onFinish={onFinish} /></StrictMode>)
  const frame = screen.getByTitle(title)
  expect(frame.getAttribute('src')).toBe(`/games/${id}/index.html`)
  expect(frame.getAttribute('sandbox')).toBe('allow-scripts allow-same-origin')
  expect(existsSync(`public/games/${id}/index.html`)).toBe(true)
  expect(screen.getByRole('button', { name: /full screen/i })).toBeTruthy()
  expect(onFinish).not.toHaveBeenCalled() // these games cannot report a result, so none is claimed
})
