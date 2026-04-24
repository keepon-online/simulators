# 接线示例直观性提升 Work Plan

## TL;DR

> **Quick Summary**: 在不改电气引擎语义的前提下，重构接线示例的教学流、画布标注和误操作反馈，让用户“首次看图就能接对线”。
>
> **Deliverables**:
> - 步骤引导强化（步骤卡、当前步高亮、可关闭但可恢复）
> - 画布标注强化（L/N/PE 三重编码 + 密集场景可读性）
> - 误接线反馈强化（错因 + 下一步修复动作）
> - 示例文案重写（短句、动作词、顺序一致）
> - Vitest + Playwright 证据链
>
> **Estimated Effort**: Medium
> **Parallel Execution**: YES - 4 waves
> **Critical Path**: T1 → T4 → T8 → T10

---

## Context

### Original Request
用户反馈：**接线示例不够直观**。

### Interview Summary
- 优先项：步骤引导强化 + 画布标注强化 + 交互反馈强化 + 示例内容重写
- 改造力度：中等改造（在现有结构增强）
- 平台优先级：桌面优先
- 测试策略：实现后补测
- 必达验收：首次看图能接对线、误操作有明确提示、复杂示例不遮挡

### Metis Review（已吸收）
- 必须量化“直观”验收，不能只做源码字符串断言
- 防范围膨胀：禁止扩展到引擎语义/自动接线/教程系统平台化
- 必须覆盖密集场景、误接线、示例切换等边界

---

## Work Objectives

### Core Objective
把“有功能”提升为“可教学”：用户按步骤在桌面端可一次走通核心示例，并在误接线时得到可执行修复提示。

### Concrete Deliverables
- `src/components/Editor/CircuitCanvas.tsx`：步骤引导与交互反馈增强
- `src/data/examples.ts`：示例步骤文案重写（动作化、可执行）
- `src/components/Layout/Sidebar.tsx`：引导相关可视提示统一
- `src/__tests__/*`：行为断言补齐（非仅字符串）
- `tests/visual/*.e2e.ts`：桌面优先验收脚本

### Definition of Done
- [x] `bun run test --run` 通过
- [x] `bun run build` 通过
- [x] 桌面场景：首次按步骤可走通（脚本代理）
- [x] 误接线有明确“错因 + 修复动作”提示
- [x] 密集场景下关键端子/步骤可读

### Must Have
- LN/PE 使用“文字 + 颜色 + 形状”三重编码
- 误接线反馈必须包含可执行动作（如“改接到断路器 L 出线端”）
- 示例步骤文案短句化（每步 1 个动作）

### Must NOT Have (Guardrails)
- 不改 `src/engine/**` 电气计算与故障判定语义
- 不新增自动接线、自动修复、全局教程系统
- 不做无关改造（主题系统、i18n、状态管理重构）

---

## Verification Strategy

### Test Decision
- **Infrastructure exists**: YES
- **Automated tests**: Tests-after
- **Framework**: Vitest + Playwright

### QA Policy
- 每个任务至少 1 个 happy + 1 个 negative 场景
- 证据路径：`.sisyphus/evidence/task-{N}-{slug}.{ext}`
- 禁止“人工口头确认”作为唯一验收

---

## Execution Strategy

### Parallel Execution Waves

Wave 1（基础规范，可并行）
- T1. 直观性验收指标落地（首次走通/误接线/可读性阈值）
- T2. 示例步骤文案重写规范与 lint 规则
- T3. 画布标注可读性 token（字号、描边、层级）

Wave 2（核心实现，可并行）
- T4. 步骤引导组件增强（当前步强调、可恢复显示）
- T5. 误接线反馈增强（错因 + 修复动作）
- T6. 密集场景可读性增强（标签遮挡控制、关键端子优先）
- T7. Sidebar 教学提示一致化

Wave 3（验证与证据）
- T8. Vitest 行为断言补齐
- T9. Playwright 桌面验收
- T10. Playwright 复杂场景/负向验收

Wave 4（收尾）
- T11. README/证据索引更新

Wave FINAL（并行终审）
- F1. Plan Compliance Audit（oracle）
- F2. Code Quality Review（unspecified-high）
- F3. Real QA Replay（unspecified-high + playwright）
- F4. Scope Fidelity Check（deep）

### Dependency Matrix
- T1,T2,T3: none → block T4,T5,T6
- T4: T1,T2 → block T8,T9
- T5: T1,T2 → block T8,T10
- T6: T3 → block T9,T10
- T7: T2 → block T8
- T8: T4,T5,T7 → block T11,F1-F4
- T9: T4,T6 → block T11,F1-F4
- T10: T5,T6 → block T11,F1-F4
- T11: T8,T9,T10 → block F1-F4

---

## TODOs

- [x] 1. 定义“直观性”可执行验收指标
  - **What to do**: 固化 3 条硬指标：首次走通、误接线反馈质量、密集场景可读性
  - **References**: `.sisyphus/drafts/wiring-example-clarity.md`, `src/__tests__/circuit-canvas-overlay.test.tsx`
  - **QA Scenarios**:
    - Happy: 生成指标表并被测试脚本引用；证据 `task-1-metrics.txt`
    - Negative: 缺指标时脚本退出非 0；证据 `task-1-metrics-negative.txt`

