# Codex Config Review Reference

Use this quick reference while reviewing config changes.

## AGENTS.md

- Stable, repo-wide instructions only.
- Keep secrets and customer data out.
- Prefer short, direct rules over long policy prose.

## Skills

- `SKILL.md` requires frontmatter with `name` and `description`.
- Description should say exactly when the skill should trigger.
- Put scripts and templates beside the skill so the workflow is reproducible.

## Hooks

- Hook scripts receive JSON on stdin.
- Scripts should exit cleanly if stdin is empty or malformed.
- Project hooks load only when the `.codex` layer is trusted.

## Rules

- Prefer exact command prefixes.
- Use `prompt` for network, install, or remote-changing commands.
- Use `forbidden` for destructive commands unless a safer workflow exists.
