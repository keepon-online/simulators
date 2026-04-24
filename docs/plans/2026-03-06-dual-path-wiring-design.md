# 双路引擎 + 完整接线示例 实现计划

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 为电路模拟器添加完整的 L/N 双路线支持，让所有示例显示完整回路，计算引擎能感知并校验 N 线路径。

**Architecture:** Wire 增加 lineType 属性（自动推导），计算引擎在构建邻接表时按 lineType 过滤（L 路径用于电阻计算，N 路径用于回路校验），示例补全 N 线形成可视环形回路，新增 2 个示例覆盖缺失组件。

**Tech Stack:** TypeScript, React 19, Vitest, Vite

---

## Task 1: Wire 类型增加 lineType

**Files:**
- Modify: `src/types/index.ts:92-104` (Wire interface)
- Modify: `src/types/index.ts:117-121` (FaultType)
- Test: `src/__tests__/models.test.ts`

**Step 1: Write the failing test**

在 `src/__tests__/models.test.ts` 中添加：

```typescript
describe('Wire lineType', () => {
  it('should include lineType on Wire interface', () => {
    const wire: Wire = {
      id: 'test-w1',
      from: { componentId: 'c1', pointId: 'p1' },
      to: { componentId: 'c2', pointId: 'p2' },
      lineType: 'L',
    }
    expect(wire.lineType).toBe('L')
  })

  it('should allow N and E lineTypes', () => {
    const wireN: Wire = {
      id: 'test-w2',
      from: { componentId: 'c1', pointId: 'p1' },
      to: { componentId: 'c2', pointId: 'p2' },
      lineType: 'N',
    }
    const wireE: Wire = {
      id: 'test-w3',
      from: { componentId: 'c1', pointId: 'p1' },
      to: { componentId: 'c2', pointId: 'p2' },
      lineType: 'E',
    }
    expect(wireN.lineType).toBe('N')
    expect(wireE.lineType).toBe('E')
  })

  it('should allow undefined lineType for backward compat', () => {
    const wire: Wire = {
      id: 'test-w4',
      from: { componentId: 'c1', pointId: 'p1' },
      to: { componentId: 'c2', pointId: 'p2' },
    }
    expect(wire.lineType).toBeUndefined()
  })
})
```

**Step 2: Run test to verify it fails**

Run: `bun test src/__tests__/models.test.ts --run`
Expected: FAIL — `lineType` does not exist on type `Wire`

**Step 3: Modify types**

In `src/types/index.ts`, add `lineType` to Wire:

```typescript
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
  lineType?: 'L' | 'N' | 'E'
}
```

Add `neutral_open` to FaultType:

```typescript
export type FaultType = 
  | 'short_circuit'
  | 'overload'
  | 'open_circuit'
  | 'ground_fault'
  | 'neutral_open'
```

**Step 4: Run test to verify it passes**

Run: `bun test src/__tests__/models.test.ts --run`
Expected: PASS

**Step 5: Commit**

```bash
git add src/types/index.ts src/__tests__/models.test.ts
git commit -m "feat: add lineType to Wire and neutral_open fault type"
```

---

## Task 2: createWire 自动推导 lineType

**Files:**
- Modify: `src/engine/models.ts:130-150` (createWire function)
- Add helper: `src/engine/models.ts` (inferLineType function)
- Test: `src/__tests__/models.test.ts`

**Step 1: Write the failing test**

