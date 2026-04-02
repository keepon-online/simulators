import type {
  CircuitDiagram,
  CircuitExample,
  Component,
  ComponentParams,
  ConnectionPoint,
  Wire,
} from '../types'
import { BASIC_COMPONENT_PARAMS, APPLIANCE_PARAMS } from '../engine/componentParams'

function cp(id: string, x: number, y: number, label?: string): ConnectionPoint {
  const point: ConnectionPoint = { id, x, y }
  if (label !== undefined) {
    point.label = label
  }
  return point
}

function makeComponent(
  id: string,
  type: Component['type'],
  name: string,
  position: { x: number; y: number },
  connections: ConnectionPoint[],
  params: ComponentParams = {},
): Component {
  return {
    id,
    type,
    name,
    position,
    rotation: 0,
    connections,
    params,
    status: 'normal',
    state: { isOn: true, tripped: false, blown: false },
  }
}

function makeWire(
  id: string,
  fromComponentId: string,
  fromPointId: string,
  toComponentId: string,
  toPointId: string,
): Wire {
  return {
    id,
    from: { componentId: fromComponentId, pointId: fromPointId },
    to: { componentId: toComponentId, pointId: toPointId },
  }
}

function makeDiagram(id: string, name: string, components: Component[], wires: Wire[]): CircuitDiagram {
  const timestamp = '2026-01-01T00:00:00.000Z'
  return {
    id,
    name,
    components,
    wires,
    createdAt: timestamp,
    updatedAt: timestamp,
  }
}

function makeSteps(...descriptions: string[]) {
  return descriptions.map((description, index) => ({
    step: index + 1,
    description,
  }))
}

const ex1Components: Component[] = [
  makeComponent(
    'ex1-power',
    'power',
    '电源',
    { x: 100, y: 300 },
    [cp('ex1-power-in', 0, 20, 'N'), cp('ex1-power-out', 60, 20, 'L')],
    BASIC_COMPONENT_PARAMS.power,
  ),
  makeComponent(
    'ex1-breaker',
    'circuit_breaker',
    '断路器',
    { x: 300, y: 300 },
    [cp('ex1-breaker-in', 0, 15, 'L'), cp('ex1-breaker-out', 50, 15, 'L')],
    BASIC_COMPONENT_PARAMS.circuit_breaker,
  ),
  makeComponent(
    'ex1-switch',
    'switch',
    '开关',
    { x: 500, y: 300 },
    [cp('ex1-switch-in', 0, 15, 'L'), cp('ex1-switch-out', 50, 15, 'L')],
    BASIC_COMPONENT_PARAMS.switch,
  ),
  makeComponent(
    'ex1-light',
    'light',
    '灯具',
    { x: 700, y: 300 },
    [cp('ex1-light-in', 0, 20, 'L'), cp('ex1-light-out', 50, 20, 'N')],
    BASIC_COMPONENT_PARAMS.light,
  ),
]

const ex1Wires: Wire[] = [
  makeWire('ex1-w1', 'ex1-power', 'ex1-power-out', 'ex1-breaker', 'ex1-breaker-in'),
  makeWire('ex1-w2', 'ex1-breaker', 'ex1-breaker-out', 'ex1-switch', 'ex1-switch-in'),
  makeWire('ex1-w3', 'ex1-switch', 'ex1-switch-out', 'ex1-light', 'ex1-light-in'),
]

