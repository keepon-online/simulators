# 吸顶灯实物化设计

日期：2026-03-30

## 目标

将 `light` 从抽象几何灯泡符号改成更接近家用吸顶灯的外观，并与已经实物化的开关、插座、保护器件保持统一视觉语言。

本次不修改元件类型、连接点、电流判定、示例拓扑或交互逻辑，只调整画布中的渲染表现、选中态和通电态表达。

## 当前问题

当前 [src/components/Editor/CircuitCanvas.tsx](/home/top/project/web/simulators/src/components/Editor/CircuitCanvas.tsx) 中的 `light` 仍然是折线加梯形块面：

- 更像教学电路图标，不像常见家用灯具
- 通电与断电主要靠填充色切换，缺少灯罩和柔和发光感
- 与已经面板化的插座、开关、断路器相比，实物感明显不足

## 设计原则

### 1. 造型接近家用吸顶灯

采用简洁白色吸顶灯语言：

- 外层圆形灯罩
- 中心微凸灯芯区
- 灯座与灯罩层次清楚

### 2. 状态表达以发光为主

`isLit=true` 时通过柔和暖黄光晕和中心亮度提升表达通电；
`isLit=false` 时保持灰白冷态，不再使用纯符号化色块。

### 3. 教学能力不退化

以下内容保持不变：

- 连接点位置
- 元件名称文本
- 通电判定逻辑
- 点击、拖拽和接线逻辑

## 视觉设计

### `light`

采用“白色吸顶灯 + 暖色发光环”的中度拟物方案：

- 外圈为主灯罩
- 内圈为柔和灯芯区
- 通电时增加一层半透明光晕
- 选中时增加浅蓝外发光，与其他实物化元件一致

## 实现边界

### 允许修改

- [src/components/Editor/CircuitCanvas.tsx](/home/top/project/web/simulators/src/components/Editor/CircuitCanvas.tsx)
- [src/__tests__/circuit-canvas-overlay.test.tsx](/home/top/project/web/simulators/src/__tests__/circuit-canvas-overlay.test.tsx)

### 不修改

- `types`
- `models`
- `componentParams`
- `examples`
- 电流计算与故障逻辑

## 测试策略

### 源码保护测试

在 [src/__tests__/circuit-canvas-overlay.test.tsx](/home/top/project/web/simulators/src/__tests__/circuit-canvas-overlay.test.tsx) 中新增断言，保护：

- `renderCeilingLightPanel(`
- `lightPanelGlow`
- `lightHalo`

### 回归验证

- `pnpm exec vitest run src/__tests__/circuit-canvas-overlay.test.tsx`
- `pnpm test -- --run`
- `pnpm build`

## 结论

推荐采用“吸顶灯 + 柔和暖黄发光环”的中度拟物方案：

- 明显提升家庭照明器件的实物识别度
- 与现有家装面板风格保持统一
- 不影响现有教学与交互逻辑
