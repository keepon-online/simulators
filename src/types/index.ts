export type ComponentType =
  | 'power'
  | 'switch'
  | 'light'
  | 'outlet'
  | 'circuit_breaker'
  | 'fuse'
  | 'wire'
  | 'refrigerator'
  | 'air_conditioner'
  | 'tv'
  | 'washer'
  | 'water_heater'
  | 'resistor'
  | 'outlet_5hole'
  | 'dual_switch'

export type ApplianceType =
  | 'refrigerator'
  | 'air_conditioner'
  | 'tv'
  | 'washer'
  | 'water_heater'

export type BasicComponentType =
  | 'power'
  | 'switch'
  | 'light'
  | 'outlet'
  | 'circuit_breaker'
  | 'fuse'
  | 'wire'
  | 'resistor'
  | 'outlet_5hole'
  | 'dual_switch'

export type ComponentStatus = 'on' | 'off' | 'tripped' | 'blown' | 'normal'

export interface ElectricalValues {
  voltage: number
  current: number
  power: number
  resistance: number
}

export interface ConnectionPoint {
  id: string
  x: number
  y: number
  label?: string
}

export interface WiringStep {
  step: number
  description: string
}

export interface Component {
  id: string
  type: ComponentType
  name: string
  position: { x: number; y: number }
  rotation: number
  connections: ConnectionPoint[]
  params: ComponentParams
  status: ComponentStatus
  state: ComponentState
}

export interface ComponentParams {
  voltage?: number
  power?: number
  resistance?: number
  maxCurrent?: number
  ratedCurrent?: number
}

export interface ComponentState {
  isOn: boolean
  tripped?: boolean
  blown?: boolean
  isOn2?: boolean
}

export interface Wire {
  id: string
  from: {
    componentId: string
    pointId: string
  }
  to: {
    componentId: string
    pointId: string
  }
  points?: { x: number; y: number }[]
}

export interface CircuitDiagram {
  id: string
  name: string
  components: Component[]
  wires: Wire[]
  createdAt: string
  updatedAt: string
}

export interface CircuitExampleWithSteps {
  name: string
  description: string
  diagram: CircuitDiagram
  steps: WiringStep[]
  teachingLabel: string
  teachingTag: string
}

export type CircuitExample = CircuitExampleWithSteps

export type FaultType =
  | 'short_circuit'
  | 'overload'
  | 'open_circuit'
  | 'ground_fault'

export interface FaultDetection {
  type: FaultType
  componentId?: string
  message: string
  severity: 'warning' | 'error' | 'critical'
}

export interface CircuitState {
  diagram: CircuitDiagram
  electricalValues: Map<string, ElectricalValues>
  faults: FaultDetection[]
  totalPower: number
  totalCurrent: number
  isValid: boolean
}

export interface CalculationResult {
  componentId: string
  values: ElectricalValues
  path: string[]
}

export interface BranchInfo {
  id: string
  components: string[]
  totalResistance: number
  current: number
  power: number
}

export interface LoadAnalysis {
  totalPower: number
  totalCurrent: number
  branches: BranchInfo[]
  overloadedBranches: string[]
  capacity: number
  usage: number
}
