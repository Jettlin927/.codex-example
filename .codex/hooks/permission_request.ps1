$ErrorActionPreference = "Stop"

$stdin = [Console]::In.ReadToEnd()
if ([string]::IsNullOrWhiteSpace($stdin)) {
  return
}

try {
  $event = $stdin | ConvertFrom-Json
} catch {
  return
}

$command = ""
if ($event.tool_input -and $event.tool_input.command) {
  $command = [string]$event.tool_input.command
}

if ($command -match "npm install|bun add|pnpm add|pip install") {
  @{
    systemMessage = "Dependency installation changes machine or repo state. Mention the package name, reason, and whether lockfiles will change before approval."
  } | ConvertTo-Json -Depth 3
  return
}

if ($command -match "gh pr merge|git push --force") {
  @{
    systemMessage = "Remote-changing command requested. Verify branch, target remote, and uncommitted work before approval."
  } | ConvertTo-Json -Depth 3
}
