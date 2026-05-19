# Codex Context Learning Path

这份学习路线用于配合 `.agents/skills/codex-interactive-tutor/SKILL.md`。学习者可以直接让 Codex 读取这份文档，并按步骤带自己练习。

## Lesson 0: 先看地图

目标：知道这个仓库有哪些 Codex 配置层。

要看的文件：

- `README.md`
- `docs/codex-structure.html`

练习：

```text
请用相对路径列出这个仓库里和 Codex 配置有关的文件，并按 AGENTS、skills、subagents、hooks、rules 分类。
```

## Lesson 1: AGENTS.md

目标：理解什么内容适合常驻上下文。

要看的文件：

- `AGENTS.md`
- `src/AGENTS.override.md`
- `services/payments/AGENTS.override.md`

练习：

```text
请说明根目录 AGENTS.md 和 services/payments/AGENTS.override.md 的区别，并举例说明什么时候应该写 override。
```

## Lesson 2: Skills

目标：理解按需加载的工作流。

要看的文件：

- `.agents/skills/codex-interactive-tutor/SKILL.md`
- `.agents/skills/codex-config-review/SKILL.md`
- `.agents/skills/pr-review-brief/SKILL.md`
- `.agents/skills/release-note-writer/SKILL.md`

练习：

```text
请判断这四个 skill 分别适合什么用户请求触发，并指出哪个不应该放进 AGENTS.md。
```

## Lesson 3: Subagents

目标：理解并行代理和 custom agents 的边界。

要看的文件：

- `docs/subagents.md`
- `.codex/agents/pr-explorer.toml`
- `.codex/agents/reviewer.toml`
- `.codex/agents/docs-researcher.toml`
- `.codex/agents/ui-fixer.toml`

练习：

```text
请设计一个 prompt，让 Codex 用 pr_explorer、reviewer、docs_researcher 分工审查一个 PR，但不要真的启动 subagent。
```

## Lesson 4: Hooks

目标：理解生命周期脚本、信任和确定性检查。

要看的文件：

- `.codex/hooks.json`
- `.codex/hooks/session_start.ps1`
- `.codex/hooks/pre_tool_use_policy.ps1`
- `.codex/hooks/pre_edit_policy.ps1`
- `.codex/hooks/permission_request.ps1`
- `.codex/hooks/post_tool_use_review.ps1`
- `.codex/hooks/stop_summary.ps1`

练习：

```text
请解释 PreToolUse、PermissionRequest、PostToolUse、Stop 分别适合拦截什么问题。
```

## Lesson 5: Rules

目标：理解命令审批规则和 match / not_match。

要看的文件：

- `.codex/rules/default.rules`

练习：

```text
请解释 default.rules 里 allow、prompt、forbidden 三种 decision 的差异，并为 git push 设计一个 prompt 规则。
```

## Lesson 6: 改造练习

目标：把学习变成一次小改动。

任选一个任务：

- 新增一个只用于数据库迁移评审的 skill。
- 新增一个只读的 `migration_reviewer` custom agent。
- 新增一条阻止直接运行 `npm publish` 的 rule。
- 新增一个 hook，在用户 prompt 里出现 `sk-` 时提醒不要粘贴 API key。

要求：

- 全程使用相对路径。
- 修改后运行 `.agents/skills/codex-config-review/scripts/validate_codex_layout.ps1`。
- 最后说明改动影响的是 instruction、skill、subagent、hook 还是 rule。