```typescript
import { createComponent, createWire } from '../engine/models'

describe('createWire lineType inference', () => {
  it('should infer L lineType from L-labeled port', () => {
    const power = createComponent('power', '电源', { x: 0, y: 0 })
    const breaker = createComponent('circuit_breaker', '断路器', { x: 100, y: 0 })
    const lPort = power.connections.find(c => c.label === 'L')!
    const bPort = breaker.connections.find(c => c.label === 'L')!
    const wire = createWire(power.id, lPort.id, breaker.id, bPort.id)
    expect(wire.lineType).toBe('L')
  })

  it('should infer N lineType from N-labeled port', () => {
    const light = createComponent('light', '灯', { x: 0, y: 0 })
    const power = createComponent('power', '电源', { x: 100, y: 0 })
    const nPortLight = light.connections.find(c => c.label === 'N')!
    const nPortPower = power.connections.find(c => c.label === 'N')!
    const wire = createWire(light.id, nPortLight.id, power.id, nPortPower.id)
    expect(wire.lineType).toBe('N')
  })

  it('should infer E lineType from E-labeled port', () => {
    const outlet5 = createComponent('outlet_5hole', '五孔', { x: 0, y: 0 })
    const ePort = outlet5.connections.find(c => c.label === 'E')!
    const wire = createWire(outlet5.id, ePort.id, 'ground', 'gnd-point')
    expect(wire.lineType).toBe('E')
  })

  it('should infer L for L1/L2 labeled ports', () => {
    const dualSw = createComponent('dual_switch', '双联', { x: 0, y: 0 })
    const l1Port = dualSw.connections.find(c => c.label === 'L1')!
    const wire = createWire(dualSw.id, l1Port.id, 'other', 'other-point')
    expect(wire.lineType).toBe('L')
  })

  it('should leave lineType undefined for unlabeled ports', () => {
    const wireComp = createComponent('wire', '导线', { x: 0, y: 0 })
    const port = wireComp.connections[0]
    const wire = createWire(wireComp.id, port.id, 'other', 'other-point')
    expect(wire.lineType).toBeUndefined()
  })
})
```

**Step 2: Run test to verify it fails**

Run: `bun test src/__tests__/models.test.ts --run`
Expected: FAIL — createWire does not return lineType

**Step 3: Implement lineType inference**

In `src/engine/models.ts`, add helper and modify createWire:

```typescript
export function inferLineType(label?: string): 'L' | 'N' | 'E' | undefined {
  if (!label) return undefined
  const upper = label.toUpperCase()
  if (upper.startsWith('L')) return 'L'
  if (upper === 'N') return 'N'
  if (upper === 'E' || upper === 'PE') return 'E'
  return undefined
}

export function createWire(
  fromComponentId: string,
  fromPointId: string,
  toComponentId: string,
  toPointId: string,
  points?: { x: number; y: number }[],
  fromLabel?: string,
): Wire {
  return {
    id: generateId(),
    from: { componentId: fromComponentId, pointId: fromPointId },
    to: { componentId: toComponentId, pointId: toPointId },
    points,
    lineType: inferLineType(fromLabel),
  }
}
```

Note: The caller must pass `fromLabel` from the ConnectionPoint. Update all callsites of `createWire` — in `CircuitCanvas.tsx` where wires are created on drag-connect, pass the `fromPoint.label`.

**Step 4: Run test to verify it passes**

Run: `bun test src/__tests__/models.test.ts --run`
Expected: PASS

**Step 5: Commit**

```bash
git add src/engine/models.ts src/__tests__/models.test.ts
git commit -m "feat: auto-infer lineType in createWire from port label"
```

---

## Task 3: 计算引擎 — L 路径邻接表过滤

**Files:**
- Modify: `src/engine/calculator.ts:147-165` (buildAdjacencyList)
- Test: `src/__tests__/integration.test.ts`

**Step 1: Write the failing test**

```typescript
describe('L-path adjacency filtering', () => {
  it('should not include N-type wires in conducting tree', () => {
    // Build a diagram with both L and N wires
    // power(L) → breaker(L) → light(L) [L wires]
    // light(N) → power(N) [N wire]
    // Calculate: light should be downstream of breaker, not direct child of power
    const diagram = makeDiagramWithNWires() // helper
    const state = calculateCircuitState(diagram)
    const lightValues = state.electricalValues.get('light-id')
    // Light should have current (circuit is complete via both L and N)
    expect(lightValues?.current).toBeGreaterThan(0)
    // Total current should be correct for one light bulb at 220V
  })

  it('should treat undefined lineType wires as L-compatible', () => {
    // Backward compat: old wires without lineType still work
    const diagram = makeDiagramWithOldWires() // no lineType
    const state = calculateCircuitState(diagram)
    expect(state.isValid).toBe(true)
  })
})
```

**Step 2: Run test to verify it fails**

Run: `bun test src/__tests__/integration.test.ts --run`
Expected: FAIL

**Step 3: Modify buildAdjacencyList**

In `src/engine/calculator.ts`:

```typescript
function buildAdjacencyList(diagram: CircuitDiagram, lineTypes?: Set<string>): AdjacencyList {
  const adjacencyList: AdjacencyList = {}
  
  diagram.components.forEach(comp => {
    adjacencyList[comp.id] = []
  })
  
  diagram.wires.forEach(wire => {
    // Filter by lineType if specified
    if (lineTypes) {
      const wt = wire.lineType
      // undefined lineType treated as L-compatible
      if (wt && !lineTypes.has(wt)) return
      if (!wt && !lineTypes.has('L')) return
    }
    
    const fromId = wire.from.componentId
    const toId = wire.to.componentId
    
    if (adjacencyList[fromId] && adjacencyList[toId]) {
      adjacencyList[fromId].push(toId)
      adjacencyList[toId].push(fromId)
    }
  })
  
  return adjacencyList
}
```

