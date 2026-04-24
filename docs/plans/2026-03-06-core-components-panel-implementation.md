# Core Components Panel Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 将核心教学元器件重绘为更接近真实家装面板的外观，同时保持现有接线、示例和教学交互不变。

**Architecture:** 本次改动限制在 `src/components/Editor/CircuitCanvas.tsx` 的渲染层。保留现有组件类型、连接点坐标、状态字段和接线逻辑，只重构核心元器件的 SVG 造型，并通过小型渲染辅助函数收敛复杂度。测试以源码断言、构建验证和现有行为回归为主。

**Tech Stack:** TypeScript, React 19, SVG in JSX, Vitest, Vite, Bun

---

### Task 1: 梳理现有核心元器件渲染入口

**Files:**
- Modify: `src/components/Editor/CircuitCanvas.tsx`
- Test: `src/__tests__/circuit-canvas-overlay.test.tsx`

**Step 1: 读取并标记核心渲染分支**

确认以下分支仍在 `renderComponent()` 中：

- `power`
- `switch`
- `circuit_breaker`
- `light`
- `outlet`
- `outlet_5hole`

**Step 2: 写一个最小保护测试**

在 `src/__tests__/circuit-canvas-overlay.test.tsx` 新增断言，确认这些核心类型仍然有独立渲染分支或辅助函数引用。

```ts
it('保留核心元器件的独立实物化渲染入口', () => {
  expect(source).toContain("case 'power'")
  expect(source).toContain("case 'switch'")
  expect(source).toContain("case 'circuit_breaker'")
  expect(source).toContain("case 'light'")
  expect(source).toContain("case 'outlet'")
  expect(source).toContain("case 'outlet_5hole'")
})
```

**Step 3: 运行测试确认可用**

Run: `bun test src/__tests__/circuit-canvas-overlay.test.tsx --run`  
Expected: PASS

**Step 4: 提交**

```bash
git add src/__tests__/circuit-canvas-overlay.test.tsx
git commit -m "test: protect core component render branches"
```

---

### Task 2: 抽取核心元器件辅助渲染函数

**Files:**
- Modify: `src/components/Editor/CircuitCanvas.tsx`
- Test: `src/__tests__/circuit-canvas-overlay.test.tsx`

**Step 1: 写失败测试**

为源码增加断言，要求出现新的辅助函数名：

```ts
it('使用核心元器件辅助渲染函数收敛复杂度', () => {
  expect(source).toContain('renderPowerPanel(')
  expect(source).toContain('renderWallSwitch(')
  expect(source).toContain('renderBreakerPanel(')
  expect(source).toContain('renderCeilingLight(')
  expect(source).toContain('renderTwoHoleOutlet(')
  expect(source).toContain('renderFiveHoleOutletPanel(')
})
```

**Step 2: 运行测试确认失败**

Run: `bun test src/__tests__/circuit-canvas-overlay.test.tsx --run`  
Expected: FAIL, helper names not found

**Step 3: 最小实现**

在 `src/components/Editor/CircuitCanvas.tsx` 中新增辅助函数，参数保持简单，例如：

```tsx
function renderWallSwitch(x: number, y: number, isOn: boolean, isSelected: boolean) {
  // return <g>...</g>
}
```

然后在 `renderComponent()` 对应分支中调用这些函数。

**Step 4: 运行测试确认通过**

Run: `bun test src/__tests__/circuit-canvas-overlay.test.tsx --run`  
Expected: PASS

**Step 5: 提交**

```bash
git add src/components/Editor/CircuitCanvas.tsx src/__tests__/circuit-canvas-overlay.test.tsx
git commit -m "refactor: extract core component panel render helpers"
```

---

### Task 3: 开关改成墙壁面板风格

**Files:**
- Modify: `src/components/Editor/CircuitCanvas.tsx`
- Test: `src/__tests__/circuit-canvas-overlay.test.tsx`

**Step 1: 写失败测试**

新增源码断言，确认开关渲染包含面板外框和按键层次。

```ts
it('开关使用墙壁面板风格渲染', () => {
  expect(source).toContain('renderWallSwitch(')
  expect(source).toContain('rx={6}')
})
```

**Step 2: 实现最小图形**

在 `renderWallSwitch()` 中实现：

- 外层 86 型面板
- 中间大按键
- 开启/关闭通过按键位置和明暗变化表达

不要改 `switch` 的连接点。

**Step 3: 运行测试**

Run: `bun test src/__tests__/circuit-canvas-overlay.test.tsx --run`  
Expected: PASS

**Step 4: 构建验证**

Run: `bun run build`  
Expected: PASS

**Step 5: 提交**

```bash
git add src/components/Editor/CircuitCanvas.tsx src/__tests__/circuit-canvas-overlay.test.tsx
git commit -m "feat: render switch as wall panel"
```

---

### Task 4: 断路器改成家用空开风格

**Files:**
- Modify: `src/components/Editor/CircuitCanvas.tsx`

**Step 1: 写失败测试**

增加对 `renderBreakerPanel()` 的源码断言。

```ts
it('断路器使用模块化空开外观', () => {
  expect(source).toContain('renderBreakerPanel(')
})
```

**Step 2: 最小实现**

在 `renderBreakerPanel()` 中实现：

- 外壳
- 拨杆区域
- `tripped` 状态强调

**Step 3: 运行测试**

Run: `bun test src/__tests__/circuit-canvas-overlay.test.tsx --run`  
Expected: PASS

**Step 4: 提交**

```bash
git add src/components/Editor/CircuitCanvas.tsx src/__tests__/circuit-canvas-overlay.test.tsx
git commit -m "feat: render breaker as residential panel module"
```

