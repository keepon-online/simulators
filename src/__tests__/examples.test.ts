import { describe, it, expect } from 'vitest'
import { CIRCUIT_EXAMPLES } from '../data/examples'
import { calculateCircuitState } from '../engine/calculator'

describe('circuit examples', () => {
  it('provides wiring steps for every example', () => {
    expect(CIRCUIT_EXAMPLES).toHaveLength(8)

    CIRCUIT_EXAMPLES.forEach(example => {
      expect(example.steps).toBeDefined()
      expect(example.steps!.length).toBeGreaterThanOrEqual(3)
      expect(example.steps!.length).toBeLessThanOrEqual(5)

      example.steps!.forEach((step, index) => {
        expect(step.step).toBe(index + 1)
        expect(step.description.trim().length).toBeGreaterThan(0)
      })
    })
  })

  CIRCUIT_EXAMPLES.forEach(example => {
    describe(example.name, () => {
      it('produces a valid circuit state', () => {
        const state = calculateCircuitState(example.diagram)
        expect(state.isValid).toBe(true)
      })

      it('has non-zero total power', () => {
        const state = calculateCircuitState(example.diagram)
        expect(state.totalPower).toBeGreaterThan(0)
      })
    })
  })
})
