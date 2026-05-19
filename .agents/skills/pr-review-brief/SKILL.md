---
name: pr-review-brief
description: Use when asked to prepare a concise pull request review brief from local changes. Focus on risks, changed files, tests, and reviewer notes. Do not use for creating marketing copy or release notes.
---

# PR Review Brief

Use this skill when a reviewer needs fast orientation.

## Workflow

1. Run `git status --short` and identify modified files.
2. Inspect the diff before summarizing.
3. Lead with bugs, regressions, and missing tests.
4. Keep the summary short enough to paste into a PR comment.
5. Mention any command that could not be run.

## Review Brief Shape

- `Changed`: the files and behavior touched.
- `Findings`: ordered by severity, with file references.
- `Tests`: what was run and what remains unverified.
- `Reviewer note`: context the next reviewer should know.