const ex2Components: Component[] = [
  makeComponent(
    'ex2-power',
    'power',
    '电源',
    { x: 100, y: 300 },
    [cp('ex2-power-in', 0, 20, 'N'), cp('ex2-power-out', 60, 20, 'L')],
    BASIC_COMPONENT_PARAMS.power,
  ),
  makeComponent(
    'ex2-breaker',
    'circuit_breaker',
    '断路器',
    { x: 300, y: 300 },
    [cp('ex2-breaker-in', 0, 15, 'L'), cp('ex2-breaker-out', 50, 15, 'L')],
    BASIC_COMPONENT_PARAMS.circuit_breaker,
  ),
  makeComponent(
    'ex2-switch1',
    'switch',
    '开关 A',
    { x: 500, y: 200 },
    [cp('ex2-switch1-in', 0, 15, 'L'), cp('ex2-switch1-out', 50, 15, 'L')],
    BASIC_COMPONENT_PARAMS.switch,
  ),
  makeComponent(
    'ex2-switch2',
    'switch',
    '开关 B',
    { x: 500, y: 400 },
    [cp('ex2-switch2-in', 0, 15, 'L'), cp('ex2-switch2-out', 50, 15, 'L')],
    BASIC_COMPONENT_PARAMS.switch,
  ),
  makeComponent(
    'ex2-light',
    'light',
    '灯具',
    { x: 700, y: 300 },
    [cp('ex2-light-in', 0, 20, 'L'), cp('ex2-light-out', 50, 20, 'N')],
    BASIC_COMPONENT_PARAMS.light,
  ),
]

const ex2Wires: Wire[] = [
  makeWire('ex2-w1', 'ex2-power', 'ex2-power-out', 'ex2-breaker', 'ex2-breaker-in'),
  makeWire('ex2-w2', 'ex2-breaker', 'ex2-breaker-out', 'ex2-switch1', 'ex2-switch1-in'),
  makeWire('ex2-w3', 'ex2-breaker', 'ex2-breaker-out', 'ex2-switch2', 'ex2-switch2-in'),
  makeWire('ex2-w4', 'ex2-switch1', 'ex2-switch1-out', 'ex2-light', 'ex2-light-in'),
  makeWire('ex2-w5', 'ex2-switch2', 'ex2-switch2-out', 'ex2-light', 'ex2-light-in'),
]

const ex3Components: Component[] = [
  makeComponent(
    'ex3-power',
    'power',
    '电源',
    { x: 100, y: 300 },
    [cp('ex3-power-in', 0, 20, 'N'), cp('ex3-power-out', 60, 20, 'L')],
    BASIC_COMPONENT_PARAMS.power,
  ),
  makeComponent(
    'ex3-breaker',
    'circuit_breaker',
    '断路器',
    { x: 300, y: 300 },
    [cp('ex3-breaker-in', 0, 15, 'L'), cp('ex3-breaker-out', 50, 15, 'L')],
    BASIC_COMPONENT_PARAMS.circuit_breaker,
  ),
  makeComponent(
    'ex3-outlet1',
    'outlet',
    '插座 1',
    { x: 550, y: 150 },
    [cp('ex3-outlet1-in', 0, 20, 'L'), cp('ex3-outlet1-out', 50, 20, 'N')],
    { ...BASIC_COMPONENT_PARAMS.outlet, power: 200, resistance: 242 },
  ),
  makeComponent(
    'ex3-outlet2',
    'outlet',
    '插座 2',
    { x: 550, y: 300 },
    [cp('ex3-outlet2-in', 0, 20, 'L'), cp('ex3-outlet2-out', 50, 20, 'N')],
    { ...BASIC_COMPONENT_PARAMS.outlet, power: 200, resistance: 242 },
  ),
  makeComponent(
    'ex3-outlet3',
    'outlet',
    '插座 3',
    { x: 550, y: 450 },
    [cp('ex3-outlet3-in', 0, 20, 'L'), cp('ex3-outlet3-out', 50, 20, 'N')],
    { ...BASIC_COMPONENT_PARAMS.outlet, power: 200, resistance: 242 },
  ),
]

const ex3Wires: Wire[] = [
  makeWire('ex3-w1', 'ex3-power', 'ex3-power-out', 'ex3-breaker', 'ex3-breaker-in'),
  makeWire('ex3-w2', 'ex3-breaker', 'ex3-breaker-out', 'ex3-outlet1', 'ex3-outlet1-in'),
  makeWire('ex3-w3', 'ex3-breaker', 'ex3-breaker-out', 'ex3-outlet2', 'ex3-outlet2-in'),
  makeWire('ex3-w4', 'ex3-breaker', 'ex3-breaker-out', 'ex3-outlet3', 'ex3-outlet3-in'),
]

