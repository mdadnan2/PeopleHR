# Top-level Authorizations — verified navigation

```mermaid
flowchart LR
    A[Authenticated Employee session] --> B[Primary navigation]
    B --> C[Top-level Authorizations active]
    C --> D[Leave & Other Event]
    C --> E[Timesheet]
    C --> F[Timesheet - Week View]
    C --> G[Logbook]
    C --> H[Expenses]
```

**Evidence:** `FYHBA-TAUTH-001` and `FYHBA-TAUTH-002`.

This diagram shows verified navigation only. It does not represent
authorization decisions, approval lifecycles, attendance calculations,
expense processes, APIs, or database relationships.
