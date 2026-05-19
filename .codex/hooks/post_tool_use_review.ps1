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

$raw = $event | ConvertTo-Json -Depth 20 -Compress

if ($raw -match "Permission denied|Access is denied|Unauthorized|Forbidden") {
  @{
    systemMessage = "Tool output suggests an auth or permission failure. Do not infer success from partial output; re-check the exact failing command."
  } | ConvertTo-Json -Depth 3
  return
}

if ($raw -match "Merge conflict|CONFLICT") {
  @{
    systemMessage = "Merge conflict detected. Preserve local edits and inspect conflicted files before resolving."
  } | ConvertTo-Json -Depth 3
}
