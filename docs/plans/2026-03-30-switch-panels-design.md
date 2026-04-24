# 开关面板实物化设计

日期：2026-03-30

## 目标

将 `switch` 和 `dual_switch` 统一到常见白色家装面板语言中，使它们更接近公牛、国际电工这类常见开关面板的气质，同时保留现有接线教学能力。

本次不改变元件语义，不改变连接点逻辑，也不调整示例拓扑，只重做画布中的视觉表现、选中态和开关状态表达。

## 当前问题

当前 [src/components/Editor/CircuitCanvas.tsx](/home/top/project/web/simulators/src/components/Editor/CircuitCanvas.tsx) 里的开关仍然偏电路符号：

- `switch` 更像一根导通斜线，不像家装翘板开关
- `dual_switch` 通过上下两组线条表达状态，缺少真实双联面板的直觉
- 选中态是通用描边，和插座家族已经建立的家装面板语言不一致

这会让用户在“面板实物感”上产生断层，插座越来越像家装成品，但开关仍像教学草图。

## 设计原则

### 1. 统一家装面板语言

`switch` 和 `dual_switch` 需要共享以下视觉特征：

- 白色大面板
- 浅灰边框
- 轻微内外层次
- 柔和选中高亮

### 2. 状态表达像真实按键

开/关状态不再靠抽象线条表示，而是通过翘板的：

- 明暗
- 阴影
- 轻微位置差异

来模拟真实开关按键状态。

### 3. 教学层不退化

虽然面板要更像实物，但以下内容保持不变：

- 连接点位置
- L / L1 / L2 标签
- 元件名称文本
- 点击切换逻辑

## 视觉设计

### 单联开关 `switch`

视觉目标是一块白色 86 面板里的单联大翘板：

- 外层面板有圆角和浅描边
- 中间是一块大按键
- `isOn=true` 和 `isOn=false` 通过按键高光和轻微位移区别

### 双联双控 `dual_switch`

视觉目标是一块白色 86 面板里的双联并排小翘板：

- 外层仍是一块完整面板
- 内部是两个左右并排的小翘板
- 左右两路分别映射 `isOn` 和 `isOn2`

这样更接近日常家庭双联面板，而不是抽象的双路电路图示。

## 实现边界

### 允许修改

- [src/components/Editor/CircuitCanvas.tsx](/home/top/project/web/simulators/src/components/Editor/CircuitCanvas.tsx)
- [src/__tests__/circuit-canvas-overlay.test.tsx](/home/top/project/web/simulators/src/__tests__/circuit-canvas-overlay.test.tsx)

### 不修改

- `types`
- `models`
- `componentParams`
- `examples`
- 侧边栏分组和元件类型

## 测试策略

### 渲染源码测试

在 [src/__tests__/circuit-canvas-overlay.test.tsx](/home/top/project/web/simulators/src/__tests__/circuit-canvas-overlay.test.tsx) 中新增断言，保护以下入口：

- `renderWallSwitchPanel(`
- `renderDualSwitchPanel(`

并保护状态相关视觉标记，确保代码不再回退为抽象线条版本。

### 全量验证

- `pnpm test -- --run`
- `pnpm build`

## 结论

推荐采用“单联大翘板 + 双联并排小翘板”的中度拟物方案：

- 明显提升家装面板实物感
- 与插座家族形成统一视觉体系
- 不破坏教学和接线逻辑
