# Top-level Tasks navigation

```mermaid
flowchart LR
    A[Authenticated Employee session] --> B[Top-level primary navigation]
    B --> C[Top-level Tasks becomes active]
    C --> D[My Tasks]
    C --> E[Overdue]
    C --> F[New]
    C --> G[Due Today]
    C --> H[Upcoming]
    C --> I[Completed]
    C --> J[All Tasks]
```

**Evidence:** `FYHBA-TTASK-001`, `FYHBA-TTASK-002`, and
`FYHBA-TTASK-003`.

This diagram shows only verified navigation. It does not represent task
content, submodule semantics, workflows, or task-related references in
Planner, Me, or Authorizations.
