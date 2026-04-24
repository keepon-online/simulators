# 二孔插座统一化设计

日期：2026-03-30

## 目标

将现有 `outlet` 在所有用户可见场景中统一定义为“二孔插座”，并把插座家族的展示顺序明确为：

- 二孔插座
- 三孔插座
- 五孔插座

同时，二孔插座的画布外观升级为更简洁的家装面板风，但保持比三孔、五孔更克制的视觉权重。

## 当前问题

在当前项目中，插座家族已经开始分化：

- `outlet`：普通插座
- `outlet_3pin`：三孔插座
- `outlet_5hole`：五孔插座

但 `outlet` 仍然以模糊的“插座”对外显示，导致三个问题：

- 三类插座的教学语义不够明确
- 侧边栏顺序不够直观
- 示例中旧的 `插座1/2/3` 文案仍然模糊

## 设计原则

### 1. 底层类型不变，用户语义明确

本次不修改 `outlet` 的底层类型名，也不做数据迁移。

只做用户可见层统一：

- `outlet` 对外一律显示为“二孔插座”

### 2. 三类插座顺序固定

在侧边栏和相关 UI 中，插座家族顺序固定为：

1. 二孔插座
2. 三孔插座
3. 五孔插座

这样用户能迅速建立从简单到复杂的家装插座认知。

### 3. 二孔插座视觉更简洁

二孔插座仍然使用亮白家装面板体系，但要明显比三孔、五孔更简洁：

- 面板层次更少
- 孔位更克制
- 选中态更柔和

目标是让它看起来属于同一家族，但不抢三孔、五孔的视觉重心。

## 范围

### 允许修改

- [src/engine/componentParams.ts](/home/top/project/web/simulators/src/engine/componentParams.ts)
- [src/engine/parser.ts](/home/top/project/web/simulators/src/engine/parser.ts)
- [src/components/Layout/Sidebar.tsx](/home/top/project/web/simulators/src/components/Layout/Sidebar.tsx)
- [src/components/Editor/CircuitCanvas.tsx](/home/top/project/web/simulators/src/components/Editor/CircuitCanvas.tsx)
- [src/data/examples.ts](/home/top/project/web/simulators/src/data/examples.ts)

### 不修改

- `outlet` 的连接点语义
- `outlet_3pin` / `outlet_5hole` 的连接点
- 示例拓扑结构
- 存储 schema

## 具体变化

### 默认显示名

以下位置统一改为“二孔插座”：

- 组件显示名
- 导入解析默认名
- 侧边栏名称

### 示例名称

示例中已有的：

- `插座1`
- `插座2`
- `插座3`

统一改成：

- `二孔插座1`
- `二孔插座2`
- `二孔插座3`

### 侧边栏排序

插座分组顺序改成：

- 二孔插座
- 三孔插座
- 五孔插座

### 二孔插座画布渲染

在 [src/components/Editor/CircuitCanvas.tsx](/home/top/project/web/simulators/src/components/Editor/CircuitCanvas.tsx) 中为 `outlet` 提供独立的简洁面板渲染 helper，例如 `renderTwoPinOutletPanel()`：

- 外层亮白面板
- 轻微内层芯板
- 两个简洁孔位
- 柔和选中高亮

## 测试策略

### 侧边栏测试

断言侧边栏包含：

- 二孔插座
- 三孔插座
- 五孔插座

并验证顺序正确。

### 示例测试

断言示例数据中原 `outlet` 组件名称改为 `二孔插座X`。

### 源码渲染测试

断言 `CircuitCanvas` 中 `outlet` 分支使用新的简洁面板渲染入口。

### 全量验证

- `pnpm test -- --run`
- `pnpm build`

## 结论

推荐采用“语义统一为二孔插座 + 侧边栏重排 + 轻量实物化”的方案：

- 教学语义清晰
- 与三孔、五孔形成完整插座家族
- 不引入数据迁移风险
