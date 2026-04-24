# LN 标记与元器件显示优化 Work Plan

## TL;DR
> 以“桌面优先、移动保底”为策略，采用混合分波次方式重构 LN 可视体系与元器件视觉体系。
>
> **Deliverables**
> - LN 三重编码（文字 + 颜色 + 形状）
> - 元器件视觉统一（标签可读、图形一致、状态可辨）
> - 交互可见性增强（端子热点、连线/选中/故障高亮）
> - 自动化验收（Vitest + Playwright）与证据

**Estimated Effort**: Medium
**Parallel Execution**: YES（4 waves）
**Critical Path**: T1 → T3 → T5 → T8

---

## Context

### Original Request
继续完善项目：接线 LN 标记不够清晰、元器件显示优化。

### Interview Summary
- 用户确认优先级：LN 清晰度 + 元器件显示（AB）
- LN 方案：双重增强，且要求无障碍“颜色 + 形状”双编码
- 元器件优化：全都要，分两步推进（先标签/图形一致性，再交互可见性）
- 视觉激进程度：激进（允许重做视觉体系）
- 平台范围：桌面优先，移动端本轮保证可用
- 测试策略：实现后补测
- 路径选择：混合策略（分波次）

### Metis Review（已吸收）
- Guardrail：禁止改动 `src/engine/*` 核心计算/阈值语义
- 防蔓延：锁定在显示与交互层，不做模型重构
- 验收补强：加入密集连线遮挡、移动端最小可用流程

---

## Work Objectives

### Core Objective
将 LN 与元器件视觉从“可用”提升到“教学可读、状态可辨、交互可见”，并保证既有电路计算语义不回退。

### Concrete Deliverables
- `src/components/Editor/CircuitCanvas.tsx` 的 LN/端子/状态视觉重构
- `src/components/Layout/Sidebar.tsx` 的分组卡片视觉统一与标签可读优化
- 相关样式/组件（如拆分）与测试文件新增/更新
- Playwright 视觉与交互验收脚本

### Definition of Done
- [x] `bun run test --run` 通过
- [x] `bun run build` 通过
- [x] Playwright 桌面场景通过（LN 可辨、overlay 不回退、交互可见）
- [x] 移动端最小可用场景通过（拖拽/连线/标签可读）

### Must Have
- LN 编码必须包含文字、颜色、形状三重信号
- 桌面端组件状态（normal/selected/fault/wiring）可明显区分
- 不修改 `src/engine/*` 的核心计算/故障判定规则

### Must NOT Have (Guardrails)
- 不新增与目标无关功能（主题系统、i18n 改造、模型重构）
- 不把视觉优化扩展为电气语义重构
- 不仅依赖颜色表达 LN 区别

---

## Verification Strategy

### Test Decision
- **Infrastructure exists**: YES（Vitest + Playwright）
- **Automated tests**: Tests-after（实现后补测）
- **Framework**: Vitest + Playwright

### QA Policy
- 每个任务必须包含 agent-executed QA 场景（happy + negative）
- 证据统一保存至 `.sisyphus/evidence/` 与 `.sisyphus/evidence/final-qa/`

---

## Execution Strategy

### Parallel Execution Waves

Wave 1（基础规范，可并行）
- T1 LN 视觉编码规范与 token 落位（quick）
- T2 元器件视觉规格与标签版式基线（visual-engineering）
- T3 验收基线脚本骨架（playwright）（unspecified-high）

Wave 2（核心实现，可并行）
- T4 Sidebar 视觉与标签可读性重构（visual-engineering）
- T5 CircuitCanvas LN/端子/状态视觉重构（visual-engineering）
- T6 交互可见性增强（端子热点/连线态）（visual-engineering）

Wave 3（验证闭环）
- T7 Vitest 回归与新增断言（quick）
- T8 Playwright 桌面+移动验收与证据（unspecified-high + playwright）

Wave 4（收尾）
- T9 文档与验收说明同步（writing）

Final Wave
- F1-F4 并行终审（oracle / deep / unspecified-high）

### Dependency Matrix
- T1: depends none → blocks T5
- T2: depends none → blocks T4, T5
- T3: depends none → blocks T8
- T4: depends T2 → blocks T7, T8
- T5: depends T1,T2 → blocks T7, T8
- T6: depends T5 → blocks T8
- T7: depends T4,T5 → blocks F1-F4
- T8: depends T3,T4,T5,T6 → blocks F1-F4
- T9: depends T7,T8 → blocks F1-F4

