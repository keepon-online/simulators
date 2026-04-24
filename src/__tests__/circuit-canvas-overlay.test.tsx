import { describe, it, expect } from 'vitest'
import source from '../components/Editor/CircuitCanvas.tsx?raw'
import panelsSource from '../components/Editor/CircuitPanels.tsx?raw'

describe('CircuitCanvas 接线步骤浮层实现', () => {
  it('包含 showStepsOverlay 状态与 ex1..ex10 的 steps 计算', () => {
    expect(source).toContain('const [showStepsOverlay, setShowStepsOverlay] = useState(false)')
    expect(source).toContain('const currentSteps = /^ex([1-9]|10)$/.test(diagram.id)')
    expect(source).toContain("CIRCUIT_EXAMPLES.find((example) => example.diagram.id === diagram.id)?.steps ?? []")
  })

  it('包含自动打开逻辑、标题与关闭按钮', () => {
    expect(source).toContain('if (/^ex([1-9]|10)$/.test(diagram.id))')
    expect(source).toContain('setShowStepsOverlay(true)')
    expect(source).toContain('setShowStepsOverlay(false)')
    expect(source).toContain('接线步骤')
    expect(source).toContain('aria-label="关闭接线步骤"')
    expect(source).toContain('onClick={() => setShowStepsOverlay(false)}')
  })

  it('包含无步骤时隐藏浮层的渲染条件', () => {
    expect(source).toContain('{showStepsOverlay && currentSteps.length > 0 && (')
  })

  it('包含 LN 三重编码与标签光晕可读性配置', () => {
    expect(source).toContain("shape: '◆'")
    expect(source).toContain("shape: '●'")
    expect(source).toContain("shape: '■'")
    expect(source).toContain("stroke=\"white\"")
    expect(source).toContain('paintOrder="stroke"')
  })

  it('包含交互可见性增强（端子状态与临时连线高亮）', () => {
    expect(source).toContain('isWiringSource')
    expect(source).toContain('isWiringCandidate')
    expect(source).toContain("const portFill = isWiringSource ? '#f59e0b' : isWiringCandidate ? '#2563eb' : '#6b7280'")
    expect(source).toContain('stroke="#2563eb"')
  })

  it('包含 wiring-only 撤回栈与 Ctrl/Cmd+Z 触发逻辑', () => {
    expect(source).toContain("setWireUndoStack((stack) => pushWireUndoEntry(stack, diagram))")
    expect(source).toContain("const { stack: nextStack, diagram: nextDiagram } = applyWireUndo(wireUndoStack, diagram)")
    expect(source).toContain("(e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !e.shiftKey")
    expect(source).toContain('setWireUndoStack([])')
  })

  it('包含五孔插座的实物化面板结构与柔和选中态', () => {
    expect(source).toContain('renderFiveHoleOutletPanel(')
    expect(panelsSource).toContain('outletPanelGlow')
    expect(panelsSource).toContain('outletCorePlate')
    expect(panelsSource).toContain('outletUpperGround')
    expect(panelsSource).toContain('outletLowerSlots')
  })

  it('包含三孔插座的独立家装面板渲染入口', () => {
    expect(source).toContain("case 'outlet_3pin'")
    expect(source).toContain('renderThreePinOutletPanel(')
  })

  it('包含二孔插座的简洁家装面板渲染入口', () => {
    expect(source).toContain("case 'outlet'")
    expect(source).toContain('renderTwoPinOutletPanel(')
  })

  it('包含单联与双联开关的家装面板渲染入口', () => {
    expect(source).toContain('renderWallSwitchPanel(')
    expect(source).toContain('renderDualSwitchPanel(')
    expect(panelsSource).toContain('switchPanelGlow')
    expect(panelsSource).toContain('dualSwitchPanelGlow')
  })

  it('包含断路器与保险丝的家装保护器件渲染入口', () => {
    expect(source).toContain('renderBreakerPanel(')
    expect(source).toContain('renderFusePanel(')
    expect(panelsSource).toContain('breakerPanelGlow')
    expect(panelsSource).toContain('fusePanelGlow')
  })

  it('包含吸顶灯的家装灯具渲染入口', () => {
    expect(source).toContain('renderCeilingLightPanel(')
    expect(panelsSource).toContain('lightPanelGlow')
    expect(panelsSource).toContain('lightHalo')
  })

  it('包含总电源模块的家装渲染入口', () => {
    expect(source).toContain('renderPowerPanel(')
    expect(panelsSource).toContain('powerPanelGlow')
    expect(panelsSource).toContain('powerInputWindow')
  })

  it('包含常见家电机身的实物化渲染入口', () => {
    expect(source).toContain('renderAppliancePanel(')
    expect(panelsSource).toContain('appliancePanelGlow')
    expect(panelsSource).toContain('applianceBodyShell')
  })

  it('包含电阻负载模块的独立渲染入口', () => {
    expect(source).toContain("case 'resistor'")
    expect(source).toContain('renderResistorPanel(')
    expect(panelsSource).toContain('resistorPanelGlow')
    expect(panelsSource).toContain('resistorCore')
  })
})
