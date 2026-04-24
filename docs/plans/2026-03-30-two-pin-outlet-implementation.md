# Two-Pin Outlet Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make `outlet` consistently appear as “二孔插座” in UI, reorder the outlet family to two-pin / three-pin / five-hole, and redraw the two-pin outlet as a simpler residential wall panel.

**Architecture:** Keep the underlying `outlet` type unchanged. Update user-facing labels in params, parser, sidebar, and examples, then add a dedicated `renderTwoPinOutletPanel()` helper in `CircuitCanvas` so the two-pin outlet visually belongs to the same family as the three-pin and five-hole outlets with a simpler treatment.

**Tech Stack:** TypeScript, React 19, SVG in JSX, Vitest, Vite, pnpm

---

## Chunk 1: Test Protection

### Task 1: Add failing tests for naming and ordering

**Files:**
- Modify: `src/__tests__/sidebar.test.tsx`
- Modify: `src/__tests__/examples.test.ts`
- Modify: `src/__tests__/circuit-canvas-overlay.test.tsx`

- [ ] **Step 1: Write the failing tests**

Add assertions that require:

- `二孔插座`, `三孔插座`, `五孔插座` all appear in sidebar markup
- the sidebar order is two-pin before three-pin before five-hole
- example data uses `二孔插座1/2/3`
- `CircuitCanvas` contains `renderTwoPinOutletPanel(`

- [ ] **Step 2: Run tests to verify they fail**

Run: `pnpm exec vitest run src/__tests__/sidebar.test.tsx src/__tests__/examples.test.ts src/__tests__/circuit-canvas-overlay.test.tsx`
Expected: FAIL because the current UI still uses “插座” and no dedicated two-pin helper.

---

## Chunk 2: Minimal Implementation

### Task 2: Implement two-pin outlet naming and sidebar ordering

**Files:**
- Modify: `src/engine/componentParams.ts`
- Modify: `src/engine/parser.ts`
- Modify: `src/components/Layout/Sidebar.tsx`
- Modify: `src/data/examples.ts`

- [ ] **Step 1: Update user-facing labels**

Rename `outlet` displays to `二孔插座`.

- [ ] **Step 2: Reorder the outlet family in sidebar**

Make the visual order:

- `二孔插座`
- `三孔插座`
- `五孔插座`

- [ ] **Step 3: Update example outlet names**

Rename `插座1/2/3` in example diagrams to `二孔插座1/2/3`.

### Task 3: Implement the simpler two-pin outlet panel

**Files:**
- Modify: `src/components/Editor/CircuitCanvas.tsx`

- [ ] **Step 1: Add `renderTwoPinOutletPanel()`**

Render a bright-white but simpler two-pin panel with:

- outer face plate
- light inner plate
- two restrained hole shapes
- soft selected-state highlight

- [ ] **Step 2: Switch the `outlet` branch to the helper**

Update `case 'outlet'` to use the new helper.

- [ ] **Step 3: Run targeted tests to verify they pass**

Run: `pnpm exec vitest run src/__tests__/sidebar.test.tsx src/__tests__/examples.test.ts src/__tests__/circuit-canvas-overlay.test.tsx`
Expected: PASS

---

## Chunk 3: Verification

### Task 4: Run regression and build verification

**Files:**
- Verify: `src/engine/componentParams.ts`
- Verify: `src/engine/parser.ts`
- Verify: `src/components/Layout/Sidebar.tsx`
- Verify: `src/data/examples.ts`
- Verify: `src/components/Editor/CircuitCanvas.tsx`

- [ ] **Step 1: Run full tests**

Run: `pnpm test -- --run`
Expected: PASS

- [ ] **Step 2: Run build**

Run: `pnpm build`
Expected: PASS