---

## TODOs

- [x] 1. 建立 LN 三重编码规范（文字/颜色/形状）

  **What to do**
  - 在显示层定义 L/N/PE 的视觉 token（颜色、徽标形状、标签文本规则）
  - 明确密集场景下标签优先级（端子标签 > 辅助文本）

  **Must NOT do**
  - 不修改 engine 计算逻辑

  **Recommended Agent Profile**
  - Category: `quick`
  - Skills: `frontend-ui-ux`

  **Parallelization**
  - Can Run In Parallel: YES（Wave 1）
  - Blocked By: None
  - Blocks: T5

  **References**
  - `src/components/Editor/CircuitCanvas.tsx`（现有端子标签颜色逻辑）
  - `src/types/index.ts`（连接点 label 结构）

  **Acceptance Criteria / QA Scenarios**
  - Scenario(happy): 在画布中 L/N 标签同时可通过文本+颜色+形状辨识；证据 `task-1-ln-encoding.png`
  - Scenario(negative): 关闭颜色（或灰度模拟）后仍可区分 L/N；证据 `task-1-ln-encoding-negative.png`

- [x] 2. 定义元器件视觉一致性规格（尺寸/间距/选中态）

  **What to do**
  - 输出统一尺寸与标签对齐规则
  - 定义 selected/fault/wiring 三态视觉层级

  **Must NOT do**
  - 不改动业务功能逻辑

  **Recommended Agent Profile**
  - Category: `visual-engineering`
  - Skills: `frontend-ui-ux`

  **Parallelization**
  - Can Run In Parallel: YES（Wave 1）
  - Blocked By: None
  - Blocks: T4,T5

  **References**
  - `src/components/Editor/CircuitCanvas.tsx`
  - `src/components/Layout/Sidebar.tsx`

  **Acceptance Criteria / QA Scenarios**
  - Scenario(happy): 桌面画布组件状态可明显区分；证据 `task-2-component-states.png`
  - Scenario(negative): 缩放/密集布局下标签不应严重遮挡；证据 `task-2-component-states-negative.png`

- [x] 3. 创建 Playwright 验收基线脚本骨架

  **What to do**
  - 新增视觉验收 spec（LN 可辨、overlay 不回退、交互态可见）
  - 新增移动端最小可用 spec（拖拽/连线/标签可读）

  **Recommended Agent Profile**
  - Category: `unspecified-high`
  - Skills: `playwright`

  **Parallelization**
  - Can Run In Parallel: YES（Wave 1）
  - Blocks: T8

  **References**
  - `.sisyphus/evidence/final-qa/`（现有手工证据格式）

  **Acceptance Criteria / QA Scenarios**
  - Scenario(happy): Playwright specs 可执行并生成截图
  - Scenario(negative): 缺失关键 selector 时脚本应明确失败并报错

- [x] 4. Sidebar 视觉与标签可读性重构（桌面优先）

  **What to do**
  - 调整 Sidebar 卡片层级、标签背景、字号与留白
  - 提升 LN 相关标记在列表中的可见度

  **Recommended Agent Profile**
  - Category: `visual-engineering`
  - Skills: `frontend-ui-ux`

  **Parallelization**
  - Can Run In Parallel: YES（Wave 2）
  - Blocked By: T2
  - Blocks: T7,T8

  **References**
  - `src/components/Layout/Sidebar.tsx`
  - `src/__tests__/sidebar.test.tsx`

  **Acceptance Criteria / QA Scenarios**
  - Scenario(happy): 分组与标签在 1440x900 可清晰读
  - Scenario(negative): 低宽度下不应出现关键标签完全丢失

- [x] 5. CircuitCanvas LN 与组件状态视觉重构

  **What to do**
  - 重构端子标签呈现（L/N/PE）并加入形状徽标
  - 统一组件 selected/fault/wiring 视觉规则

  **Must NOT do**
  - 不修改 `src/engine/*`

  **Recommended Agent Profile**
  - Category: `visual-engineering`
  - Skills: `frontend-ui-ux`

  **Parallelization**
  - Can Run In Parallel: YES（Wave 2）
  - Blocked By: T1,T2
  - Blocks: T7,T8

  **References**
  - `src/components/Editor/CircuitCanvas.tsx`
  - `src/__tests__/circuit-canvas-overlay.test.tsx`

  **Acceptance Criteria / QA Scenarios**
  - Scenario(happy): 示例加载后 LN 标签在复杂连线仍可辨识
  - Scenario(negative): 灰度模拟下 L/N 仍可通过形状+文本区分