---

### Task 5: 普通插座与五孔插座改成真实面板风

**Files:**
- Modify: `src/components/Editor/CircuitCanvas.tsx`

**Step 1: 写失败测试**

加入源码断言：

```ts
it('插座使用真实面板风渲染', () => {
  expect(source).toContain('renderTwoHoleOutlet(')
  expect(source).toContain('renderFiveHoleOutletPanel(')
})
```

**Step 2: 最小实现**

实现：

- `outlet` 为两孔墙插面板
- `outlet_5hole` 为标准五孔布局

保留现有面板范围，不要改连接点坐标。

**Step 3: 运行相关测试**

Run: `bun test src/__tests__/circuit-canvas-overlay.test.tsx src/__tests__/examples.test.ts --run`  
Expected: PASS

**Step 4: 提交**

```bash
git add src/components/Editor/CircuitCanvas.tsx src/__tests__/circuit-canvas-overlay.test.tsx
git commit -m "feat: render outlet panels with realistic socket layout"
```

---

### Task 6: 灯具改成吸顶灯/灯罩风格

**Files:**
- Modify: `src/components/Editor/CircuitCanvas.tsx`

**Step 1: 写失败测试**

加入 `renderCeilingLight(` 的源码断言。

```ts
it('灯具使用吸顶灯风格渲染', () => {
  expect(source).toContain('renderCeilingLight(')
})
```

**Step 2: 最小实现**

实现吸顶灯造型：

- 灯罩主体
- 断电灰白
- 通电柔和发光

仍然依赖既有 `values.current > 0` 判定是否点亮。

**Step 3: 运行测试**

Run: `bun test src/__tests__/circuit-canvas-overlay.test.tsx --run`  
Expected: PASS

**Step 4: 提交**

```bash
git add src/components/Editor/CircuitCanvas.tsx src/__tests__/circuit-canvas-overlay.test.tsx
git commit -m "feat: render light as ceiling lamp"
```

---

### Task 7: 电源改成总电源/配电输入模块

**Files:**
- Modify: `src/components/Editor/CircuitCanvas.tsx`

**Step 1: 写失败测试**

加入 `renderPowerPanel(` 的源码断言。

```ts
it('电源使用配电输入模块风格渲染', () => {
  expect(source).toContain('renderPowerPanel(')
})
```

**Step 2: 最小实现**

实现：

- 壳体
- 电源识别区域
- 适度电气感视觉元素

不要把元件画得过大。

**Step 3: 运行测试**

Run: `bun test src/__tests__/circuit-canvas-overlay.test.tsx --run`  
Expected: PASS

**Step 4: 提交**

```bash
git add src/components/Editor/CircuitCanvas.tsx src/__tests__/circuit-canvas-overlay.test.tsx
git commit -m "feat: render power as distribution input module"
```

---

### Task 8: 保证 L/N/E 标签与接线点可见性不退化

**Files:**
- Modify: `src/components/Editor/CircuitCanvas.tsx`
- Test: `src/__tests__/circuit-canvas-overlay.test.tsx`

**Step 1: 写保护测试**

确认以下特征仍存在：

```ts
it('保留 L/N/E 标签高可见性和接线点', () => {
  expect(source).toContain("shape: '◆'")
  expect(source).toContain("shape: '●'")
  expect(source).toContain("shape: '■'")
  expect(source).toContain('paintOrder=\"stroke\"')
  expect(source).toContain('onMouseDown={(e) => handlePortMouseDown')
})
```

**Step 2: 人工调整**

如面板重绘挡住标签或端子：

- 让标签层始终高于面板
- 保持端子足够外露
- 不让阴影或填充色影响辨识

**Step 3: 运行测试**

Run: `bun test src/__tests__/circuit-canvas-overlay.test.tsx --run`  
Expected: PASS

**Step 4: 提交**

```bash
git add src/components/Editor/CircuitCanvas.tsx src/__tests__/circuit-canvas-overlay.test.tsx
git commit -m "fix: preserve terminal visibility over realistic component panels"
```

---

### Task 9: 校验示例画布不需要重排

**Files:**
- Modify: `src/components/Editor/CircuitCanvas.tsx` (only if spacing tweaks needed)
- Test: `src/__tests__/examples.test.ts`

**Step 1: 运行示例测试**

Run: `bun test src/__tests__/examples.test.ts --run`  
Expected: PASS

**Step 2: 本地人工检查**

Run: `bun run dev`  
检查 `ex1` 到 `ex10`：

- 元件名称是否被遮挡
- 接线点是否被遮挡
- L/N/E 标签是否被遮挡
- 实物化图形是否挤占导线

**Step 3: 仅做最小视觉偏移**

如果某个元件内部图形挡住端子，只调 SVG 内部元素，不改组件 `position` 和 `connections`。

**Step 4: 提交**

```bash
git add src/components/Editor/CircuitCanvas.tsx
git commit -m "fix: keep example layouts readable after panel-style rendering"
```

---

### Task 10: 全量验证与收尾

**Files:**
- Verify only

**Step 1: 运行单元测试**

Run: `bun test --run`  
Expected: no new failures introduced

**Step 2: 运行构建**

Run: `bun run build`  
Expected: PASS

**Step 3: 人工验收**

在浏览器中检查：

- `switch` 是否像墙壁开关
- `circuit_breaker` 是否像家用空开
- `outlet` / `outlet_5hole` 是否更像真实插座
- `light` 是否更像家装灯具
- `power` 是否更像电源输入模块
- 交互、接线、选中状态是否都还正常

**Step 4: 最终提交**

```bash
git add -A
git commit -m "feat: render core teaching components as realistic household panels"
```
