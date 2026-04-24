# 断路器与保险丝实物化设计

日期：2026-03-30

## 目标

将 `circuit_breaker` 和 `fuse` 统一到更接近家庭配电保护器件的视觉语言中，让它们与已经实物化的插座、开关保持一致，同时保留原有教学语义、状态和接线交互。

本次不修改元件类型、连接点、跳闸/熔断判定、示例拓扑或侧边栏分组，只调整画布中的渲染表现、选中态和状态表达。

## 当前问题

当前 [src/components/Editor/CircuitCanvas.tsx](/home/top/project/web/simulators/src/components/Editor/CircuitCanvas.tsx) 中：

- `circuit_breaker` 还是扁平色块加小白框，更像占位图标，不像家用空开
- `fuse` 只是细长矩形和一条横线，不像常见保险底座或熔丝座
- 选中态沿用通用描边，缺少与插座、开关相同的“面板化”视觉层次

这会让配电保护器件和其余家装元件之间出现风格断层。

## 设计原则

### 1. 断路器更像配电箱里的小型空开

`circuit_breaker` 使用竖向模块化壳体语言：

- 浅灰白壳体
- 中部拨杆/手柄区
- 上下分区和边框层次
- `tripped=true` 时用红橙色强调跳闸状态

### 2. 保险丝更像独立保护座

`fuse` 使用紧凑型白色底座和中央熔丝窗口：

- 短而厚的保护器件比例
- 中央玻璃管/熔芯表现
- `blown=true` 时用红色断裂感提示熔断

### 3. 保持教学信息优先

以下内容保持不变：

- 连接点位置和标签
- 元件名称文本
- 点击、拖拽、接线逻辑
- 跳闸/熔断业务判定

## 视觉设计

### `circuit_breaker`

采用“家用 1P 小型断路器”的中度拟物方案：

- 外壳为竖向圆角矩形
- 顶部和底部有浅灰分层
- 中部为可视拨杆
- 正常时拨杆偏蓝灰，跳闸时拨杆或状态窗偏红橙

### `fuse`

采用“白色熔丝保护座 + 透明熔丝窗”的简洁方案：

- 外层白色底座
- 中部横向熔丝窗
- 两端金属端帽
- 熔断时中央细线断开并转红

## 实现边界

### 允许修改

- [src/components/Editor/CircuitCanvas.tsx](/home/top/project/web/simulators/src/components/Editor/CircuitCanvas.tsx)
- [src/__tests__/circuit-canvas-overlay.test.tsx](/home/top/project/web/simulators/src/__tests__/circuit-canvas-overlay.test.tsx)

### 不修改

- `types`
- `models`
- `componentParams`
- `examples`
- 侧边栏分组
- 电气计算、故障检测与状态机

## 测试策略

### 源码保护测试

在 [src/__tests__/circuit-canvas-overlay.test.tsx](/home/top/project/web/simulators/src/__tests__/circuit-canvas-overlay.test.tsx) 中新增断言，保护：

- `renderBreakerPanel(`
- `renderFusePanel(`
- 与选中态或状态表达相关的局部标记，例如 `breakerPanelGlow`、`fusePanelGlow`

### 回归验证

- `pnpm exec vitest run src/__tests__/circuit-canvas-overlay.test.tsx`
- `pnpm test -- --run`
- `pnpm build`

## 结论

推荐采用“竖向空开 + 紧凑熔丝座”的中度拟物方案：

- 明显提升配电保护器件的实物识别度
- 与现有开关、插座形成统一家装视觉体系
- 不影响现有教学逻辑与交互
