# 元器件拟真 + 接线撤回 + 故障提示增强 Work Plan

## TL;DR
> 本计划聚焦三件事：
> 1) 元器件视觉更接近真实家电图标；
> 2) 接线撤回先做 phase1（仅 addWire 撤销）；
> 3) 故障提示升级为“分级 + 定位 + 修复建议”。

**Deliverables**
- 画布/侧边栏元器件图标与状态视觉升级（现实家电风格）
- 接线撤回 MVP（Ctrl/Cmd+Z，先 wiring-only）
- 结构化故障提示（severity + componentId + actionable suggestion）
- TDD 回归测试与证据

**Estimated Effort**: Medium
**Parallel Execution**: YES（4 waves + final）
**Critical Path**: T1 → T4 → T7 → T9

---

## Context

### Original Request
1. 元器件和实际图不是特别像
2. 接线没有撤回
3. 故障错误提示过于简单

### Interview Summary
- 拟真方向：现实家电图标风格
- 撤回策略：两阶段（本轮仅接线撤回，后续扩展全画布）
- 故障提示：分级 + 定位元件 + 修复建议
- 测试策略：TDD

### Metis Review（已吸收）
- 先锁死 phase1 边界：撤回仅 `addWire`，避免范围膨胀
- 故障增强优先输出结构与建议，不改检测阈值算法
- 明确边界行为：空历史撤回、连续撤回顺序、加载示例后历史清空

---

## Work Objectives

### Core Objective
在不破坏现有电气计算语义的前提下，提升视觉直观性、接线可回退能力、故障提示可执行性。

### Concrete Deliverables
- `src/components/Layout/Sidebar.tsx`：现实家电风格图标/标签优化
- `src/components/Editor/CircuitCanvas.tsx`：图标渲染一致性 + wiring 撤回触发入口
- `src/engine/faultDetector.ts` / `src/types/index.ts`：故障提示结构升级
- `src/__tests__/integration.test.ts` 与相关测试：TDD 回归新增

### Definition of Done
- [x] wiring 撤回支持单步与多步顺序回退
- [x] 故障输出包含分级、定位、建议（可断言）
- [x] 视觉拟真不影响拖拽/接线主流程
- [x] `bun run test --run && bun run build` 通过

### Must Have
- 撤回 phase1 仅限 addWire 提交事件
- 故障建议可执行（包含“检查/复位/更换”等动作词）
- 元器件视觉升级仅限呈现层

### Must NOT Have (Guardrails)
- 不实现 full-canvas command framework（phase2 再做）
- 不修改 `src/engine/calculator.ts` 核心物理计算阈值
- 不顺手扩展无关功能（主题系统、国际化大改等）
- 严禁混用 UI 展示状态与仿真计算状态（UI state ≠ simulation state）
- 故障消息契约固定为“双层”：主消息（简洁）+ Why 展开层（教学解释）
- phase1 撤回必须保持 addWire 单操作原子回滚，不得跨操作合并
- 执行过 undo 后若发生新的 addWire，必须使 redo 分支失效（不可重放旧分支）
- 阈值仅允许白名单范围内微调（有上下界），禁止算法重构/改写检测语义

---

## Verification Strategy

### Test Decision
- **Infrastructure exists**: YES（Vitest）
- **Automated tests**: TDD
- **Framework**: Vitest（主要） + Playwright 运行时证据（补充）

### QA Policy
- 每任务至少 1 个 happy + 1 个 negative 场景
- 证据输出至 `.sisyphus/evidence/`，命名按 task 编号
- 禁止“人工主观确认”作为唯一验收条件
- 所有证据记录遵循统一映射：`command -> output -> task`

---

## Execution Strategy

### Parallel Execution Waves

Wave 1（可并行：规格与基础类型）
- T1. 拟真图标规格与映射表（Sidebar/CircuitCanvas）
- T2. 撤回数据结构与边界定义（wiring history）
- T3. 故障提示结构定义（类型/建议映射）

Wave 2（可并行：实现层）
- T4. 画布 wiring-only 撤回实现（Ctrl/Cmd+Z）
- T5. 故障提示增强实现（分级+定位+建议）
- T6. 现实家电图标渲染升级（侧边栏+画布）