const ex4Components: Component[] = [
  makeComponent(
    'ex4-power',
    'power',
    '电源',
    { x: 100, y: 300 },
    [cp('ex4-power-in', 0, 20, 'N'), cp('ex4-power-out', 60, 20, 'L')],
    BASIC_COMPONENT_PARAMS.power,
  ),
  makeComponent(
    'ex4-breaker',
    'circuit_breaker',
    '厨房断路器',
    { x: 300, y: 300 },
    [cp('ex4-breaker-in', 0, 15, 'L'), cp('ex4-breaker-out', 50, 15, 'L')],
    BASIC_COMPONENT_PARAMS.circuit_breaker,
  ),
  makeComponent(
    'ex4-fridge',
    'refrigerator',
    '冰箱',
    { x: 550, y: 200 },
    [cp('ex4-fridge-in', 0, 25, 'L'), cp('ex4-fridge-out', 60, 25, 'N')],
    APPLIANCE_PARAMS.refrigerator,
  ),
  makeComponent(
    'ex4-heater',
    'water_heater',
    '热水器',
    { x: 550, y: 420 },
    [cp('ex4-heater-in', 0, 25, 'L'), cp('ex4-heater-out', 60, 25, 'N')],
    APPLIANCE_PARAMS.water_heater,
  ),
]

const ex4Wires: Wire[] = [
  makeWire('ex4-w1', 'ex4-power', 'ex4-power-out', 'ex4-breaker', 'ex4-breaker-in'),
  makeWire('ex4-w2', 'ex4-breaker', 'ex4-breaker-out', 'ex4-fridge', 'ex4-fridge-in'),
  makeWire('ex4-w3', 'ex4-breaker', 'ex4-breaker-out', 'ex4-heater', 'ex4-heater-in'),
]

const ex5Components: Component[] = [
  makeComponent(
    'ex5-power',
    'power',
    '电源',
    { x: 100, y: 300 },
    [cp('ex5-power-in', 0, 20, 'N'), cp('ex5-power-out', 60, 20, 'L')],
    BASIC_COMPONENT_PARAMS.power,
  ),
  makeComponent(
    'ex5-breaker',
    'circuit_breaker',
    '空调断路器 25A',
    { x: 350, y: 300 },
    [cp('ex5-breaker-in', 0, 15, 'L'), cp('ex5-breaker-out', 50, 15, 'L')],
    { ...BASIC_COMPONENT_PARAMS.circuit_breaker, maxCurrent: 25 },
  ),
  makeComponent(
    'ex5-ac',
    'air_conditioner',
    '空调',
    { x: 600, y: 300 },
    [cp('ex5-ac-in', 0, 25, 'L'), cp('ex5-ac-out', 60, 25, 'N')],
    APPLIANCE_PARAMS.air_conditioner,
  ),
]

const ex5Wires: Wire[] = [
  makeWire('ex5-w1', 'ex5-power', 'ex5-power-out', 'ex5-breaker', 'ex5-breaker-in'),
  makeWire('ex5-w2', 'ex5-breaker', 'ex5-breaker-out', 'ex5-ac', 'ex5-ac-in'),
]

