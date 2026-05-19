export function describeCodexAsset(kind: string): string {
  const labels: Record<string, string> = {
    agents: "Persistent repository instructions",
    skills: "Task-specific reusable workflows",
    hooks: "Deterministic lifecycle scripts",
    rules: "Command approval policies",
  };

  return labels[kind] ?? "Unknown Codex asset";
}
