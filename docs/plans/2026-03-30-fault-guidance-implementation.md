# Fault Guidance Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a structured fault guidance layer that turns detected faults into actionable three-step troubleshooting guidance while summarizing secondary faults in the App UI.

**Architecture:** Keep fault detection unchanged and add a pure guidance builder in `src/engine/faultGuidance.ts`. `src/App.tsx` will consume that structured model to render a primary fault card with three steps and a compact secondary-fault list. Tests cover the pure guidance mapping and the App behavior.

**Tech Stack:** TypeScript, React 19, Vitest, Testing Library, Vite, pnpm

---

## Chunk 1: Guidance Model

### Task 1: Add a failing test for structured primary guidance

**Files:**
- Create: `src/__tests__/fault-guidance.test.ts`
- Create: `src/engine/faultGuidance.ts`

- [ ] **Step 1: Write the failing test**

Add a focused test that passes a `short_circuit` fault and a minimal diagram into a new `buildFaultGuidance()` helper and asserts:

- `primary.title` includes the severity label and component name
- `primary.steps` has exactly `现象定位` / `检查顺序` / `修复动作`
- `fault.suggestion` is reflected in `修复动作`

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm exec vitest run src/__tests__/fault-guidance.test.ts`
Expected: FAIL because `faultGuidance.ts` does not exist yet.

- [ ] **Step 3: Write minimal implementation**

Create `src/engine/faultGuidance.ts` with:

- a `buildFaultGuidance(faults, diagram)` function
- internal helpers to resolve component names and severity labels
- a base three-step template for the primary fault

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm exec vitest run src/__tests__/fault-guidance.test.ts`
Expected: PASS

### Task 2: Extend tests for multiple faults and secondary summaries

**Files:**
- Modify: `src/__tests__/fault-guidance.test.ts`
- Modify: `src/engine/faultGuidance.ts`

- [ ] **Step 1: Write the failing test**

Add a second test with multiple faults and assert:

- the highest-priority fault becomes `primary`
- remaining faults appear in `secondary`
- each secondary item exposes one `nextAction`

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm exec vitest run src/__tests__/fault-guidance.test.ts`
Expected: FAIL because `secondary` behavior is incomplete.

- [ ] **Step 3: Write minimal implementation**

Expand the mapping logic for:

- `overload`
- `open_circuit`
- `neutral_open`
- summary `nextAction` generation

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm exec vitest run src/__tests__/fault-guidance.test.ts`
Expected: PASS

---

## Chunk 2: App Presentation

### Task 3: Add a failing App test for primary troubleshooting steps

**Files:**
- Modify: `src/__tests__/app-storage.test.tsx`
- Modify: `src/App.tsx`

- [ ] **Step 1: Write the failing test**

Add an App behavior test that mocks `detectFaults()` to return one fault and asserts:

- the fault card renders
- the toggle shows `展开排查步骤`
- expanding reveals `现象定位` / `检查顺序` / `修复动作`

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm exec vitest run src/__tests__/app-storage.test.tsx`
Expected: FAIL because the App still renders `Why/建议`.

- [ ] **Step 3: Write minimal implementation**

Update `src/App.tsx` to consume `buildFaultGuidance()` and replace the old `Why/建议` body with the three-step structure.

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm exec vitest run src/__tests__/app-storage.test.tsx`
Expected: PASS

### Task 4: Add a failing App test for secondary faults

**Files:**
- Modify: `src/__tests__/app-storage.test.tsx`
- Modify: `src/App.tsx`

- [ ] **Step 1: Write the failing test**

Add an App behavior test that mocks multiple faults and asserts:

- `其他待处理故障` appears
- the first fault is still the main card
- each secondary fault renders a one-line next action

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm exec vitest run src/__tests__/app-storage.test.tsx`
Expected: FAIL because no secondary summary section exists yet.

- [ ] **Step 3: Write minimal implementation**

Render a compact secondary summary list below the primary card and reset expanded state when the primary fault changes.

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm exec vitest run src/__tests__/app-storage.test.tsx`
Expected: PASS

---

## Chunk 3: Verification

### Task 5: Run full regression and build verification

**Files:**
- Verify: `src/engine/faultGuidance.ts`
- Verify: `src/App.tsx`
- Verify: `src/__tests__/fault-guidance.test.ts`
- Verify: `src/__tests__/app-storage.test.tsx`

- [ ] **Step 1: Run targeted tests**

Run: `pnpm exec vitest run src/__tests__/fault-guidance.test.ts src/__tests__/app-storage.test.tsx`
Expected: PASS

- [ ] **Step 2: Run full tests**

Run: `pnpm test -- --run`
Expected: PASS

- [ ] **Step 3: Run build**

Run: `pnpm build`
Expected: PASS