const ex6Components: Component[] = [
  makeComponent(
    'ex6-power',
    'power',
    '总电源',
    { x: 50, y: 350 },
    [cp('ex6-power-in', 0, 20, 'N'), cp('ex6-power-out', 60, 20, 'L')],
    BASIC_COMPONENT_PARAMS.power,
  ),
  makeComponent(
    'ex6-main-breaker',
    'circuit_breaker',
    '总断路器',
    { x: 200, y: 350 },
    [cp('ex6-mb-in', 0, 15, 'L'), cp('ex6-mb-out', 50, 15, 'L')],
    { ...BASIC_COMPONENT_PARAMS.circuit_breaker, maxCurrent: 63 },
  ),
  makeComponent(
    'ex6-light-switch',
    'switch',
    '照明开关',
    { x: 450, y: 100 },
    [cp('ex6-ls-in', 0, 15, 'L'), cp('ex6-ls-out', 50, 15, 'L')],
    BASIC_COMPONENT_PARAMS.switch,
  ),
  makeComponent(
    'ex6-light',
    'light',
    '客厅灯',
    { x: 650, y: 100 },
    [cp('ex6-light-in', 0, 20, 'L'), cp('ex6-light-out', 50, 20, 'N')],
    BASIC_COMPONENT_PARAMS.light,
  ),
  makeComponent(
    'ex6-outlet1',
    'outlet',
    '插座 1',
    { x: 450, y: 250 },
    [cp('ex6-o1-in', 0, 20, 'L'), cp('ex6-o1-out', 50, 20, 'N')],
    { ...BASIC_COMPONENT_PARAMS.outlet, power: 200, resistance: 242 },
  ),
  makeComponent(
    'ex6-outlet2',
    'outlet',
    '插座 2',
    { x: 650, y: 250 },
    [cp('ex6-o2-in', 0, 20, 'L'), cp('ex6-o2-out', 50, 20, 'N')],
    { ...BASIC_COMPONENT_PARAMS.outlet, power: 200, resistance: 242 },
  ),
  makeComponent(
    'ex6-outlet3',
    'outlet',
    '插座 3',
    { x: 850, y: 250 },
    [cp('ex6-o3-in', 0, 20, 'L'), cp('ex6-o3-out', 50, 20, 'N')],
    { ...BASIC_COMPONENT_PARAMS.outlet, power: 200, resistance: 242 },
  ),
  makeComponent(
    'ex6-ac',
    'air_conditioner',
    '空调',
    { x: 450, y: 420 },
    [cp('ex6-ac-in', 0, 25, 'L'), cp('ex6-ac-out', 60, 25, 'N')],
    APPLIANCE_PARAMS.air_conditioner,
  ),
  makeComponent(
    'ex6-fridge',
    'refrigerator',
    '冰箱',
    { x: 450, y: 570 },
    [cp('ex6-fridge-in', 0, 25, 'L'), cp('ex6-fridge-out', 60, 25, 'N')],
    APPLIANCE_PARAMS.refrigerator,
  ),
  makeComponent(
    'ex6-heater',
    'water_heater',
    '热水器',
    { x: 700, y: 570 },
    [cp('ex6-heater-in', 0, 25, 'L'), cp('ex6-heater-out', 60, 25, 'N')],
    APPLIANCE_PARAMS.water_heater,
  ),
]

const ex6Wires: Wire[] = [
  makeWire('ex6-w1', 'ex6-power', 'ex6-power-out', 'ex6-main-breaker', 'ex6-mb-in'),
  makeWire('ex6-w2', 'ex6-main-breaker', 'ex6-mb-out', 'ex6-light-switch', 'ex6-ls-in'),
  makeWire('ex6-w3', 'ex6-light-switch', 'ex6-ls-out', 'ex6-light', 'ex6-light-in'),
  makeWire('ex6-w4', 'ex6-main-breaker', 'ex6-mb-out', 'ex6-outlet1', 'ex6-o1-in'),
  makeWire('ex6-w5', 'ex6-main-breaker', 'ex6-mb-out', 'ex6-outlet2', 'ex6-o2-in'),
  makeWire('ex6-w6', 'ex6-main-breaker', 'ex6-mb-out', 'ex6-outlet3', 'ex6-o3-in'),
  makeWire('ex6-w7', 'ex6-main-breaker', 'ex6-mb-out', 'ex6-ac', 'ex6-ac-in'),
  makeWire('ex6-w8', 'ex6-main-breaker', 'ex6-mb-out', 'ex6-fridge', 'ex6-fridge-in'),
  makeWire('ex6-w9', 'ex6-main-breaker', 'ex6-mb-out', 'ex6-heater', 'ex6-heater-in'),
]

