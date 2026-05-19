$ErrorActionPreference = "Stop"

$required = @(
  "AGENTS.md",
  "docs/learning-path.md",
  ".agents/skills/codex-config-review/SKILL.md",
  ".agents/skills/codex-interactive-tutor/SKILL.md",
  ".codex/agents/pr-explorer.toml",
  ".codex/hooks.json",
  ".codex/rules/default.rules"
)

$missing = @()
foreach ($path in $required) {
  if (-not (Test-Path $path)) {
    $missing += $path
  }
}

if ($missing.Count -gt 0) {
  Write-Error ("Missing required files: " + ($missing -join ", "))
}

Get-Content ".codex/hooks.json" -Raw | ConvertFrom-Json | Out-Null
Write-Output "Codex layout looks complete."
