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

$dangerous = @(
  "git reset --hard",
  "Remove-Item -Recurse",
  "rm -rf",
  "del /s",
  "format ",
  "Set-ExecutionPolicy"
)

foreach ($pattern in $dangerous) {
  if ($command -like "*$pattern*") {
    @{
      systemMessage = "High-risk command detected: '$pattern'. Confirm intent, create a backup when needed, and prefer a narrower command."
    } | ConvertTo-Json -Depth 3
    return
  }
}
