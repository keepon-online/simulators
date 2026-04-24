# Five-Hole Outlet Realism Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redraw the `outlet_5hole` component as a realistic bright-white residential wall outlet panel while preserving terminal visibility, selection clarity, and current wiring behavior.

**Architecture:** Keep the change scoped to `src/components/Editor/CircuitCanvas.tsx`. Add test-first source assertions in `src/__tests__/circuit-canvas-overlay.test.tsx`, then implement a more realistic five-hole outlet render branch with a layered panel, realistic hole geometry, and selection-friendly visual treatment.

**Tech Stack:** TypeScript, React 19, SVG in JSX, Vitest, Vite, pnpm

---

## Chunk 1: Test Protection

### Task 1: Add a failing source test for realistic five-hole outlet rendering

**Files:**
- Modify: `src/__tests__/circuit-canvas-overlay.test.tsx`
- Modify: `src/components/Editor/CircuitCanvas.tsx`

- [ ] **Step 1: Write the failing test**

Add a focused test that asserts the `outlet_5hole` render branch contains:

- a dedicated layered panel structure
- realistic five-hole geometry markers
- stronger selection-state treatment

Use source assertions that will only pass once the new render structure exists.

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm exec vitest run src/__tests__/circuit-canvas-overlay.test.tsx`
Expected: FAIL because the new five-hole outlet structure is not present yet.

---

## Chunk 2: Minimal Implementation

### Task 2: Implement the five-hole outlet panel

**Files:**
- Modify: `src/components/Editor/CircuitCanvas.tsx`

- [ ] **Step 1: Write minimal implementation**

Update the `outlet_5hole` branch to render:

- outer bright-white rounded panel
- inner recessed core plate
- realistic upper three-hole geometry
- realistic lower two-hole slots
- refined selected-state highlight that suits a physical panel

Do not move the connection-point coordinates or change wiring logic.

- [ ] **Step 2: Run targeted test to verify it passes**

Run: `pnpm exec vitest run src/__tests__/circuit-canvas-overlay.test.tsx`
Expected: PASS

### Task 3: Keep labels and names readable against the new panel

**Files:**
- Modify: `src/components/Editor/CircuitCanvas.tsx`

- [ ] **Step 1: Verify terminal-label readability against the new outlet panel**

Adjust only the necessary local rendering details so that L/N/E labels and the component name still read clearly with the brighter outlet surface.

- [ ] **Step 2: Run targeted test again**

Run: `pnpm exec vitest run src/__tests__/circuit-canvas-overlay.test.tsx`
Expected: PASS

---

## Chunk 3: Verification

### Task 4: Run regression and build verification

**Files:**
- Verify: `src/components/Editor/CircuitCanvas.tsx`
- Verify: `src/__tests__/circuit-canvas-overlay.test.tsx`

- [ ] **Step 1: Run the full test suite**

Run: `pnpm test -- --run`
Expected: PASS

- [ ] **Step 2: Run the production build**

Run: `pnpm build`
Expected: PASS
