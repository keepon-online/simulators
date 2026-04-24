# Switch Panels Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redraw `switch` and `dual_switch` as residential wall-switch panels while preserving their existing semantics and interactions.

**Architecture:** Keep the change scoped to `src/components/Editor/CircuitCanvas.tsx`. Add test-first source assertions in `src/__tests__/circuit-canvas-overlay.test.tsx`, then implement `renderWallSwitchPanel()` and `renderDualSwitchPanel()` helpers that express state through panel geometry, highlight, and rocker depth rather than abstract line symbols.

**Tech Stack:** TypeScript, React 19, SVG in JSX, Vitest, Vite, pnpm

---

## Chunk 1: Test Protection

### Task 1: Add failing source tests for switch panel helpers

**Files:**
- Modify: `src/__tests__/circuit-canvas-overlay.test.tsx`
- Modify: `src/components/Editor/CircuitCanvas.tsx`

- [ ] **Step 1: Write the failing tests**

Add source assertions that require:

- `renderWallSwitchPanel(`
- `renderDualSwitchPanel(`
- helper-local state markers for rocker highlight or selection glow

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm exec vitest run src/__tests__/circuit-canvas-overlay.test.tsx`
Expected: FAIL because the helper functions do not exist yet.

---

## Chunk 2: Minimal Implementation

### Task 2: Implement the single-switch wall panel

**Files:**
- Modify: `src/components/Editor/CircuitCanvas.tsx`

- [ ] **Step 1: Add `renderWallSwitchPanel()`**

Render:

- outer white 86-style panel
- a single rocker
- on/off depth and highlight difference
- soft selected-state glow

- [ ] **Step 2: Switch `case 'switch'` to the helper**

Use the helper in the render branch without changing switch logic.

### Task 3: Implement the dual-switch wall panel

**Files:**
- Modify: `src/components/Editor/CircuitCanvas.tsx`

- [ ] **Step 1: Add `renderDualSwitchPanel()`**

Render:

- one outer panel
- two side-by-side rockers
- each rocker reflecting `isOn` or `isOn2`

- [ ] **Step 2: Switch `case 'dual_switch'` to the helper**

Keep all click behavior and semantics intact.

- [ ] **Step 3: Run targeted tests to verify they pass**

Run: `pnpm exec vitest run src/__tests__/circuit-canvas-overlay.test.tsx`
Expected: PASS

---

## Chunk 3: Verification

### Task 4: Run regression and build verification

**Files:**
- Verify: `src/components/Editor/CircuitCanvas.tsx`
- Verify: `src/__tests__/circuit-canvas-overlay.test.tsx`

- [ ] **Step 1: Run full tests**

Run: `pnpm test -- --run`
Expected: PASS

- [ ] **Step 2: Run build**

Run: `pnpm build`
Expected: PASS
