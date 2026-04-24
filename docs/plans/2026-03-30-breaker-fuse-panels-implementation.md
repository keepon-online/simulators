# Breaker And Fuse Panels Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redraw `circuit_breaker` and `fuse` as residential protection-device panels while preserving their current semantics and interactions.

**Architecture:** Keep the change scoped to `src/components/Editor/CircuitCanvas.tsx`. Add test-first source assertions in `src/__tests__/circuit-canvas-overlay.test.tsx`, then implement `renderBreakerPanel()` and `renderFusePanel()` helpers that express selected state and trip/blow state through layered geometry instead of flat placeholder blocks.

**Tech Stack:** TypeScript, React 19, SVG in JSX, Vitest, Vite, pnpm

---

## Chunk 1: Test Protection

### Task 1: Add failing source tests for breaker and fuse panel helpers

**Files:**
- Modify: `src/__tests__/circuit-canvas-overlay.test.tsx`

- [ ] **Step 1: Write the failing tests**

Add source assertions that require:

- `renderBreakerPanel(`
- `renderFusePanel(`
- helper-local visual markers such as `breakerPanelGlow` and `fusePanelGlow`

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm exec vitest run src/__tests__/circuit-canvas-overlay.test.tsx`
Expected: FAIL because the helper functions do not exist yet.

## Chunk 2: Minimal Implementation

### Task 2: Implement the breaker panel

**Files:**
- Modify: `src/components/Editor/CircuitCanvas.tsx`

- [ ] **Step 1: Add `renderBreakerPanel()`**

Render:

- modular vertical breaker shell
- internal handle area
- selected-state glow
- clear `tripped` visual difference

- [ ] **Step 2: Switch `case 'circuit_breaker'` to the helper**

Keep all existing state semantics and name text.

### Task 3: Implement the fuse panel

**Files:**
- Modify: `src/components/Editor/CircuitCanvas.tsx`

- [ ] **Step 1: Add `renderFusePanel()`**

Render:

- compact white holder
- central fuse window
- selected-state glow
- blown-state break indicator

- [ ] **Step 2: Switch `case 'fuse'` to the helper**

Keep all existing state semantics and name text.

- [ ] **Step 3: Run targeted tests to verify they pass**

Run: `pnpm exec vitest run src/__tests__/circuit-canvas-overlay.test.tsx`
Expected: PASS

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
