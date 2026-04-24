# Sidebar Resistor Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Expose `resistor` in the sidebar so users can drag the teaching load component into the canvas.

**Architecture:** Keep the change scoped to `src/components/Layout/Sidebar.tsx` and `src/__tests__/sidebar.test.tsx`. Add test-first assertions for the new group/item/helper, then implement a compact resistor icon and a dedicated `教学负载` section without changing existing drag mechanics.

**Tech Stack:** TypeScript, React 19, SVG in JSX, Vitest, pnpm

---

## Chunk 1: Test Protection

### Task 1: Add failing tests for the resistor sidebar entry

**Files:**
- Modify: `src/__tests__/sidebar.test.tsx`

- [ ] **Step 1: Write the failing tests**

Add assertions that require:

- `教学负载`
- `电阻`
- `renderResistorIcon(`

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm exec vitest run src/__tests__/sidebar.test.tsx`
Expected: FAIL because the resistor entry does not exist yet.

## Chunk 2: Minimal Implementation

### Task 2: Implement the resistor sidebar entry

**Files:**
- Modify: `src/components/Layout/Sidebar.tsx`

- [ ] **Step 1: Add `renderResistorIcon()`**

Render a compact resistor-load icon aligned with the existing sidebar realism.

- [ ] **Step 2: Add a `教学负载` section containing the resistor**

Keep existing sections and drag behavior unchanged.

- [ ] **Step 3: Run targeted tests to verify they pass**

Run: `pnpm exec vitest run src/__tests__/sidebar.test.tsx`
Expected: PASS

## Chunk 3: Verification

### Task 3: Run regression and build verification

**Files:**
- Verify: `src/components/Layout/Sidebar.tsx`
- Verify: `src/__tests__/sidebar.test.tsx`

- [ ] **Step 1: Run full tests**

Run: `pnpm test -- --run`
Expected: PASS

- [ ] **Step 2: Run build**

Run: `pnpm build`
Expected: PASS
