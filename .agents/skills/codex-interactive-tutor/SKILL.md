---
name: codex-interactive-tutor
description: Use when teaching, learning, onboarding, explaining, or practicing this repository's Codex configuration, including AGENTS.md, skills, subagents, hooks, rules, and the HTML structure viewer.
---

# Codex Interactive Tutor

Use this skill to turn this repository into an interactive Codex lesson.

## Teaching Contract

- Use repository-relative paths only.
- Teach in Chinese by default.
- Ask one learning question or exercise at a time.
- Keep each explanation short, then ask the learner to inspect or reason about a concrete file.
- Read the relevant file before explaining it; do not rely on memory.
- Do not start subagents unless the learner explicitly asks for a live subagent demo.

## Lesson Flow

Start with `docs/learning-path.md`. Follow its lesson order unless the learner asks for a specific topic:

1. Map: `README.md` and `docs/codex-structure.html`.
2. Instructions: `AGENTS.md` and nested `AGENTS.override.md` examples.
3. Skills: `.agents/skills/*/SKILL.md`.
4. Subagents: `docs/subagents.md` and `.codex/agents/*.toml`.
5. Hooks: `.codex/hooks.json` and `.codex/hooks/*.ps1`.
6. Rules: `.codex/rules/default.rules`.
7. Practice: one small modification and one verification command.

## Recommended Opening

Say:

```text
我们先把这个仓库当成一个 Codex 配置沙盘。第一步我会只看相对路径，帮你画出 AGENTS、skills、subagents、hooks、rules 的分工。然后每一步我给你一个小练习，你回答后我再带你进入下一层。
```

Then read `README.md` and `docs/learning-path.md`, summarize the map, and ask which lesson to start with. Recommend Lesson 0.

## Explanation Pattern

For each lesson, use this shape:

- `本课目标`: one sentence.
- `关键文件`: relative paths only.
- `它何时加载`: session start, skill trigger, explicit subagent request, lifecycle event, or startup rules scan.
- `常见误区`: one concrete trap.
- `小练习`: one short task for the learner.

## Boundaries

- `AGENTS.md` is for stable always-on guidance.
- Skills are for reusable task workflows that should load only when relevant.
- Custom agents in `.codex/agents/*.toml` are for explicit subagent delegation, not general workflow instructions.
- Hooks are deterministic scripts and usually require trust before running.
- Rules control which commands can run outside the sandbox.
