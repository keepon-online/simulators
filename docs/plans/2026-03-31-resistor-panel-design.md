# 电阻负载模块实物化设计

日期：2026-03-31

## 目标

将 `resistor` 从画布默认抽象矩形改成独立的负载模块外观，避免它成为当前唯一仍然回退到默认渲染的元件。

本次不修改电阻的类型、连接点、参数语义、计算逻辑或侧边栏结构，只调整画布中的渲染表现与选中态。

## 当前问题

当前 [src/components/Editor/CircuitCanvas.tsx](/home/top/project/web/simulators/src/components/Editor/CircuitCanvas.tsx) 中 `resistor` 没有独立分支：

- 直接落入默认矩形渲染
- 与已经实物化的电源、开关、插座、保护器件、灯具和家电不一致
- 在测试或教学场景里看到 `R1 / R2 / 短路电阻` 时辨识度较弱

## 设计原则

### 1. 像独立负载模块，不像电路符号

采用简洁的米白色负载模块语言：

- 外层壳体
- 中央浅色芯体
- 细条纹或阻值带表现

### 2. 保留教学可读性

- 名称文本保留在下方
- 不使用过细纹理
- 选中态继续用浅蓝外发光

### 3. 逻辑零改动

以下内容保持不变：

- 连接点位置
- 拖拽、点击和接线逻辑
- 电阻参数和电路计算

## 实现边界

### 允许修改

- [src/components/Editor/CircuitCanvas.tsx](/home/top/project/web/simulators/src/components/Editor/CircuitCanvas.tsx)
- [src/__tests__/circuit-canvas-overlay.test.tsx](/home/top/project/web/simulators/src/__tests__/circuit-canvas-overlay.test.tsx)

### 不修改

- `types`
- `models`
- `componentParams`
- `examples`
- 侧边栏

## 测试策略

### 源码保护测试

在 [src/__tests__/circuit-canvas-overlay.test.tsx](/home/top/project/web/simulators/src/__tests__/circuit-canvas-overlay.test.tsx) 中新增断言，保护：

- `renderResistorPanel(`
- `resistorPanelGlow`
- `resistorCore`

### 回归验证

- `pnpm exec vitest run src/__tests__/circuit-canvas-overlay.test.tsx`
- `pnpm test -- --run`
- `pnpm build`

## 结论

推荐采用“米白负载模块 + 简化阻值带”的中度拟物方案：

- 补齐最后一个默认抽象元件
- 维持整套画布风格一致
- 不引入业务风险