Update call sites:
- `calculateCircuitState`: `buildAdjacencyList(diagram, new Set(['L']))` for conducting tree
- `findPath`: also use L-only adjacency
- New function: `buildNPathAdjacency` = `buildAdjacencyList(diagram, new Set(['N']))`

**Step 4: Run test to verify it passes**

Run: `bun test src/__tests__/integration.test.ts --run`
Expected: PASS

**Step 5: Commit**

```bash
git add src/engine/calculator.ts src/__tests__/integration.test.ts
git commit -m "feat: filter adjacency list by wire lineType for L-path calculation"
```

---

## Task 4: N 路径回路校验 + neutral_open 故障

**Files:**
- Modify: `src/engine/calculator.ts` (add N-path check in calculateCircuitState)
- Modify: `src/engine/faultDetector.ts` (add detectNeutralOpen)
- Test: `src/__tests__/integration.test.ts`

**Step 1: Write the failing test**

```typescript
describe('N-path verification', () => {
  it('should report neutral_open when load has L but no N path', () => {
    // Diagram: power(L) → breaker → light(L) [only L wires, no N wire]
    const diagram = makeDiagramOnlyLWires()
    const faults = detectFaults(diagram)
    const neutralFault = faults.find(f => f.type === 'neutral_open')
    expect(neutralFault).toBeDefined()
    expect(neutralFault?.message).toContain('零线')
  })

  it('should not report neutral_open when both L and N paths exist', () => {
    const diagram = makeDiagramWithBothPaths() // L + N wires
    const faults = detectFaults(diagram)
    const neutralFault = faults.find(f => f.type === 'neutral_open')
    expect(neutralFault).toBeUndefined()
  })

  it('should not report neutral_open for old circuits without lineType', () => {
    // Backward compat: wires without lineType → no neutral_open faults
    const diagram = makeDiagramWithOldWires()
    const faults = detectFaults(diagram)
    const neutralFault = faults.find(f => f.type === 'neutral_open')
    expect(neutralFault).toBeUndefined()
  })
})
```

**Step 2: Run test to verify it fails**

Run: `bun test src/__tests__/integration.test.ts --run`
Expected: FAIL

**Step 3: Implement N-path checking**

In `src/engine/faultDetector.ts`, add:

```typescript
export function detectNeutralOpen(
  diagram: CircuitDiagram,
  component: Component
): FaultDetection | null {
  // Only check load components (light, outlet, appliances, etc.)
  const loadTypes = ['light', 'outlet', 'outlet_5hole', 'resistor',
    'refrigerator', 'air_conditioner', 'tv', 'washer', 'water_heater']
  if (!loadTypes.includes(component.type)) return null

  // Skip if no wires have lineType (backward compat)
  const hasAnyLineType = diagram.wires.some(w => w.lineType !== undefined)
  if (!hasAnyLineType) return null

  // Check: does this component have an N-wire connected to its N port?
  const nPort = component.connections.find(c => c.label === 'N')
  if (!nPort) return null

  const hasNWire = diagram.wires.some(w =>
    (w.from.componentId === component.id && w.from.pointId === nPort.id) ||
    (w.to.componentId === component.id && w.to.pointId === nPort.id)
  )
  if (hasNWire) return null

  return {
    type: 'neutral_open',
    componentId: component.id,
    message: `元件 ${component.name} 零线(N)未接通，电路回路不完整`,
    severity: 'warning',
  }
}
```

Add to `detectFaults()` main loop after other checks.

**Step 4: Run test to verify it passes**

Run: `bun test src/__tests__/integration.test.ts --run`
Expected: PASS

**Step 5: Commit**

```bash
git add src/engine/calculator.ts src/engine/faultDetector.ts src/__tests__/integration.test.ts
git commit -m "feat: add N-path verification and neutral_open fault detection"
```

---

## Task 5: 示例 examples.ts — makeWire 添加 lineType 支持

**Files:**
- Modify: `src/data/examples.ts` (makeWire helper, all examples)
- Test: `src/__tests__/examples.test.ts`

