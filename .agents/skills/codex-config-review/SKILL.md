---
name: codex-config-review
description: Use when reviewing or changing Codex repository configuration such as AGENTS.md, .codex/hooks.json, .codex/rules/*.rules, or .agents/skills. Do not use for normal application code reviews.
---

# Codex Config Review

Use this workflow to review repository-level Codex behavior before changing or publishing it.

## Checklist

1. Identify which layer is affected: instruction loading, skill discovery, hook execution, or command approval.
2. Check whether the change is repo-local or user/global. Repo-local `.codex` config requires trust before loading.
3. Keep `AGENTS.md` short and stable. Move task-specific detail into a skill.
4. Verify hooks are deterministic, tolerate malformed JSON, and never require secrets.
5. Verify rules use narrow prefixes and include `match` / `not_match` examples.
6. Summarize the behavioral impact in plain language.

## Output Format

Return:

- `Scope`: affected files and runtime layer.
- `Behavior`: what Codex will do differently.
- `Risk`: anything requiring trust, approval, or restart.
- `Verification`: commands or manual checks performed.