const ex7Components: Component[] = [
  makeComponent(
    'ex7-power',
    'power',
    '电源',
    { x: 100, y: 300 },
    [cp('ex7-power-in', 0, 20, 'N'), cp('ex7-power-out', 60, 20, 'L')],
    BASIC_COMPONENT_PARAMS.power,
  ),
  makeComponent(
    'ex7-breaker',
    'circuit_breaker',
    '断路器',
    { x: 300, y: 300 },
    [cp('ex7-breaker-in', 0, 15, 'L'), cp('ex7-breaker-out', 50, 15, 'L')],
    BASIC_COMPONENT_PARAMS.circuit_breaker,
  ),
  makeComponent(
    'ex7-outlet',
    'outlet_5hole',
    '五孔插座',
    { x: 550, y: 300 },
    [cp('ex7-outlet-L', 0, 20, 'L'), cp('ex7-outlet-N', 50, 20, 'N'), cp('ex7-outlet-E', 25, 0, 'E')],
    { ...BASIC_COMPONENT_PARAMS.outlet_5hole, power: 200, resistance: 242 },
  ),
]

const ex7Wires: Wire[] = [
  makeWire('ex7-w1', 'ex7-power', 'ex7-power-out', 'ex7-breaker', 'ex7-breaker-in'),
  makeWire('ex7-w2', 'ex7-breaker', 'ex7-breaker-out', 'ex7-outlet', 'ex7-outlet-L'),
]

const ex8Components: Component[] = [
  makeComponent(
    'ex8-power',
    'power',
    '电源',
    { x: 100, y: 300 },
    [cp('ex8-power-in', 0, 20, 'N'), cp('ex8-power-out', 60, 20, 'L')],
    BASIC_COMPONENT_PARAMS.power,
  ),
  makeComponent(
    'ex8-breaker',
    'circuit_breaker',
    '断路器',
    { x: 300, y: 300 },
    [cp('ex8-breaker-in', 0, 15, 'L'), cp('ex8-breaker-out', 50, 15, 'L')],
    BASIC_COMPONENT_PARAMS.circuit_breaker,
  ),
  makeComponent(
    'ex8-dual-sw',
    'dual_switch',
    '双联双控开关',
    { x: 500, y: 280 },
    [
      cp('ex8-dsw-L1in', 0, 10, 'L1'),
      cp('ex8-dsw-L1out', 60, 10, 'L1'),
      cp('ex8-dsw-L2in', 0, 30, 'L2'),
      cp('ex8-dsw-L2out', 60, 30, 'L2'),
    ],
    BASIC_COMPONENT_PARAMS.dual_switch,
  ),
  makeComponent(
    'ex8-light1',
    'light',
    '灯具 1',
    { x: 700, y: 200 },
    [cp('ex8-light1-in', 0, 20, 'L'), cp('ex8-light1-out', 50, 20, 'N')],
    BASIC_COMPONENT_PARAMS.light,
  ),
  makeComponent(
    'ex8-light2',
    'light',
    '灯具 2',
    { x: 700, y: 400 },
    [cp('ex8-light2-in', 0, 20, 'L'), cp('ex8-light2-out', 50, 20, 'N')],
    BASIC_COMPONENT_PARAMS.light,
  ),
]

const ex8Wires: Wire[] = [
  makeWire('ex8-w1', 'ex8-power', 'ex8-power-out', 'ex8-breaker', 'ex8-breaker-in'),
  makeWire('ex8-w2', 'ex8-breaker', 'ex8-breaker-out', 'ex8-dual-sw', 'ex8-dsw-L1in'),
  makeWire('ex8-w3', 'ex8-breaker', 'ex8-breaker-out', 'ex8-dual-sw', 'ex8-dsw-L2in'),
  makeWire('ex8-w4', 'ex8-dual-sw', 'ex8-dsw-L1out', 'ex8-light1', 'ex8-light1-in'),
  makeWire('ex8-w5', 'ex8-dual-sw', 'ex8-dsw-L2out', 'ex8-light2', 'ex8-light2-in'),
]

export const singleLightSwitch = makeDiagram('ex1', '单灯单控', ex1Components, ex1Wires)
export const dualSwitchLight = makeDiagram('ex2', '一灯双控', ex2Components, ex2Wires)
export const outletCircuit = makeDiagram('ex3', '插座回路', ex3Components, ex3Wires)
export const kitchenCircuit = makeDiagram('ex4', '厨房回路', ex4Components, ex4Wires)
export const acDedicatedLine = makeDiagram('ex5', '空调专线', ex5Components, ex5Wires)
export const wholeHouseDistribution = makeDiagram('ex6', '全屋配电', ex6Components, ex6Wires)
export const fiveHoleOutletWiring = makeDiagram('ex7', '五孔插座接线', ex7Components, ex7Wires)
export const dualSwitchWiring = makeDiagram('ex8', '双联双控接线', ex8Components, ex8Wires)

