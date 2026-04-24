# Sidebar Icons Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redraw sidebar component icons so they visually match the realistic device language already used on the canvas.

**Architecture:** Keep the change scoped to `src/components/Layout/Sidebar.tsx`. Add test-first assertions in `src/__tests__/sidebar.test.tsx`, then replace the current abstract inline SVG icons with small helper renderers that mirror the canvas device shapes while preserving all sidebar structure and drag behavior.

**Tech Stack:** TypeScript, React 19, SVG in JSX, Vitest, pnpm

---

## Chunk 1: Test Protection

### Task 1: Add failing tests for sidebar icon helpers

**Files:**
- Modify: `src/__tests__/sidebar.test.tsx`

- [ ] **Step 1: Write the failing tests**

Add assertions that require:

- `renderPowerIcon(`
- `renderBreakerIcon(`
- `renderApplianceIcon(`

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm exec vitest run src/__tests__/sidebar.test.tsx`
Expected: FAIL because the helper functions do not exist yet.

## Chunk 2: Minimal Implementation

### Task 2: Implement realistic sidebar icon helpers

**Files:**
- Modify: `src/components/Layout/Sidebar.tsx`

- [ ] **Step 1: Add helper renderers for the main icon families**

Implement compact panel/body icons for:

- power and protection devices
- switches, lights, outlets
- appliances

- [ ] **Step 2: Wire the helpers into `basicComponents` and `applianceComponents`**

Keep names, tags, sections, and drag logic unchanged.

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