**Step 1: Write the failing test**

```typescript
describe('Example wires have lineType', () => {
  CIRCUIT_EXAMPLES.forEach(example => {
    it(`${example.name}: all wires should have lineType`, () => {
      example.diagram.wires.forEach(wire => {
        expect(wire.lineType).toBeDefined()
        expect(['L', 'N', 'E']).toContain(wire.lineType)
      })
    })

    it(`${example.name}: loads should have N-wire back to power`, () => {
      const loadTypes = ['light', 'outlet', 'outlet_5hole', 'resistor',
        'refrigerator', 'air_conditioner', 'tv', 'washer', 'water_heater']
      const loads = example.diagram.components.filter(c => loadTypes.includes(c.type))
      loads.forEach(load => {
        const nPort = load.connections.find(c => c.label === 'N')
        if (!nPort) return
        const hasNWire = example.diagram.wires.some(w =>
          (w.lineType === 'N') &&
          ((w.from.componentId === load.id && w.from.pointId === nPort.id) ||
           (w.to.componentId === load.id && w.to.pointId === nPort.id))
        )
        expect(hasNWire).toBe(true)
      })
    })
  })
})
```

**Step 2: Run test to verify it fails**

Run: `bun test src/__tests__/examples.test.ts --run`
Expected: FAIL — wires have no lineType, no N wires

**Step 3: Update examples.ts**

Modify `makeWire` to accept lineType:

```typescript
function makeWire(
  id: string,
  fromComponentId: string,
  fromPointId: string,
  toComponentId: string,
  toPointId: string,
  lineType?: 'L' | 'N' | 'E',
): Wire {
  return {
    id,
    from: { componentId: fromComponentId, pointId: fromPointId },
    to: { componentId: toComponentId, pointId: toPointId },
    lineType,
  }
}
```

Then update **every example** to:
1. Add `lineType: 'L'` to all existing L-path wires
2. Add new N-path wires (with `lineType: 'N'`)
3. Add E-path wires where applicable (ex7)

**Example — ex1 单灯单控 after update:**

```typescript
const ex1Wires: Wire[] = [
  // L线 (火线)
  makeWire('ex1-w1', 'ex1-power', 'ex1-power-out', 'ex1-breaker', 'ex1-breaker-in', 'L'),
  makeWire('ex1-w2', 'ex1-breaker', 'ex1-breaker-out', 'ex1-switch', 'ex1-switch-in', 'L'),
  makeWire('ex1-w3', 'ex1-switch', 'ex1-switch-out', 'ex1-light', 'ex1-light-in', 'L'),
  // N线 (零线回路)
  makeWire('ex1-w4', 'ex1-light', 'ex1-light-out', 'ex1-power', 'ex1-power-in', 'N'),
]
```

Apply same pattern to all 8 examples. Adjust component positions for visual clarity (L wires flow left-to-right top, N wires flow right-to-left bottom).

**Step 4: Run test to verify it passes**

Run: `bun test src/__tests__/examples.test.ts --run`
Expected: PASS

**Step 5: Commit**

```bash
git add src/data/examples.ts src/__tests__/examples.test.ts
git commit -m "feat: add N-wire return paths to all 8 examples with lineType"
```

---

## Task 6: 新增示例 ex9 (保险丝) 和 ex10 (家电混合)

**Files:**
- Modify: `src/data/examples.ts`
- Test: `src/__tests__/examples.test.ts`

**Step 1: Write the failing test**

```typescript
it('should have at least 10 examples', () => {
  expect(CIRCUIT_EXAMPLES.length).toBeGreaterThanOrEqual(10)
})

it('ex9 should contain fuse component', () => {
  const ex9 = CIRCUIT_EXAMPLES.find(e => e.name.includes('保险丝'))
  expect(ex9).toBeDefined()
  const hasFuse = ex9!.diagram.components.some(c => c.type === 'fuse')
  expect(hasFuse).toBe(true)
})

it('ex10 should contain tv and washer', () => {
  const ex10 = CIRCUIT_EXAMPLES.find(e => e.name.includes('家电'))
  expect(ex10).toBeDefined()
  const hasTV = ex10!.diagram.components.some(c => c.type === 'tv')
  const hasWasher = ex10!.diagram.components.some(c => c.type === 'washer')
  expect(hasTV).toBe(true)
  expect(hasWasher).toBe(true)
})
```

**Step 2: Run test to verify it fails**

