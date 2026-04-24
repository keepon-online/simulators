# Resistor Panel Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redraw `resistor` as a dedicated load module while preserving its current semantics and interactions.

**Architecture:** Keep the change scoped to `src/components/Editor/CircuitCanvas.tsx`. Add test-first source assertions in `src/__tests__/circuit-canvas-overlay.test.tsx`, then implement `renderResistorPanel()` and route the resistor type away from the default fallback branch.

**Tech Stack:** TypeScript, React 19, SVG in JSX, Vitest, Vite, pnpm

---

## Chunk 1: Test Protection

### Task 1: Add failing source tests for the resistor helper

**Files:**
- Modify: `src/__tests__/circuit-canvas-overlay.test.tsx`

- [ ] **Step 1: Write the failing tests**

Add source assertions that require:

- `renderResistorPanel(`
- `resistorPanelGlow`
- `resistorCore`

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm exec vitest run src/__tests__/circuit-canvas-overlay.test.tsx`
Expected: FAIL because the helper function does not exist yet.

## Chunk 2: Minimal Implementation

### Task 2: Implement the resistor panel

**Files:**
- Modify: `src/components/Editor/CircuitCanvas.tsx`

- [ ] **Step 1: Add `renderResistorPanel()`**

Render:

- outer load shell
- inner resistor core
- subtle resistor-band detail
- selected-state glow

- [ ] **Step 2: Add a dedicated `case 'resistor'` render branch**

Keep all existing semantics and name text.

- [ ] **Step 3: Run targeted tests to verify they pass**

Run: `pnpm exec vitest run src/__tests__/circuit-canvas-overlay.test.tsx`
Expected: PASS

## Chunk 3: Verification

### Task 3: Run regression and build verification

**Files:**
- Verify: `src/components/Editor/CircuitCanvas.tsx`
- Verify: `src/__tests__/circuit-canvas-overlay.test.tsx`

- [ ] **Step 1: Run full tests**

Run: `pnpm test -- --run`
Expected: PASS

- [ ] **Step 2: Run build**

Run: `pnpm build`
Expected: PASS
