# 总电源模块实物化设计

日期：2026-03-30

## 目标

将 `power` 从纯色块改成更接近家庭配电进线/总电源输入模块的外观，并与已经实物化的开关、插座、保护器件、灯具保持统一视觉语言。

本次不修改元件类型、连接点、电源语义、示例拓扑或交互逻辑，只调整画布中的渲染表现和选中态。

## 当前问题

当前 [src/components/Editor/CircuitCanvas.tsx](/home/top/project/web/simulators/src/components/Editor/CircuitCanvas.tsx) 中的 `power` 仍然是红色矩形加文本：

- 更像占位色块，不像家庭总电源或配电输入模块
- 与已经实物化的其它元件相比风格差异最大
- 缺少壳体、进线识别区和模块感

## 设计原则

### 1. 造型接近总电源输入模块

采用简洁的配电输入模块语言：

- 主体为浅灰白壳体
- 顶部保留红色进线识别区
- 中部有输入窗口或端子区

### 2. 保留电源起点辨识度

虽然外观更像实物，但仍要一眼看出这是供电起点：

- 红色强调区保留
- 中部仍有轻量电气提示

### 3. 教学逻辑不退化

以下内容保持不变：

- 连接点位置
- 元件名称文本
- 拖拽、点击和接线逻辑
- 电源业务语义

## 视觉设计

### `power`

采用“白灰壳体 + 红色进线条 + 输入窗口”的中度拟物方案：

- 外层为模块壳体
- 顶部短红条表示总电源/进线
- 中部为输入窗口或标识区
- 选中时增加浅蓝外发光

## 实现边界

### 允许修改

- [src/components/Editor/CircuitCanvas.tsx](/home/top/project/web/simulators/src/components/Editor/CircuitCanvas.tsx)
- [src/__tests__/circuit-canvas-overlay.test.tsx](/home/top/project/web/simulators/src/__tests__/circuit-canvas-overlay.test.tsx)

### 不修改

- `types`
- `models`
- `componentParams`
- `examples`
- 电气计算与故障逻辑

## 测试策略

### 源码保护测试

在 [src/__tests__/circuit-canvas-overlay.test.tsx](/home/top/project/web/simulators/src/__tests__/circuit-canvas-overlay.test.tsx) 中新增断言，保护：

- `renderPowerPanel(`
- `powerPanelGlow`
- `powerInputWindow`

### 回归验证

- `pnpm exec vitest run src/__tests__/circuit-canvas-overlay.test.tsx`
- `pnpm test -- --run`
- `pnpm build`

## 结论

推荐采用“总电源输入模块”的中度拟物方案：

- 提升电源起点的实物识别度
- 与整个家装器件体系保持统一
- 不影响现有教学与交互逻辑
