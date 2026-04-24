# 侧边栏图标实物化设计

日期：2026-03-31

## 目标

将元件库侧边栏中的图标统一到与画布一致的家装实物化风格，让用户在拖拽前就能通过图标联想到对应器件的真实外观。

本次不修改分组结构、元件名称、拖拽逻辑、标签内容或业务逻辑，只调整 [src/components/Layout/Sidebar.tsx](/home/top/project/web/simulators/src/components/Layout/Sidebar.tsx) 中的图标表现。

## 当前问题

当前侧边栏图标大多仍是抽象线框或通用符号：

- 与画布里已经实物化的开关、插座、保护器件、灯具和家电风格不一致
- 用户在侧边栏看到的是“图标语言”，拖到画布后看到的是“实物语言”
- `电源 / 断路器 / 保险丝 / 灯具 / 家电` 的识别感和真实感还有明显落差

## 设计原则

### 1. 图标与画布同语言

图标只做简化，不回退为抽象符号：

- 开关仍像白色面板
- 插座仍像家装面板孔位
- 保护器件仍像空开/熔丝座
- 家电仍像白色机身或深色电视屏幕

### 2. 保持小尺寸可读

由于侧边栏图标尺寸较小：

- 轮廓和孔位优先
- 减少低价值细节
- 颜色与层次保持清楚

### 3. 结构与交互零改动

以下内容保持不变：

- 分组标题
- 元件顺序
- 标签如 `C16`、`30mA`
- 拖拽行为

## 实现边界

### 允许修改

- [src/components/Layout/Sidebar.tsx](/home/top/project/web/simulators/src/components/Layout/Sidebar.tsx)
- [src/__tests__/sidebar.test.tsx](/home/top/project/web/simulators/src/__tests__/sidebar.test.tsx)

### 不修改

- `types`
- `models`
- 画布渲染逻辑
- 分组结构与文案

## 测试策略

### 源码与静态渲染保护

在 [src/__tests__/sidebar.test.tsx](/home/top/project/web/simulators/src/__tests__/sidebar.test.tsx) 中同时保护：

- 分组与文案仍然存在
- 新的图标 helper 入口，例如 `renderPowerIcon(`、`renderBreakerIcon(`、`renderApplianceIcon(`
- 小尺寸面板/机身相关标记

### 回归验证

- `pnpm exec vitest run src/__tests__/sidebar.test.tsx`
- `pnpm test -- --run`
- `pnpm build`

## 结论

推荐采用“画布同款的简化侧边栏图标”方案：

- 视觉语言从侧边栏到画布统一
- 学习和拖拽预期更稳定
- 变更范围小，风险低