Wave 3（集成与回归）
- T7. TDD：撤回行为测试（单步/多步/空历史）
- T8. TDD：故障提示测试（分级排序/建议存在/定位字段）
- T9. 端到端主流程回归与构建验证

Wave 4（文档与收尾）
- T10. README 与验收证据同步

Final Wave（并行终审）
- F1 Plan Compliance / F2 Code Quality / F3 UI QA / F4 Scope Fidelity

### Dependency Matrix
- T1: depends none → blocks T6
- T2: depends none → blocks T4, T7
- T3: depends none → blocks T5, T8
- T4: depends T2 → blocks T7, T9
- T5: depends T3 → blocks T8, T9
- T6: depends T1 → blocks T9
- T7: depends T4 → blocks T9, F1-F4
- T8: depends T5 → blocks T9, F1-F4
- T9: depends T4,T5,T6,T7,T8 → blocks T10, F1-F4
- T10: depends T9 → blocks F1-F4

---

## TODOs

- [x] 1. 定义现实家电图标映射与视觉约束

  **What to do**
  - 明确家电类图标集合与 fallback 规则
  - 定义图标尺寸、标签字号、状态色对比基线

  **Must NOT do**
  - 不改接线逻辑

  **Recommended Agent Profile**
  - Category: `visual-engineering`
  - Skills: `frontend-ui-ux`

  **References**
  - `src/components/Layout/Sidebar.tsx`
  - `src/components/Editor/CircuitCanvas.tsx`

  **QA Scenarios**
  - Happy: 新图标映射在 Sidebar 与 Canvas 均可显示
  - Negative: 未映射类型走 fallback 不报错

- [x] 2. 设计 wiring-only 撤回数据结构

  **What to do**
  - 新增最小 history entry（仅记录 addWire 事件）
  - 定义空历史 no-op、加载示例清空历史规则

  **Must NOT do**
  - 不实现 redo/full-canvas

  **Recommended Agent Profile**
  - Category: `quick`
  - Skills: `superpowers/test-driven-development`

  **References**
  - `src/components/Editor/CircuitCanvas.tsx`
  - `src/engine/models.ts`（addWire 语义）

  **Acceptance Criteria**
  - [ ] history entry 仅记录 addWire 所需最小信息（可精确回滚 1 次 addWire）
  - [ ] 空历史触发撤回时为 no-op，diagram 与错误状态均不变化
  - [ ] 明确 redo 分支失效规则：undo 后新增 addWire，旧 redo 路径不可用

  **QA Scenarios**
  - Happy: 连续 addWire 形成可回退栈
  - Negative: 空栈撤回不抛异常
  - Negative: undo 一次后新增 addWire，再尝试 redo 旧分支应无效

- [x] 3. 定义故障建议映射（类型→建议）

  **What to do**
  - 为 short/overload/open 设建议模板
  - 保留现有 severity，增强 message/suggestion

  **Must NOT do**
  - 不改阈值算法

  **Recommended Agent Profile**
  - Category: `deep`
  - Skills: `superpowers/test-driven-development`

  **References**
  - `src/engine/faultDetector.ts`
  - `src/types/index.ts`

  **Acceptance Criteria**
  - [ ] 每个已知故障类型均映射可执行建议（含动作词：检查/复位/更换等）
  - [ ] 消息契约分层：主消息不冗长，Why 层承载教学解释
  - [ ] 未知类型必须回退到安全默认建议，不抛异常

  **QA Scenarios**
  - Happy: 每类故障均有建议文本
  - Negative: 未知故障类型有安全回退建议

- [x] 4. 实现 wiring-only 撤回触发（Ctrl/Cmd+Z）

  **What to do**
  - 在画布键盘事件中增加撤回处理
  - 撤回仅影响最近 addWire

  **Must NOT do**
  - 不撤回拖拽/删元件

  **References**
  - `src/components/Editor/CircuitCanvas.tsx`

  **QA Scenarios**
  - Happy: 3 条线按顺序撤回为 0
  - Negative: 无历史时撤回保持 diagram 不变

