import { describe, it, expect } from 'vitest'
import { CIRCUIT_EXAMPLES } from '../data/examples'
import { calculateCircuitState } from '../engine/calculator'
import { createDefaultConnections } from '../engine/models'

describe('家庭接线示例', () => {
  it('标准教学包包含 10 个示例且每个示例带教学标签与接线步骤', () => {
    expect(CIRCUIT_EXAMPLES).toHaveLength(10)
    CIRCUIT_EXAMPLES.forEach((example) => {
      expect(example.teachingLabel).toBeTruthy()
      expect(example.teachingTag).toBeTruthy()
      expect(example.steps?.length ?? 0).toBeGreaterThan(0)
    })
  })

  CIRCUIT_EXAMPLES.forEach(example => {
    describe(example.name, () => {
      it('电路应有效', () => {
        const state = calculateCircuitState(example.diagram)
        expect(state.isValid).toBe(true)
      })
      it('总功率应大于 0', () => {
        const state = calculateCircuitState(example.diagram)
        expect(state.totalPower).toBeGreaterThan(0)
      })
    })
  })
})

describe('示例组件一致性', () => {
  CIRCUIT_EXAMPLES.forEach(example => {
    example.diagram.components.forEach(comp => {
      it(`${example.name}/${comp.name}: 连接点与默认布局一致`, () => {
        const defaults = createDefaultConnections(comp.type)
        expect(comp.connections.length).toBe(defaults.length)
        comp.connections.forEach((cp, i) => {
          expect(cp.x).toBe(defaults[i].x)
          expect(cp.y).toBe(defaults[i].y)
          expect(cp.label).toBe(defaults[i].label)
        })
      })
    })
  })
})

describe('示例插座命名', () => {
  it('outlet 示例组件应显示为二孔插座', () => {
    const outletNames = CIRCUIT_EXAMPLES
      .flatMap(example => example.diagram.components)
      .filter(component => component.type === 'outlet')
      .map(component => component.name)

    expect(outletNames.length).toBeGreaterThan(0)
    outletNames.forEach((name) => {
      expect(name).toMatch(/^二孔插座\d+$/)
    })
  })
})