Run: `bun test src/__tests__/examples.test.ts --run`
Expected: FAIL

**Step 3: Add ex9 and ex10**

In `src/data/examples.ts`:

**ex9: 保险丝保护** — power → fuse → light (L+N complete)

**ex10: 家电混合回路** — power → breaker → tv + washer 并联 (L+N complete)

Both with full L and N wiring, steps, teachingLabel, teachingTag.

**Step 4: Run test to verify it passes**

Run: `bun test src/__tests__/examples.test.ts --run`
Expected: PASS

**Step 5: Commit**

```bash
git add src/data/examples.ts src/__tests__/examples.test.ts
git commit -m "feat: add ex9 (fuse) and ex10 (tv+washer) examples"
```

---

## Task 7: 示例布局调整 — L 上 N 下环形回路

**Files:**
- Modify: `src/data/examples.ts` (component positions)
- No test needed (visual)

**Step 1: Adjust component positions for all examples**

Design principle:
- Power source at left center
- L-path flows left to right (top half)
- N-path returns right to left (bottom half)
- Parallel branches spread vertically with adequate spacing

For each example, adjust `position: { x, y }` values:
- Increase canvas usage (wider spread)
- Separate L and N wire paths to avoid visual overlap
- For parallel examples (ex3, ex4, ex6), stagger branch positions

**Step 2: Visually verify by running dev server**

Run: `bun run dev`
Check each example in browser: L wires (red) on top, N wires (blue) on bottom, no overlapping.

**Step 3: Commit**

```bash
git add src/data/examples.ts
git commit -m "refactor: adjust example layouts for clear L/N wire separation"
```

---

## Task 8: 示例步骤文字更新

**Files:**
- Modify: `src/data/examples.ts` (steps arrays)

**Step 1: Update all example steps**

Remove references like "本示例导线仅显式展示火线连接路径" and "零线在步骤中说明". Instead, steps should describe what's visually shown:

Pattern for each example:
1. First steps: L线连接 (describe red wires)
2. Middle steps: N线回路 (describe blue wires)  
3. Optional: E线接地 (describe green wires, ex7 only)
4. Final step: verification

**Step 2: Run existing tests**

Run: `bun test --run`
Expected: all PASS

**Step 3: Commit**

```bash
git add src/data/examples.ts
git commit -m "docs: update example steps to reflect complete L/N wiring"
```

---

## Task 9: CircuitCanvas — 接线时传递 lineType

**Files:**
- Modify: `src/components/Editor/CircuitCanvas.tsx` (handlePortMouseUp, wire creation)
- Test: `src/__tests__/circuit-canvas-overlay.test.tsx`

**Step 1: Find wire creation in CircuitCanvas**

Locate `handlePortMouseUp` where new wires are created. When a user drags from port A to port B, the canvas calls `createWire`. Update to also pass the `fromPoint.label` so lineType can be inferred.

**Step 2: Update wire creation**

In CircuitCanvas, where the new wire is created after a drag-connect:

```typescript
const newWire = createWire(
  fromComp.id,
  fromPoint.id,
  toComp.id,
  toPoint.id,
  undefined,
  fromPoint.label,  // pass label for lineType inference
)
```

**Step 3: Run tests**

Run: `bun test --run`
Expected: all PASS

**Step 4: Commit**

```bash
git add src/components/Editor/CircuitCanvas.tsx
git commit -m "feat: pass port label to createWire for lineType inference"
```

---

## Task 10: CircuitCanvas — 接线交互提示

**Files:**
- Modify: `src/components/Editor/CircuitCanvas.tsx`

**Step 1: Add wiring hint during drag**

When user starts dragging from a port, show a tooltip near the cursor:
- From L port: "正在连接火线(L)" in red
- From N port: "正在连接零线(N)" in blue
- From E port: "正在连接地线(E)" in green

**Step 2: Highlight compatible ports only**

During drag, highlight only ports with matching terminal group:
- Dragging from L → only L ports highlighted
- Dragging from N → only N ports highlighted
- Dragging from E → only E ports highlighted
- Other ports: reduced opacity / gray

**Step 3: Visually verify**

Run: `bun run dev`
Test drag from L, N, E ports; verify hints and highlighting.

**Step 4: Commit**

```bash
git add src/components/Editor/CircuitCanvas.tsx
git commit -m "feat: show wiring hints and highlight compatible ports during drag"
```

---

## Task 11: 导线渲染增强 — N线电流动画方向

