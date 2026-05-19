# Subagents In This Repository

Codex can run subagent workflows by spawning specialized agents in parallel, collecting their results, and returning one consolidated response. This is useful when a task has independent parts, such as codebase exploration, documentation verification, review, and implementation.

## Important Boundary

Codex only spawns subagents when the user explicitly asks for them. Subagent runs cost more tokens and can create coordination overhead, so this repository treats them as an opt-in workflow.

## Built-In Agent Types

- `default`: general-purpose fallback agent.
- `explorer`: read-heavy codebase exploration.
- `worker`: execution-focused implementation or fixes.

## Project Custom Agents

Custom agents live in `.codex/agents/*.toml`. Each file defines one agent and must include:

- `name`
- `description`
- `developer_instructions`

Optional fields include `nickname_candidates`, `model`, `model_reasoning_effort`, `sandbox_mode`, MCP server settings, and skill configuration.

## Included Agents

- `.codex/agents/pr-explorer.toml`: read-only code path mapper.
- `.codex/agents/reviewer.toml`: correctness, security, regression, and test-risk reviewer.
- `.codex/agents/docs-researcher.toml`: official-documentation verifier.
- `.codex/agents/ui-fixer.toml`: targeted implementation worker after the issue is understood.

## Example Prompt

```text
Review this branch against main. Have pr_explorer map affected code paths, reviewer find real risks, and docs_researcher verify any OpenAI or framework APIs the patch relies on. Wait for all results and summarize blockers first.
```

## Coordination Rules

- Split only independent work.
- Give each worker a clear file or module ownership boundary.
- Keep urgent blocking work in the parent thread.
- Close completed subagent threads when results have been integrated.
