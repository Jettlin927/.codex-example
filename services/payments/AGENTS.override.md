# services/payments/AGENTS.override.md

## Payments Service Rules

- Treat payment examples as high-risk, even when data is fake.
- Do not rotate keys, change billing logic, or run migration commands without explicit approval.
- Prefer read-only inspection commands before any edit.

This override is intentionally stricter than the root `AGENTS.md`.
