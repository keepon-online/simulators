import type { CircuitDiagram, FaultDetection } from '@/types'

export interface FaultGuidanceStep {
  title: '现象定位' | '检查顺序' | '修复动作'
  content: string
}

export interface PrimaryFaultGuidance {
  title: string
  componentLabel: string
  severity: FaultDetection['severity']
  message: string
  steps: FaultGuidanceStep[]
}

export interface SecondaryFaultGuidance {
  title: string
  componentLabel: string
  severity: FaultDetection['severity']
  nextAction: string
}

export interface FaultGuidance {
  primary: PrimaryFaultGuidance | null
  secondary: SecondaryFaultGuidance[]
}

const severityOrder: Record<FaultDetection['severity'], number> = {
  critical: 0,
  error: 1,
  warning: 2,
}

function getSeverityLabel(severity: FaultDetection['severity']): string {
  if (severity === 'critical') {
    return '严重故障'
  }

  if (severity === 'error') {
    return '故障'
  }

  return '警告'
}

function getComponentLabel(fault: FaultDetection, diagram: CircuitDiagram): string {
  if (!fault.componentId) {
    return '总电路'
  }

  return diagram.components.find(component => component.id === fault.componentId)?.name ?? '未知元件'
}

function getSymptomSummary(fault: FaultDetection, componentLabel: string): string {
  if (fault.type === 'short_circuit') {
    return `${componentLabel} 出现短路或异常高电流，继续送电会迅速放大风险，应先断电再检查短接点。`
  }

  if (fault.type === 'overload') {
    return `${componentLabel} 所在回路负载电流超过额定能力，保护器件可能发热、跳闸或熔断。`
  }

  if (fault.type === 'open_circuit') {
    return `${componentLabel} 所在回路存在断点，电流无法形成完整闭环，设备会表现为不工作或断开状态。`
  }

  if (fault.type === 'neutral_open') {
    return `${componentLabel} 的零线回路没有闭合，设备即使接入火线也无法形成完整回路。`
  }

  if (fault.type === 'ground_fault') {
    return `${componentLabel} 所在回路存在接地泄漏风险，异常电流可能流向接地路径并带来触电或保护误动作风险。`
  }

  return `${componentLabel} 所在回路存在异常，需要按供电路径逐段排查。`
}

function getInspectionOrder(fault: FaultDetection, componentLabel: string): string {
  if (fault.type === 'short_circuit') {
    return `按“电源 -> 保护器件 -> ${componentLabel} -> 回路线”的顺序检查是否存在火零短接、端子误碰或导线裸露短接。`
  }

  if (fault.type === 'overload') {
    return `按“电源 -> 保护器件 -> 高功率负载”的顺序核对同时运行设备，确认是哪一路负载把总电流拉高。`
  }

  if (fault.type === 'open_circuit') {
    return `按“电源 -> 开关/保护器件 -> ${componentLabel} -> 回路线”的顺序查找断点，确认是否存在未闭合端子或断开的保护器件。`
  }

  if (fault.type === 'neutral_open') {
    return `按“电源零线端 -> 保护器件 -> ${componentLabel} N 端子”的顺序检查零线是否连续闭合。`
  }

  if (fault.type === 'ground_fault') {
    return `按“电源 -> 保护器件 -> ${componentLabel} -> 接地支路”的顺序检查是否存在绝缘破损、误接地线或潮湿漏电点。`
  }

  return `按“电源 -> 保护器件 -> ${componentLabel} -> 回路线”的顺序逐段检查供电路径。`
}

function getRepairAction(fault: FaultDetection): string {
  if (fault.suggestion) {
    return fault.suggestion
  }

  if (fault.type === 'short_circuit') {
    return '立即断电，排除短接或误接线后再复位送电。'
  }

  if (fault.type === 'overload') {
    return '先断开大功率负载，再核对保护器件额定电流与回路负载总和。'
  }

  if (fault.type === 'open_circuit') {
    return '修复断点或恢复保护器件后，再重新上电验证。'
  }

  if (fault.type === 'neutral_open') {
    return '把故障元件的 N 端子重新接回电源零线回路，确认闭合后再送电。'
  }

  if (fault.type === 'ground_fault') {
    return '先断电，再检查接地线、绝缘层和设备外壳是否误导通，排除泄漏点后再恢复送电。'
  }

  return '先断电，再按电源到负载的顺序逐段排查并修复。'
}

function buildPrimaryGuidance(fault: FaultDetection, diagram: CircuitDiagram): PrimaryFaultGuidance {
  const componentLabel = getComponentLabel(fault, diagram)

  return {
    title: `${getSeverityLabel(fault.severity)} [${componentLabel}] ${fault.message}`,
    componentLabel,
    severity: fault.severity,
    message: fault.message,
    steps: [
      { title: '现象定位', content: getSymptomSummary(fault, componentLabel) },
      { title: '检查顺序', content: getInspectionOrder(fault, componentLabel) },
      { title: '修复动作', content: getRepairAction(fault) },
    ],
  }
}

function buildSecondaryGuidance(fault: FaultDetection, diagram: CircuitDiagram): SecondaryFaultGuidance {
  const componentLabel = getComponentLabel(fault, diagram)

  return {
    title: `${getSeverityLabel(fault.severity)} [${componentLabel}] ${fault.message}`,
    componentLabel,
    severity: fault.severity,
    nextAction: getRepairAction(fault),
  }
}

export function buildFaultGuidance(faults: FaultDetection[], diagram: CircuitDiagram): FaultGuidance {
  if (faults.length === 0) {
    return {
      primary: null,
      secondary: [],
    }
  }

  const orderedFaults = [...faults].sort((left, right) => {
    return severityOrder[left.severity] - severityOrder[right.severity]
  })

  return {
    primary: buildPrimaryGuidance(orderedFaults[0], diagram),
    secondary: orderedFaults.slice(1).map(fault => buildSecondaryGuidance(fault, diagram)),
  }
}
