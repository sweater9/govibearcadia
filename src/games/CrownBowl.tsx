import type { ComponentType } from 'react'
import type { GameProps } from '../types'
import { BundledGame } from './BundledGame'

export const CrownBowl: ComponentType<GameProps> = () => <BundledGame id="crown-bowl" name="Crown Bowl" kind="a 3D bowling game" />