- [x] 6. 交互可见性增强（端子热点/连线态/拖拽反馈）

  **What to do**
  - 提升端子 hit area 可见性与 hover/active 反馈
  - 增强连线进行中与选中态反馈

  **Recommended Agent Profile**
  - Category: `visual-engineering`
  - Skills: `frontend-ui-ux`

  **Parallelization**
  - Can Run In Parallel: NO（依赖 T5）
  - Blocked By: T5
  - Blocks: T8

  **References**
  - `src/components/Editor/CircuitCanvas.tsx`

  **Acceptance Criteria / QA Scenarios**
  - Scenario(happy): 拖拽与连线路径高亮清晰，成功连线后状态正确
  - Scenario(negative): 非法连线操作应有明确反馈且不污染图状态

- [x] 7. Vitest 回归与新增断言

  **What to do**
  - 更新/新增与 LN 可视规则、Sidebar 可读性相关断言
  - 保证 overlay、integration 既有行为不回退

  **Recommended Agent Profile**
  - Category: `quick`
  - Skills: `superpowers/test-driven-development`

  **Parallelization**
  - Can Run In Parallel: NO
  - Blocked By: T4,T5
  - Blocks: F1-F4

  **References**
  - `src/__tests__/examples.test.ts`
  - `src/__tests__/integration.test.ts`
  - `src/__tests__/sidebar.test.tsx`

  **Acceptance Criteria / QA Scenarios**
  - Scenario(happy): `bun run test --run` 全绿
  - Scenario(negative): 人为破坏 LN 编码时应触发至少一条测试失败

- [x] 8. Playwright 桌面+移动验收与证据

  **What to do**
  - 执行桌面视觉与交互脚本，保存证据
  - 执行移动端最小可用流程脚本，保存证据

  **Recommended Agent Profile**
  - Category: `unspecified-high`
  - Skills: `playwright`

  **Parallelization**
  - Can Run In Parallel: NO
  - Blocked By: T3,T4,T5,T6
  - Blocks: F1-F4

  **References**
  - `.sisyphus/evidence/final-qa/`

  **Acceptance Criteria / QA Scenarios**
  - Scenario(happy): 桌面 3 组关键截图 + 移动端最小流程通过
  - Scenario(negative): 颜色禁用/高对比模拟下识别能力不丢失

- [x] 9. README 与验收说明更新

  **What to do**
  - 更新 README 对 LN 可视策略与组件显示优化说明
  - 记录验收命令、证据路径与已知限制（桌面优先）

  **Recommended Agent Profile**
  - Category: `writing`
  - Skills: `superpowers/writing-plans`

  **Parallelization**
  - Can Run In Parallel: NO
  - Blocked By: T7,T8
  - Blocks: F1-F4

  **Acceptance Criteria / QA Scenarios**
  - Scenario(happy): README 与实现一致，无“未来承诺”措辞
  - Scenario(negative): 文档关键词缺失时检查脚本失败

---

## Final Verification Wave

- [x] F1. Plan Compliance Audit（oracle）
  - 校验 Must Have / Must NOT Have 与证据完整性

- [x] F2. Code Quality Review（unspecified-high）
  - 运行 lint/type/test，检查反模式与死代码

- [x] F3. Real Manual QA（unspecified-high + playwright）
  - 逐条执行 QA 场景，输出 `.sisyphus/evidence/final-qa/`

- [x] F4. Scope Fidelity Check（deep）
  - 对照计划检查无越界改动、无跨任务污染

---

## Commit Strategy
- 每 wave 至少 1 次原子提交
- 建议提交粒度：
  1) LN 编码与视觉 token
  2) Sidebar + Canvas 视觉重构
  3) 交互可见性
  4) 测试与 Playwright
  5) 文档与证据

## Success Criteria

### Verification Commands
```bash
bun run test --run
bun run build
# Playwright specs（桌面 + 移动）
```

### Final Checklist
- [x] LN 在颜色禁用场景仍可区分
- [x] 桌面端组件状态可辨识
- [x] 移动端最小可用流程可完成
- [x] engine 语义无非必要改动
