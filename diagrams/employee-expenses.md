# Me → Expenses diagrams

This document represents only safe, verified navigation. Expense content,
transaction structure, and workflows were not inspected.

## Navigation — observed and verified

```mermaid
flowchart LR
    A[Authenticated Employee session] --> B[Select Me]
    B --> C[MyDetails page]
    C --> D[Select Me secondary Expenses]
    D --> E[Me Expenses link becomes active]
```

The separate Authorizations → Expenses destination was not opened. The URL
remained `MyDetails.aspx`.
**Evidence:** `FYHBA-MEX-001`, `FYHBA-MEX-002`.

## Data relationships and workflows

No safe data relationships or expense workflows were established. No claim,
approval, reimbursement, receipt, or create/edit/submit process is diagrammed.
