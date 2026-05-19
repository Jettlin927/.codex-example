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

$raw = $event.tool_input | ConvertTo-Json -Depth 20 -Compress
$sensitivePaths = @(
  ".env",
  "secrets",
  "private-key",
  "credentials"
)

foreach ($path in $sensitivePaths) {
  if ($raw -like "*$path*") {
    @{
      systemMessage = "Possible sensitive edit target detected: '$path'. Keep secrets out of repo files and use placeholders in examples."
    } | ConvertTo-Json -Depth 3
    return
  }
}
