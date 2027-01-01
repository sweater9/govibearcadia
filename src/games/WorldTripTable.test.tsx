import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import WorldTripOnline from './WorldTripOnline'
import { applyAction, newGame, type State } from './worldtrip/rules'

it('someone coming or going while the dice are in the air does not lose the Move button', () => {
  const before = newGame(2, 'walk')
  const after = applyAction(before, { type: 'roll' })
  expect(after.turn).toBe(before.turn)
  expect(after.players[0].position).not.toBe(before.players[0].position)
  const ui = (state: State) => <WorldTripOnline state={state} you={0} connected={[true, true]} canAct onAct={vi.fn()} onRemove={vi.fn()} />
  const { rerender } = render(ui(before))
  fireEvent.click(screen.getByRole('button', { name: 'Roll dice' }))
  rerender(ui(structuredClone(before))) // the room sends everyone the same board again when a player connects or leaves
  rerender(ui(after))
  expect(screen.getByRole('button', { name: /^Move \d+ spaces$/ })).toBeVisible()
})