export const CIRCUIT_EXAMPLES: CircuitExample[] = [
  {
    name: '单灯单控',
    description: '最基础的照明回路：电源经过断路器和开关后驱动单个灯具。',
    diagram: singleLightSwitch,
    steps: makeSteps(
      '先把火线 L 从电源接到断路器输入端。',
      '再把断路器输出端接到单控开关输入端。',
      '将开关输出端接到灯具的 L 端子。',
      '最后把灯具的 N 端接回电源零线 N。',
    ),
  },
  {
    name: '一灯双控',
    description: '用两个控制点演示一盏灯的双控接线思路。',
    diagram: dualSwitchLight,
    steps: makeSteps(
      '先把电源火线 L 接到断路器输入端。',
      '从断路器输出端分别引出两路火线到两个开关输入端。',
      '将两个开关的输出端都接到灯具的 L 端，观察双控演示结构。',
      '把灯具的 N 端接回电源零线 N。',
    ),
  },
  {
    name: '插座回路',
    description: '一个断路器下并联三个常见插座负载。',
    diagram: outletCircuit,
    steps: makeSteps(
      '先把电源火线 L 接入断路器。',
      '从断路器输出端分别引到三个插座的 L 端。',
      '将三个插座的 N 端分别回接到电源零线 N。',
      '确认三个插座并联在同一回路上。',
    ),
  },
  {
    name: '厨房回路',
    description: '厨房回路由独立断路器带动冰箱和热水器两个负载。',
    diagram: kitchenCircuit,
    steps: makeSteps(
      '先把电源火线 L 接到厨房断路器输入端。',
      '从断路器输出端分别接到冰箱和热水器的 L 端。',
      '将两个负载的 N 端分别接回电源零线 N。',
      '检查厨房大功率负载都经过独立保护。',
    ),
  },
  {
    name: '空调专线',
    description: '单独的 25A 断路器保护空调专线。',
    diagram: acDedicatedLine,
    steps: makeSteps(
      '先把电源火线 L 接到 25A 断路器输入端。',
      '再把断路器输出端接到空调的 L 端。',
      '将空调的 N 端接回电源零线 N。',
      '确认空调负载独占一条受保护支路。',
    ),
  },
  {
    name: '全屋配电',
    description: '总断路器下分出照明、插座、空调和厨房四个支路。',
    diagram: wholeHouseDistribution,
    steps: makeSteps(
      '先把总电源火线 L 接到总断路器输入端。',
      '从总断路器输出端分出照明、插座、空调和厨房四路火线。',
      '照明支路串联开关后再接到灯具 L 端。',
      '插座、空调、冰箱和热水器分别并联接入各自负载端。',
      '最后把所有负载的 N 端统一回接到零线 N。',
    ),
  },
  {
    name: '五孔插座接线',
    description: '演示五孔插座的 L、N、E 三端口接线位置。',
    diagram: fiveHoleOutletWiring,
    steps: makeSteps(
      '先把电源火线 L 接到断路器输入端。',
      '再把断路器输出端接到五孔插座的 L 端。',
      '将插座的 N 端接回电源零线 N。',
      '把插座的 E 端接到保护地线端子。',
    ),
  },
  {
    name: '双联双控接线',
    description: '同一面板上的双联开关分别控制两盏灯。',
    diagram: dualSwitchWiring,
    steps: makeSteps(
      '先把电源火线 L 接到断路器输入端。',
      '从断路器输出端分别引到双联开关的 L1 和 L2 输入端。',
      '将 L1 输出端接到灯具 1 的 L 端，将 L2 输出端接到灯具 2 的 L 端。',
      '把两盏灯的 N 端分别接回电源零线 N。',
    ),
  },
]
