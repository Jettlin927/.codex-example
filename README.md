# Codex Context Repository

这个仓库是一个 Codex 配置示例，展示四类常用上下文资产如何一起工作：

- `AGENTS.md`: 仓库级长期说明，Codex 每次进入仓库时读取。
- `.agents/skills/`: 仓库内可复用技能，适合封装专项工作流。
- `.codex/agents/`: 项目级 custom agents，用于 subagent 并行协作。
- `.codex/hooks.json` 和 `.codex/hooks/`: 生命周期脚本，用来做确定性的检查、记录和提醒。
- `.codex/rules/default.rules`: 命令审批规则，用来控制哪些命令可以在沙箱外运行、提示或禁止。

`docs/codex-structure.html` 是静态展示页，可以直接打开浏览文件结构和内容。

## 交互式教学

把这个仓库交给同事时，让他在仓库根目录启动 Codex，然后直接问：

```text
带我学一下这个仓库里的 Codex 配置。
```

`AGENTS.md` 会指引 Codex 使用 `.agents/skills/codex-interactive-tutor/SKILL.md`，按 `docs/learning-path.md` 的顺序带他学习 `AGENTS.md`、skills、subagents、hooks 和 rules。

## 快速理解

1. 先看根目录 `AGENTS.md`，它说明项目背景、工作边界和提交前检查。
2. 再看 `.agents/skills/codex-interactive-tutor/SKILL.md`，它负责交互式教学。
3. 再看 `.agents/skills/` 里的其他技能，它们只在任务匹配时加载，避免把所有细节塞进主上下文。
4. 然后看 `.codex/agents/` 和 `docs/subagents.md`，了解如何把探索、评审、修复拆给不同 subagent。
5. 再看 `.codex/hooks.json`，它把 Codex 生命周期事件绑定到 PowerShell 脚本。
6. 最后看 `.codex/rules/default.rules`，它用 `prefix_rule` 演示允许、提示和禁止三类命令策略。

## 注意

项目级 `.codex` 配置通常需要被 Codex 标记为受信任后才会加载。这个仓库以演示和教学为主，真实项目可以直接按目录复制后再按团队需要收紧规则。
所有文档都应使用仓库内相对路径，避免把某台机器的绝对路径写进可复制模板。
