import { describe, expect, it } from 'vitest'
import { createCircuitDiagram, createComponent, createWire, addComponent, addWire } from '@/engine/models'
import { applyWireUndo, pushWireUndoEntry } from '@/engine/wireUndo'

describe('wiring-only undo helpers', () => {
  it('single-step undo should restore previous wire snapshot', () => {
    let diagram = createCircuitDiagram('undo-single')
    const power = createComponent('power', '电源', { x: 100, y: 100 })
    const light = createComponent('light', '灯', { x: 300, y: 100 })
    diagram = addComponent(diagram, power)
    diagram = addComponent(diagram, light)

    let stack: ReturnType<typeof pushWireUndoEntry> = []
    stack = pushWireUndoEntry(stack, diagram)
    diagram = addWire(diagram, createWire(power.id, power.connections[1].id, light.id, light.connections[0].id))

    expect(diagram.wires.length).toBe(1)
    const result = applyWireUndo(stack, diagram)
    expect(result.diagram.wires.length).toBe(0)
    expect(result.stack.length).toBe(0)
  })

  it('multi-step undo should revert in reverse order', () => {
    let diagram = createCircuitDiagram('undo-multi')
    const power = createComponent('power', '电源', { x: 80, y: 100 })
    const l1 = createComponent('light', '灯1', { x: 260, y: 100 })
    const l2 = createComponent('light', '灯2', { x: 260, y: 200 })
    const l3 = createComponent('light', '灯3', { x: 260, y: 300 })
    diagram = addComponent(addComponent(addComponent(addComponent(diagram, power), l1), l2), l3)

    let stack: ReturnType<typeof pushWireUndoEntry> = []

    stack = pushWireUndoEntry(stack, diagram)
    diagram = addWire(diagram, createWire(power.id, power.connections[1].id, l1.id, l1.connections[0].id))
    stack = pushWireUndoEntry(stack, diagram)
    diagram = addWire(diagram, createWire(power.id, power.connections[1].id, l2.id, l2.connections[0].id))
    stack = pushWireUndoEntry(stack, diagram)
    diagram = addWire(diagram, createWire(power.id, power.connections[1].id, l3.id, l3.connections[0].id))

    expect(diagram.wires.length).toBe(3)

    let r = applyWireUndo(stack, diagram)
    expect(r.diagram.wires.length).toBe(2)

    r = applyWireUndo(r.stack, r.diagram)
    expect(r.diagram.wires.length).toBe(1)

    r = applyWireUndo(r.stack, r.diagram)
    expect(r.diagram.wires.length).toBe(0)
  })

  it('undo on empty history should be no-op', () => {
    const diagram = createCircuitDiagram('undo-empty')
    const r = applyWireUndo([], diagram)
    expect(r.diagram).toBe(diagram)
    expect(r.stack.length).toBe(0)
  })

  it('redo branch should be invalidated after undo then adding a new wire', () => {
    let diagram = createCircuitDiagram('undo-branch-invalidation')
    const power = createComponent('power', '电源', { x: 80, y: 100 })
    const a = createComponent('light', '灯A', { x: 260, y: 100 })
    const b = createComponent('light', '灯B', { x: 260, y: 200 })
    const c = createComponent('light', '灯C', { x: 260, y: 300 })
    diagram = addComponent(addComponent(addComponent(addComponent(diagram, power), a), b), c)

    let stack: ReturnType<typeof pushWireUndoEntry> = []

    stack = pushWireUndoEntry(stack, diagram)
    diagram = addWire(diagram, createWire(power.id, power.connections[1].id, a.id, a.connections[0].id))
    stack = pushWireUndoEntry(stack, diagram)
    diagram = addWire(diagram, createWire(power.id, power.connections[1].id, b.id, b.connections[0].id))

    expect(diagram.wires.length).toBe(2)

    let r = applyWireUndo(stack, diagram)
    expect(r.diagram.wires.length).toBe(1)
    expect(r.diagram.wires.some((wire) => wire.to.componentId === a.id)).toBe(true)
    expect(r.diagram.wires.some((wire) => wire.to.componentId === b.id)).toBe(false)

    r.stack = pushWireUndoEntry(r.stack, r.diagram)
    r.diagram = addWire(r.diagram, createWire(power.id, power.connections[1].id, c.id, c.connections[0].id))

    r = applyWireUndo(r.stack, r.diagram)
    expect(r.diagram.wires.length).toBe(1)
    expect(r.diagram.wires.some((wire) => wire.to.componentId === a.id)).toBe(true)
    expect(r.diagram.wires.some((wire) => wire.to.componentId === b.id)).toBe(false)

    r = applyWireUndo(r.stack, r.diagram)
    expect(r.diagram.wires.length).toBe(0)
    expect(r.diagram.wires.some((wire) => wire.to.componentId === b.id)).toBe(false)
  })
})
