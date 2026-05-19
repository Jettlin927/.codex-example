$ErrorActionPreference = "Stop"

$stdin = [Console]::In.ReadToEnd()
if ([string]::IsNullOrWhiteSpace($stdin)) {
  return
}

try {
  $event = $stdin | ConvertFrom-Json
} catch {
  Write-Output "Codex repo context: AGENTS.md, .agents/skills, .codex/hooks, and .codex/rules are available in this workspace."
  return
}

$cwd = if ($event.cwd) { $event.cwd } else { (Get-Location).Path }
$message = "Workspace context is active for $cwd. Prefer AGENTS.md for stable rules, skills for task workflows, hooks for deterministic checks, and rules for command approvals."

$output = @{
  hookSpecificOutput = @{
    hookEventName = "SessionStart"
    additionalContext = $message
  }
}

$output | ConvertTo-Json -Depth 5
