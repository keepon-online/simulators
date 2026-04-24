# 三孔插座元件设计

日期：2026-03-30

## 目标

新增一个独立的三孔插座元件 `outlet_3pin`，用于表示带接地的三孔专用插座，并保持与当前五孔插座一致的家装面板视觉语言。

本次目标不是把现有 `outlet` 强行改造成三孔插座，而是在不破坏既有示例和语义的前提下，补齐一个明确的新元件。

## 当前问题

当前项目中的插座类元件只有：

- `outlet`：两端子语义，偏普通插座
- `outlet_5hole`：带 `L / N / E` 的五孔插座

如果直接把 `outlet` 改成三孔插座，会带来两个问题：

- 破坏既有测试和用户对 `outlet` 的认知
- 把“普通插座”和“三孔专用插座”混成一个语义

因此更合理的做法是新增一个独立的三孔插座元件。

## 设计原则

### 1. 新增元件，不篡改旧语义

本次新增：

- `outlet_3pin`

本次保留：

- `outlet`
- `outlet_5hole`

这样可以让三种插座在教学上有清晰分工，而不是让同一个类型承担多种现实语义。

### 2. 连接点语义明确

`outlet_3pin` 的连接点固定为：

- 上：`E`
- 下左：`L`
- 下右：`N`

在连接数据结构上仍使用现有的三端子编码体系，不引入新的特殊规则。

### 3. 视觉语言和五孔插座统一

三孔插座要与当前已完成的五孔插座风格一致：

- 亮白圆角家装面板
- 轻微内凹芯板
- 温和选中高亮
- 明确的端子视觉对应

但孔位布局要让用户一眼看出它是“三孔专用插座”，不是五孔面板。

## 类型与数据模型

### 类型层

在 [src/types/index.ts](/home/top/project/web/simulators/src/types/index.ts) 中新增：

- `ComponentType` 包含 `outlet_3pin`
- `BasicComponentType` 包含 `outlet_3pin`

### 默认连接点

在 [src/engine/models.ts](/home/top/project/web/simulators/src/engine/models.ts) 中为 `outlet_3pin` 增加默认连接点：

- `L`
- `N`
- `E`

顺序与 `outlet_5hole` 保持一致，便于复用当前的 L/N/E 标识体系。

### 参数与计算

在 [src/engine/componentParams.ts](/home/top/project/web/simulators/src/engine/componentParams.ts) 和 [src/engine/calculator.ts](/home/top/project/web/simulators/src/engine/calculator.ts) 中，让 `outlet_3pin` 与现有插座类元件保持一致：

- 标准电压 220V
- 默认等效阻抗为 `Infinity`

### 故障检测

在 [src/engine/faultDetector.ts](/home/top/project/web/simulators/src/engine/faultDetector.ts) 中，把 `outlet_3pin` 加入与插座相关的负载集合，使它能参与：

- 开路检测
- 零线断路检测

## UI 与交互

### 侧边栏

在 [src/components/Layout/Sidebar.tsx](/home/top/project/web/simulators/src/components/Layout/Sidebar.tsx) 中新增一个元件项：

- 名称：`三孔插座`
- 分组：`插座回路`

该项与 `outlet`、`outlet_5hole` 并列，帮助用户理解三种插座的区别。

### 画布渲染

在 [src/components/Editor/CircuitCanvas.tsx](/home/top/project/web/simulators/src/components/Editor/CircuitCanvas.tsx) 中新增 `outlet_3pin` 的独立渲染分支：

- 外层亮白圆角面板
- 内层轻凹芯板
- 上方三孔视觉结构
- 下方成组孔位
- 选中时使用柔和高亮，不用生硬粗描边

### 端子标识

当前连接点标签渲染机制继续复用，不新增新标签系统。

目标是让 `E` 与上方插孔视觉更贴近，`L / N` 与下方位置对应更明确。

## 范围控制

### 允许修改

- [src/types/index.ts](/home/top/project/web/simulators/src/types/index.ts)
- [src/engine/models.ts](/home/top/project/web/simulators/src/engine/models.ts)
- [src/engine/componentParams.ts](/home/top/project/web/simulators/src/engine/componentParams.ts)
- [src/engine/calculator.ts](/home/top/project/web/simulators/src/engine/calculator.ts)
- [src/engine/faultDetector.ts](/home/top/project/web/simulators/src/engine/faultDetector.ts)
- [src/components/Layout/Sidebar.tsx](/home/top/project/web/simulators/src/components/Layout/Sidebar.tsx)
- [src/components/Editor/CircuitCanvas.tsx](/home/top/project/web/simulators/src/components/Editor/CircuitCanvas.tsx)

### 不做的事

- 不删除 `outlet`
- 不迁移旧示例到 `outlet_3pin`
- 不改 `outlet_5hole` 语义
- 不新增更复杂的插座参数切换模式

## 测试策略

### 模型测试

新增对 `outlet_3pin` 默认连接点的断言，确保它固定为 `L / N / E`。

### 侧边栏测试

新增断言，确保“三孔插座”出现在“插座回路”分组中。

### 渲染源码测试

在 [src/__tests__/circuit-canvas-overlay.test.tsx](/home/top/project/web/simulators/src/__tests__/circuit-canvas-overlay.test.tsx) 中新增断言，保护：

- `outlet_3pin` 有独立渲染分支或辅助函数入口
- 使用与家装面板一致的拟物结构

### 全量验证

- `pnpm test -- --run`
- `pnpm build`

## 结论

推荐采用“新增独立 `outlet_3pin` 元件”的方案：

- 语义清晰
- 与现有插座类型不冲突
- 易于教学
- 变更范围可控
