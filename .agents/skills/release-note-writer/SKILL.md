---
name: release-note-writer
description: Use when converting merged changes into a short internal release note. Include user-visible impact, operational notes, and rollback guidance. Do not use for deep code review.
---

# Release Note Writer

Turn implementation details into a brief internal release note.

## Inputs To Gather

- What changed.
- Who is affected.
- How to verify it in the product.
- Any rollback or config toggle.

## Output Format

Use `templates/release-note.md` and keep the final note direct.
