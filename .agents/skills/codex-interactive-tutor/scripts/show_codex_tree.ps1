$ErrorActionPreference = "Stop"

$paths = @(
  "AGENTS.md",
  "README.md",
  "docs/learning-path.md",
  "docs/subagents.md",
  "docs/codex-structure.html",
  ".agents/skills",
  ".codex/agents",
  ".codex/hooks.json",
  ".codex/hooks",
  ".codex/rules/default.rules"
)

foreach ($path in $paths) {
  if (Test-Path $path) {
    Write-Output $path
  }
}
