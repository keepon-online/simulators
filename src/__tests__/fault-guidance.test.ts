import { describe, expect, it } from 'vitest'
import { createCircuitDiagram, createComponent } from '../engine/models'
import type { FaultDetection } from '../types'
import { buildFaultGuidance } from '../engine/faultGuidance'

describe('fault guidance', () => {
  it('should build a primary guidance card with fixed troubleshooting steps', () => {
    const breaker = createComponent('circuit_breaker', '主断路器', { x: 120, y: 80 }, { maxCurrent: 16 })
    const diagram = {
      ...createCircuitDiagram('故障示例'),
      components: [breaker],
    }

    const faults: FaultDetection[] = [
      {
        type: 'short_circuit',
        componentId: breaker.id,
        severity: 'critical',
        message: `断路器 ${breaker.name} 检测到短路`,
        suggestion: '立即断电，检查断路器出线端与负载火线端是否短接，排除后再复位送电。',
      },
    ]

    const guidance = buildFaultGuidance(faults, diagram)

    expect(guidance.primary?.title).toContain('严重故障')
    expect(guidance.primary?.title).toContain('主断路器')
    expect(guidance.primary?.steps.map(step => step.title)).toEqual([
      '现象定位',
      '检查顺序',
      '修复动作',
    ])
    expect(guidance.primary?.steps[2]?.content).toContain('立即断电')
    expect(guidance.secondary).toEqual([])
  })

  it('should promote the highest-severity fault and summarize the remaining faults', () => {
    const light = createComponent('light', '客厅灯', { x: 240, y: 120 })
    const outlet = createComponent('outlet', '电视插座', { x: 320, y: 160 })
    const diagram = {
      ...createCircuitDiagram('多故障示例'),
      components: [light, outlet],
    }

    const faults: FaultDetection[] = [
      {
        type: 'open_circuit',
        componentId: light.id,
        severity: 'warning',
        message: `元件 ${light.name} 未连接`,
        suggestion: '检查灯具 L/N 端子是否已接入供电回路。',
      },
      {
        type: 'overload',
        componentId: outlet.id,
        severity: 'error',
        message: `插座 ${outlet.name} 过载`,
        suggestion: '先断开大功率设备，再核对该回路额定电流与负载总和。',
      },
      {
        type: 'neutral_open',
        componentId: outlet.id,
        severity: 'warning',
        message: `元件 ${outlet.name} 零线(N)未接通，电路回路不完整`,
        suggestion: '检查插座 N 端子是否已接回电源零线端。',
      },
    ]

    const guidance = buildFaultGuidance(faults, diagram)

    expect(guidance.primary?.title).toContain('故障')
    expect(guidance.primary?.title).toContain('电视插座')
    expect(guidance.primary?.steps[1]?.content).toContain('电源')
    expect(guidance.secondary).toHaveLength(2)
    expect(guidance.secondary.map(item => item.nextAction)).toEqual([
      '检查灯具 L/N 端子是否已接入供电回路。',
      '检查插座 N 端子是否已接回电源零线端。',
    ])
  })

  it('should provide dedicated guidance for ground faults and unknown components', () => {
    const diagram = createCircuitDiagram('接地故障示例')

    const faults: FaultDetection[] = [
      {
        type: 'ground_fault',
        componentId: 'missing-component',
        severity: 'error',
        message: '回路存在接地泄漏风险',
      },
    ]

    const guidance = buildFaultGuidance(faults, diagram)

    expect(guidance.primary?.title).toContain('未知元件')
    expect(guidance.primary?.steps[0]?.content).toContain('接地')
    expect(guidance.primary?.steps[1]?.content).toContain('接地')
    expect(guidance.primary?.steps[2]?.content).toContain('绝缘')
  })
})
