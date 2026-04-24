# 侧边栏电阻入口设计

日期：2026-03-31

## 目标

将 `resistor` 暴露到侧边栏元件库中，使这个已具备类型、参数、计算和画布渲染能力的教学元件可以被用户直接拖拽使用。

本次不修改 `resistor` 的业务逻辑和画布表现，只补侧边栏入口、图标和测试保护。

## 当前问题

当前项目里：

- `resistor` 已存在于 [src/types/index.ts](/home/top/project/web/simulators/src/types/index.ts)
- `resistor` 已参与计算、故障检测与测试
- `resistor` 已拥有独立画布外观

但在 [src/components/Layout/Sidebar.tsx](/home/top/project/web/simulators/src/components/Layout/Sidebar.tsx) 中没有任何拖拽入口，导致这个元件在 UI 里实际上不可用。

## 设计原则

### 1. 暴露但不混淆

`resistor` 属于教学负载，不应伪装成配电保护器件或家电。

### 2. 位置语义清楚

推荐新增一个简洁分组：

- `教学负载`

把 `resistor` 单独放进去，避免污染已有家装器件分组。

### 3. 风格与现有侧边栏一致

- 使用与画布电阻负载模块一致的小图标
- 保持现有卡片尺寸、拖拽交互和文案风格

## 实现边界

### 允许修改

- [src/components/Layout/Sidebar.tsx](/home/top/project/web/simulators/src/components/Layout/Sidebar.tsx)
- [src/__tests__/sidebar.test.tsx](/home/top/project/web/simulators/src/__tests__/sidebar.test.tsx)

### 不修改

- `types`
- `models`
- `calculator`
- `faultDetector`
- 画布渲染

## 测试策略

在 [src/__tests__/sidebar.test.tsx](/home/top/project/web/simulators/src/__tests__/sidebar.test.tsx) 中保护：

- 出现 `教学负载`
- 出现 `电阻`
- 出现 `renderResistorIcon(`

并继续跑全量测试与构建验证。

## 结论

推荐以“教学负载”独立分组暴露 `电阻`：

- 语义清晰
- 改动小
- 直接补齐 UI 可用性缺口
