# Outlet_3pin Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a dedicated `outlet_3pin` component with true `L / N / E` semantics, sidebar availability, consistent fault behavior, and a residential three-pin outlet panel rendering.

**Architecture:** Keep the feature additive. Extend the component type system, default model connections, params/calculation/fault recognition, sidebar inventory, and CircuitCanvas rendering. Preserve the existing `outlet` and `outlet_5hole` behavior unchanged while introducing a distinct `outlet_3pin` visual branch aligned with the five-hole outlet style.

**Tech Stack:** TypeScript, React 19, SVG in JSX, Vitest, Vite, pnpm

---

## Chunk 1: Type and Model Coverage

### Task 1: Add failing tests for `outlet_3pin` default connections and sidebar presence

**Files:**
- Modify: `src/__tests__/models.test.ts`
- Modify: `src/__tests__/sidebar.test.tsx`
- Modify: `src/types/index.ts`
- Modify: `src/engine/models.ts`
- Modify: `src/components/Layout/Sidebar.tsx`

- [ ] **Step 1: Write the failing tests**

Add:

- a `models.test.ts` test asserting `createDefaultConnections('outlet_3pin')` yields `L`, `N`, `E`
- a `sidebar.test.tsx` assertion that static markup includes `三孔插座`

- [ ] **Step 2: Run tests to verify they fail**

Run: `pnpm exec vitest run src/__tests__/models.test.ts src/__tests__/sidebar.test.tsx`
Expected: FAIL because `outlet_3pin` is not a recognized type or sidebar item yet.

---

## Chunk 2: Render Branch Protection

### Task 2: Add a failing source test for `outlet_3pin` rendering

**Files:**
- Modify: `src/__tests__/circuit-canvas-overlay.test.tsx`
- Modify: `src/components/Editor/CircuitCanvas.tsx`

- [ ] **Step 1: Write the failing test**

Add a source assertion that requires:

- `case 'outlet_3pin'`
- `renderThreePinOutletPanel(`

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm exec vitest run src/__tests__/circuit-canvas-overlay.test.tsx`
Expected: FAIL because the render branch does not exist yet.

---

## Chunk 3: Minimal Implementation

### Task 3: Implement additive `outlet_3pin` support

**Files:**
- Modify: `src/types/index.ts`
- Modify: `src/engine/models.ts`
- Modify: `src/engine/componentParams.ts`
- Modify: `src/engine/calculator.ts`
- Modify: `src/engine/faultDetector.ts`
- Modify: `src/components/Layout/Sidebar.tsx`
- Modify: `src/components/Editor/CircuitCanvas.tsx`

- [ ] **Step 1: Add the type and model support**

Extend type unions and default connections so `outlet_3pin` is a valid basic component with `L / N / E`.

- [ ] **Step 2: Add params and fault/calculation recognition**

Treat `outlet_3pin` like other outlet loads for:

- default voltage params
- `Infinity` resistance
- open-circuit and neutral-open detection

- [ ] **Step 3: Add sidebar inventory entry**

Expose `三孔插座` in the outlet section without removing existing outlet items.

- [ ] **Step 4: Add `CircuitCanvas` render branch**

Implement a `renderThreePinOutletPanel()` helper aligned with the new five-hole panel language.

- [ ] **Step 5: Run targeted tests to verify they pass**

Run: `pnpm exec vitest run src/__tests__/models.test.ts src/__tests__/sidebar.test.tsx src/__tests__/circuit-canvas-overlay.test.tsx`
Expected: PASS

---

## Chunk 4: Verification

### Task 4: Run regression and build verification

**Files:**
- Verify: `src/types/index.ts`
- Verify: `src/engine/models.ts`
- Verify: `src/engine/componentParams.ts`
- Verify: `src/engine/calculator.ts`
- Verify: `src/engine/faultDetector.ts`
- Verify: `src/components/Layout/Sidebar.tsx`
- Verify: `src/components/Editor/CircuitCanvas.tsx`

- [ ] **Step 1: Run full tests**

Run: `pnpm test -- --run`
Expected: PASS

- [ ] **Step 2: Run build**

Run: `pnpm build`
Expected: PASS