- [x] 5. 实现故障提示增强（分级+定位+建议）

  **What to do**
  - 输出结构包含 severity/componentId/message/suggestion
  - 保证排序规则稳定（critical > error > warning）

  **References**
  - `src/engine/faultDetector.ts`
  - `src/types/index.ts`

  **Acceptance Criteria**
  - [ ] 输出结构稳定包含 `severity/componentId/message/suggestion`
  - [ ] UI 层显示主消息；Why 展开层显示教学解释；不反向污染计算状态
  - [ ] 排序稳定：`critical > error > warning`
  - [ ] 缺失 componentId 时走降级文案且不崩溃
  - [ ] 若进行阈值微调，仅在白名单参数内且满足上下界

  **QA Scenarios**
  - Happy: 典型故障包含 actionable suggestion
  - Negative: componentId 缺失时降级文案不崩溃
  - Negative: Why 面板展开/收起不改变仿真结果与故障集合

- [x] 6. 实现现实家电图标渲染升级

  **What to do**
  - 替换/增强现有图标表现，保持标签可读
  - 保持拖拽与选择反馈不退化

  **References**
  - `src/components/Layout/Sidebar.tsx`
  - `src/components/Editor/CircuitCanvas.tsx`

  **QA Scenarios**
  - Happy: 图标辨识度提升且布局无错位
  - Negative: 小视口下图标与名称不重叠

- [x] 7. TDD：撤回行为测试

  **What to do**
  - 新增/更新 integration 用例：单步、多步、空历史

  **References**
  - `src/__tests__/integration.test.ts`

  **Acceptance Criteria**
  - [ ] 覆盖单步撤回、多步撤回、空历史 no-op
  - [ ] 覆盖“undo 后新增 addWire 导致 redo 分支失效”
  - [ ] 断言回滚粒度为“单操作原子回滚”

  **QA Scenarios**
  - Happy: wire count 3->2->1->0
  - Negative: empty history undo no-op
  - Negative: undo 后新增连线，旧 redo 序列不可恢复

- [x] 8. TDD：故障提示测试

  **What to do**
  - 验证建议字段存在、排序正确、定位字段有效

  **References**
  - `src/__tests__/integration.test.ts`

  **QA Scenarios**
  - Happy: 三类故障建议都可断言
  - Negative: 极端输入下仍给回退建议

- [x] 9. 全量回归与构建

  **What to do**
  - 执行 `bun run test --run && bun run build`
  - 记录已知基线问题与非本次变更问题

  **Acceptance Criteria**
  - [ ] 回归前先冻结 baseline（标记已知失败/非本次范围）
  - [ ] 变更后新增失败项必须可归因到对应 task，否则视为阻断
  - [ ] 证据按 `command -> output -> task` 归档

  **QA Scenarios**
  - Happy: 目标测试通过
  - Negative: 非目标失败需在证据中显式标注

- [x] 10. README 与证据索引同步

  **What to do**
  - 更新功能说明、已知限制、证据路径

  **Acceptance Criteria**
  - [ ] README 明确：phase1 撤回仅 addWire、无 full-canvas undo/redo
  - [ ] README 明确：故障消息为双层结构（主消息 + Why）
  - [ ] 证据索引可从 task 编号追溯到命令输出

  **QA Scenarios**
  - Happy: README 关键词校验通过
  - Negative: 缺少关键段落时检查脚本失败

---

## Final Verification Wave

- [x] F1. Plan Compliance Audit（oracle）
- [x] F2. Code Quality Review（unspecified-high）
- [x] F3. Real UI QA（unspecified-high / playwright runtime）
- [x] F4. Scope Fidelity Check（deep）

---

## Commit Strategy
- 建议至少 4 个原子提交：
  1) undo 结构 + 触发
  2) fault message 结构 + 建议映射
  3) icon realism + UI polish
  4) tests + docs + evidence

## Success Criteria

### Verification Commands
```bash
bun run test --run
bun run build
```

### Final Checklist
- [x] phase1 撤回仅作用于 addWire
- [x] 故障提示具备分级/定位/建议
- [x] 视觉拟真不破坏主交互
- [x] 证据完整可追溯