**Files:**
- Modify: `src/components/Editor/CircuitCanvas.tsx` (renderWire function)
- Modify: `src/index.css` (if animation changes needed)

**Step 1: Differentiate wire width by lineType**

In `renderWire`:
- L wires: strokeWidth 2.5
- N wires: strokeWidth 2
- E wires: strokeWidth 2, strokeDasharray for dashed

**Step 2: Reverse animation direction for N wires**

The current flow animation uses `@keyframes flow` with `stroke-dashoffset`. For N wires, reverse the direction to show current flowing back toward power source.

Detect N wire: check `fromPoint.label === 'N'` or `wire.lineType === 'N'`.

**Step 3: Visually verify**

Run: `bun run dev`
Load an example, verify:
- L wires animate left→right (away from power)
- N wires animate right→left (back to power)
- E wires are dashed green, no animation

**Step 4: Commit**

```bash
git add src/components/Editor/CircuitCanvas.tsx src/index.css
git commit -m "feat: differentiate L/N/E wire rendering and animation direction"
```

---

## Task 12: 组件一致性 — 示例连接点与默认对齐

**Files:**
- Modify: `src/data/examples.ts`
- Test: `src/__tests__/examples.test.ts`

**Step 1: Write the test**

```typescript
import { createDefaultConnections } from '../engine/models'

describe('Example component consistency', () => {
  CIRCUIT_EXAMPLES.forEach(example => {
    example.diagram.components.forEach(comp => {
      it(`${example.name}/${comp.name}: connections match default layout`, () => {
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
```

**Step 2: Run test to verify it fails**

Run: `bun test src/__tests__/examples.test.ts --run`
Expected: likely FAIL — some examples may have slightly different coordinates

**Step 3: Fix any mismatches**

Update example `cp()` calls to match `createDefaultConnections()` values exactly.

**Step 4: Run test to verify it passes**

Run: `bun test src/__tests__/examples.test.ts --run`
Expected: PASS

**Step 5: Commit**

```bash
git add src/data/examples.ts src/__tests__/examples.test.ts
git commit -m "fix: align example connection points with default component layout"
```

---

## Task 13: 向后兼容 — parser.ts 处理旧数据

**Files:**
- Modify: `src/engine/parser.ts`
- Test: `src/__tests__/parser.test.ts`

**Step 1: Write the failing test**

```typescript
describe('Backward compatibility', () => {
  it('should load circuits saved without lineType', () => {
    const oldJson = JSON.stringify({
      id: 'old-circuit',
      name: 'Old Circuit',
      components: [/* ... power, light ... */],
      wires: [{ id: 'w1', from: { componentId: 'p', pointId: 'p1' }, to: { componentId: 'l', pointId: 'l1' } }],
      createdAt: '2026-01-01',
      updatedAt: '2026-01-01',
    })
    const diagram = parseDiagram(oldJson)
    expect(diagram).toBeDefined()
    expect(diagram!.wires[0].lineType).toBeUndefined()
  })
})
```

**Step 2: Verify parser handles missing lineType gracefully**

The parser likely uses JSON.parse and type assertion. Verify that `lineType?: ...` being optional means old data just works. If parser does any validation, ensure it doesn't reject wires without lineType.

**Step 3: Run test**

Run: `bun test src/__tests__/parser.test.ts --run`
Expected: PASS (likely already works due to optional field)

**Step 4: Commit if changes needed**

```bash
git add src/engine/parser.ts src/__tests__/parser.test.ts
git commit -m "fix: ensure backward compatibility for circuits without wire lineType"
```

---

## Task 14: 全量测试 + 收尾

**Step 1: Run all tests**

```bash
bun test --run
```

Expected: all PASS

**Step 2: Run type check**

```bash
bun run build
```

Expected: no TypeScript errors, clean build

**Step 3: Visual smoke test**

```bash
bun run dev
```

Manually verify:
- [ ] All 10 examples load with L (red) and N (blue) wires visible
- [ ] ex7 also shows E (green dashed) wire
- [ ] Switching off a switch breaks the circuit correctly
- [ ] Fault panel shows neutral_open when N wire is missing
- [ ] Dragging from N port shows "正在连接零线(N)" hint
- [ ] Old saved circuits in LocalStorage still load and work
- [ ] New manually created circuits get lineType automatically

**Step 4: Final commit**

```bash
git add -A
git commit -m "chore: all tests passing, dual-path wiring complete"
```
