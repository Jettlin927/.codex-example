# AGENTS.md

## 项目身份

这是一个 Codex 上下文示例仓库，用于演示如何把仓库级说明、技能、subagents、hooks 和 rules 组织成一个可交互学习的团队模板。

林家涛在星陀智能产品研发部工作；这个事实只用于说明模板作者背景，不要把个人机器路径或个人账号写进可复制的仓库说明里。

## 工作约定

- 默认使用中文沟通，除非代码、命令或上游文档要求英文。
- 先理解当前目录和已有文件，再修改配置。
- 修改 `.codex/` 或 `.agents/` 时，要说明它影响的是运行时行为、审批行为，还是上下文加载行为。
- 不要把密钥、令牌、个人账号、客户数据写入示例文件。
- 对 Windows 路径保持友好；示例脚本优先使用 PowerShell。
- 对仓库文件的引用必须使用相对路径，例如 `docs/codex-structure.html`、`.agents/skills/codex-interactive-tutor/SKILL.md`。
- 不要在教学文档、技能、HTML 展示页或示例配置中写入本机绝对路径。

## 常用命令

- 查看结构：`Get-ChildItem -Recurse -Force`
- 检查 Git 状态：`git status --short`
- 查看展示页：直接打开 `docs/codex-structure.html`

## 文件职责

- `AGENTS.md`: 每次会话都会进入上下文，放少量稳定、全仓库适用的约定。
- `AGENTS.override.md`: 放在子目录里，用于替换更上层的 `AGENTS.md` 规则。
- `.agents/skills/*/SKILL.md`: 任务匹配时才加载，用于专项流程。
- `.codex/agents/*.toml`: 项目级 custom agents，只有用户明确要求并行代理或指定 agent 时才使用。
- `.codex/hooks.json`: 声明生命周期事件和要执行的脚本。
- `.codex/rules/default.rules`: 声明命令前缀审批规则。

## 交互式教学指引

当用户想“学习、讲解、带我看、演示、练习、上手”这个仓库里的 Codex 配置时，优先使用 `.agents/skills/codex-interactive-tutor/SKILL.md`。

教学时按这个顺序推进：

1. 先用 `README.md` 和 `docs/learning-path.md` 说明学习路线。
2. 再解释 `AGENTS.md` 为什么适合放稳定、少量、全仓库的规则。
3. 接着讲 `.agents/skills/`，强调 skills 是按需加载的工作流。
4. 然后讲 `.codex/agents/` 和 `docs/subagents.md`，强调 subagents 只在用户明确要求并行代理时使用。
5. 再讲 `.codex/hooks.json` 与 `.codex/hooks/`，强调 hooks 是确定性脚本和信任边界。
6. 最后讲 `.codex/rules/default.rules`，强调它控制沙箱外命令审批。

每一步都要让学习者做一个小练习，例如“请让 Codex 找出当前 lesson 对应的文件，并说明它何时加载”。不要一次性倾倒全部概念。

## Subagent 使用边界

- 只有当用户明确要求 subagent、并行代理、多个 agent 分工，或指定某个 custom agent 时才启动子代理。
- 优先把互不冲突的读代码、查文档、验证、局部实现任务拆给不同 agent。
- 不要把下一步马上依赖的阻塞任务交给子代理后空等；主线程要继续推进不重叠的工作。
- 给 worker 类 agent 明确文件或模块所有权，避免并行修改同一文件。

## 提交前检查

- 配置变更后检查 JSON/TOML/Rules 文件是否能被人直接读懂。
- Hook 脚本必须能在没有输入或输入异常时安全退出。
- 技能描述要明确触发场景，避免过宽导致误触发。
