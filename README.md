# Home Circuit Simulator

家庭电路仿真系统 - 基于Web的电路教育工具

## 技术栈

- React 19 + TypeScript
- Vite (构建工具)
- Tailwind CSS (样式)
- Vitest (测试框架)

## 功能特性

- 拖拽式电路编辑器 (SVG)
- 实时电路计算 (教育级简化公式)
- 故障检测 (短路、过载)
- 负载分析面板
- LocalStorage 持久化
- 电流流动动画
- 标准教学包：内置 10 个家庭接线示例，并提供教学标签与分步说明
- 接线步骤 Overlay：加载 ex1~ex10 示例时自动展示步骤浮层，支持手动关闭
- LN 三重编码：端子标签采用文字 + 颜色 + 形状（如 ◆L / ●N / ■E），提升色弱场景可读性
- 元器件显示优化：统一标签字号/颜色与选中态，并增强端子与连线过程可见性

## 快速开始

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build

# 运行测试
pnpm test

# 运行全量回归（推荐）
pnpm test -- --run && pnpm build
```

## 验收与证据

- 验收证据目录：`.sisyphus/evidence/`
- 证据映射规范：`command -> output -> task`
- 桌面/移动 UI 证据：
  - `.sisyphus/evidence/task-t8-desktop.png`
  - `.sisyphus/evidence/task-t8-mobile.png`
  - `.sisyphus/evidence/task-t8-ui.txt`

### wiring-example-clarity（桌面优先）

- 验收命令：
  - `pnpm test -- --run`
  - `pnpm build`
- 关键证据索引：
  - 指标与阈值：`.sisyphus/evidence/task-1-metrics.txt`
  - 文案动作化：`.sisyphus/evidence/task-2-steps-coverage.txt`
  - 标注 token：`.sisyphus/evidence/task-3-token.txt`
  - 步骤引导增强：`.sisyphus/evidence/task-4-overlay-flow.txt`
  - 误接线反馈：`.sisyphus/evidence/task-5-feedback.txt`
  - 密集场景可读：`.sisyphus/evidence/task-6-density.txt`
  - Sidebar 一致化：`.sisyphus/evidence/task-7-sidebar.txt`
  - 行为断言补齐：`.sisyphus/evidence/task-8-vitest.txt`
  - 桌面验收截图：`.sisyphus/evidence/task-9-desktop.png`
  - 复杂场景截图：`.sisyphus/evidence/task-10-complex.png`

### 当前迭代约束（phase1）

- 接线撤回仅覆盖 **addWire**（wiring-only undo）。
- 当前不包含 full-canvas undo/redo（拖拽/删元件不在撤回范围内）。
- 故障提示采用双层语义：
  - 主消息：级别 + 定位 + 故障描述
  - Why/建议层：`建议：...`（可执行排查动作）

## 已知限制（当前迭代）

- 当前迭代采用 **桌面优先** 策略；移动端以“可用保底”为目标。
- `@playwright/test` 尚未作为本地 devDependency 固化，UI 回归通过 Playwright 运行时脚本采证。

## 项目结构

```
src/
├── components/     # React 组件
├── data/           # 示例电路数据
├── engine/        # 电路计算引擎
├── types/         # TypeScript 类型定义
└── __tests__/    # 测试文件
```