- [x] 2. 示例步骤文案重写（动作化）
  - **What to do**: 重写 `examples.ts` steps，统一“动作动词 + 目标端子”
  - **Must NOT do**: 不改 components/wires 拓扑
  - **References**: `src/data/examples.ts`
  - **QA Scenarios**:
    - Happy: 8 个示例 steps 完整；证据 `task-2-steps-coverage.txt`
    - Negative: 文案超长/模糊词检测失败；证据 `task-2-steps-negative.txt`

- [x] 3. 标注可读性 token 收敛
  - **What to do**: 统一端子标签最小字号/描边/z-index 规则
  - **References**: `src/components/Editor/CircuitCanvas.tsx`
  - **QA Scenarios**:
    - Happy: token 生效且标签清晰；证据 `task-3-token.txt`
    - Negative: 灰度/高对比模拟仍可区分；证据 `task-3-token-negative.txt`

- [x] 4. 步骤引导组件增强
  - **What to do**: 当前步高亮、关闭后可恢复、示例切换自动重置
  - **References**: `src/components/Editor/CircuitCanvas.tsx`
  - **QA Scenarios**:
    - Happy: 示例加载自动显示并可关闭/恢复；证据 `task-4-overlay-flow.txt`
    - Negative: 切换示例无残留状态；证据 `task-4-overlay-negative.txt`

- [x] 5. 误接线反馈增强
  - **What to do**: 增加“错因 + 下一步动作”提示模板
  - **Must NOT do**: 不改 engine 判定
  - **References**: `src/components/Editor/CircuitCanvas.tsx`, `src/App.tsx`
  - **QA Scenarios**:
    - Happy: 错连时出现可执行提示；证据 `task-5-feedback.txt`
    - Negative: 提示为空或仅颜色时测试失败；证据 `task-5-feedback-negative.txt`

- [x] 6. 密集场景可读性增强
  - **What to do**: 优先显示关键端子，降低遮挡
  - **References**: `src/components/Editor/CircuitCanvas.tsx`
  - **QA Scenarios**:
    - Happy: 密集示例关键端子可读；证据 `task-6-density.txt`
    - Negative: 遮挡阈值超限判失败；证据 `task-6-density-negative.txt`

- [x] 7. Sidebar 教学提示一致化
  - **What to do**: 与画布文案/标注体系一致
  - **References**: `src/components/Layout/Sidebar.tsx`
  - **QA Scenarios**:
    - Happy: 术语一致；证据 `task-7-sidebar.txt`
    - Negative: 不一致关键字触发失败；证据 `task-7-sidebar-negative.txt`

- [x] 8. Vitest 行为断言补齐
  - **What to do**: 从“字符串存在”升级到“行为结果”断言
  - **References**: `src/__tests__/circuit-canvas-overlay.test.tsx`, `src/__tests__/examples.test.ts`
  - **QA Scenarios**:
    - Happy: `bun run test --run` 通过；证据 `task-8-vitest.txt`
    - Negative: 注入坏文案时断言失败；证据 `task-8-vitest-negative.txt`

- [x] 9. Playwright 桌面验收
  - **What to do**: 覆盖首次走通流程（至少 ex1/ex7）
  - **References**: `tests/visual/ln-labels.e2e.ts`
  - **QA Scenarios**:
    - Happy: 首次走通成功；证据 `task-9-desktop.png`
    - Negative: 错误连接提示可见；证据 `task-9-desktop-negative.png`

- [x] 10. Playwright 复杂场景/负向验收
  - **What to do**: 覆盖密集遮挡、误操作、overlay 干扰
  - **References**: `tests/visual/mobile-min-usable.e2e.ts`
  - **QA Scenarios**:
    - Happy: 复杂场景关键标注可读；证据 `task-10-complex.png`
    - Negative: 遮挡超限/提示缺失时报错；证据 `task-10-complex-negative.png`

- [x] 11. 文档与证据索引同步
  - **What to do**: README 写明“桌面优先、移动保底、验收命令与证据路径”
  - **References**: `README.md`, `.sisyphus/evidence/`
  - **QA Scenarios**:
    - Happy: 关键词校验通过；证据 `task-11-readme.txt`
    - Negative: 缺关键段落校验失败；证据 `task-11-readme-negative.txt`

---

## Final Verification Wave

- [x] F1. Plan Compliance Audit（oracle）
  - 输出：`Must Have [N/N] | Must NOT Have [N/N] | VERDICT`
- [x] F2. Code Quality Review（unspecified-high）
  - 输出：`Build [PASS/FAIL] | Tests [PASS/FAIL] | VERDICT`
- [x] F3. Real QA Replay（unspecified-high + playwright）
  - 输出：`Scenarios [N/N] | Evidence [N files] | VERDICT`
- [x] F4. Scope Fidelity Check（deep）
  - 输出：`Tasks compliant [N/N] | Scope creep [0 expected] | VERDICT`

---

## Commit Strategy
- C1: `feat(tutorial): refine wiring step narrative and overlay cues`
- C2: `feat(ui): improve annotation readability and miswire feedback`
- C3: `test(e2e): add desktop clarity and dense-scene checks`
- C4: `docs(readme): document acceptance flow and evidence index`

## Success Criteria

### Verification Commands
```bash
bun run test --run
bun run build
```

### Final Checklist
- [x] 首次用户可按步骤走通核心示例
- [x] 误接线提示包含错因与修复动作
- [x] 密集场景下关键标注仍可读
- [x] 无引擎语义改动
