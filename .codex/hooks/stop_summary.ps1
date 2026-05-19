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

if ($event.cwd) {
  @{
    systemMessage = "Before final response, mention changed files and verification status for work done in $($event.cwd)."
  } | ConvertTo-Json -Depth 3
}
