# 家电机身实物化设计

日期：2026-03-30

## 目标

将画布中的常见家电 `refrigerator`、`air_conditioner`、`tv`、`washer`、`water_heater` 从“彩色底板 + 图标”改成更接近真实家电机身的外观，并与已经实物化的电源、开关、插座、保护器件、灯具保持统一风格。

本次不修改元件类型、连接点、功率语义、示例拓扑或交互逻辑，只调整画布中的渲染表现和选中态。

## 当前问题

当前 [src/components/Editor/CircuitCanvas.tsx](/home/top/project/web/simulators/src/components/Editor/CircuitCanvas.tsx) 中的家电使用统一彩色矩形底板：

- 冰箱、洗衣机、热水器不够像真实白色家电
- 电视没有明显的深色屏幕和边框
- 空调缺少壁挂机外形，只像一个图标贴在色块上
- 与已经完成面板化的器件相比，风格断层明显

## 设计原则

### 1. 机身优先，不做品牌

只做一眼能联想到真实家电的机身轮廓：

- 冰箱、洗衣机、热水器偏白色机身
- 电视为深色屏幕 + 浅边框
- 空调为白色壁挂机

不加入品牌、Logo 或过细拟物纹理。

### 2. 统一选中态

家电也统一使用浅蓝外发光，和当前面板体系一致。

### 3. 教学逻辑不退化

以下内容保持不变：

- 连接点位置
- 元件名称文本
- 拖拽、点击和接线逻辑
- 功率和电流相关业务逻辑

## 视觉设计

### 冰箱 `refrigerator`

- 白色立式机身
- 上下双门分割
- 细把手

### 空调 `air_conditioner`

- 白色壁挂机
- 前面板出风口
- 下方淡蓝气流线

### 电视 `tv`

- 深色屏幕
- 浅色窄边框
- 简单底座

### 洗衣机 `washer`

- 白色方形机身
- 正面圆门
- 顶部控制点

### 热水器 `water_heater`

- 白色立式圆角机身
- 中央简化加热标记

## 实现边界

### 允许修改

- [src/components/Editor/CircuitCanvas.tsx](/home/top/project/web/simulators/src/components/Editor/CircuitCanvas.tsx)
- [src/__tests__/circuit-canvas-overlay.test.tsx](/home/top/project/web/simulators/src/__tests__/circuit-canvas-overlay.test.tsx)

### 不修改

- `types`
- `models`
- `componentParams`
- `examples`
- 侧边栏图标
- 电气计算与故障逻辑

## 测试策略

### 源码保护测试

在 [src/__tests__/circuit-canvas-overlay.test.tsx](/home/top/project/web/simulators/src/__tests__/circuit-canvas-overlay.test.tsx) 中新增断言，保护：

- `renderAppliancePanel(`
- `appliancePanelGlow`
- `applianceBodyShell`

### 回归验证

- `pnpm exec vitest run src/__tests__/circuit-canvas-overlay.test.tsx`
- `pnpm test -- --run`
- `pnpm build`

## 结论

推荐采用“白色机身家电 + 深色电视屏幕”的中度拟物方案：

- 家电会更像真实家庭设备
- 整体画布风格更统一
- 不影响现有教学与交互逻辑
