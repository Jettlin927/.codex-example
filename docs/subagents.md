# 本仓库里的子代理

Codex 可以并行启动多个专门的子代理，收集它们的结果，再合并成一个答复。当任务可以拆成互不依赖的部分时，这很有用，例如代码路径探索、官方文档核对、代码评审和局部实现。

## 重要边界

只有用户明确要求使用子代理、并行代理或指定某个自定义代理时，Codex 才应该启动子代理。子代理会消耗更多上下文和 token，也会带来协调成本，所以这个仓库把它作为显式开启的工作流。

## 内置代理类型

- `default`: 通用兜底代理。
- `explorer`: 偏阅读和查证的代码库探索代理。
- `worker`: 偏执行的实现或修复代理。

## 项目级自定义代理

自定义代理放在 `.codex/agents/*.toml`。每个文件定义一个代理，并且必须包含：

- `name`
- `description`
- `developer_instructions`

可选字段包括 `nickname_candidates`、`model`、`model_reasoning_effort`、`sandbox_mode`、MCP 服务配置和技能配置。

## 已包含的代理

- `.codex/agents/pr-explorer.toml`: 只读代码路径梳理代理。
- `.codex/agents/reviewer.toml`: 关注正确性、安全性、回归风险和测试缺口的评审代理。
- `.codex/agents/docs-researcher.toml`: 官方文档核对代理。
- `.codex/agents/ui-fixer.toml`: 问题已经明确后，用于小范围 UI 修复的执行代理。

## 示例提示词

```text
请对比 main 评审当前分支。让 pr_explorer 梳理受影响的代码路径，让 reviewer 查找真实风险，让 docs_researcher 核对补丁依赖的 OpenAI 或框架 API。等所有结果回来后，先总结阻塞问题。
```

## 协作规则

- 只拆分互相独立的工作。
- 给每个执行代理明确文件或模块边界。
- 立即阻塞下一步的紧急任务留在主线程处理。
- 子代理结果整合后，及时关闭已经完成的子线程。
