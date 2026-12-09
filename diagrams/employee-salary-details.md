# Me → Salary Details diagrams

These diagrams represent only the verified navigation in the inspected
Employee session. Sensitive page content, financial sections, and original
data relationships are not represented.

## Navigation — observed and verified

```mermaid
flowchart LR
    A[Authenticated Employee session] --> B[Select Me]
    B --> C[MyDetails page]
    C --> D[Select Salary Details]
    D --> E[Salary Details navigation becomes current]
```

The route remained `MyDetails.aspx`. Page headings and non-navigation link
labels were withheld because they could expose financial or personal data.
**Evidence:** `FYHBA-SAL-001`, `FYHBA-SAL-002`.

## Component relationships and workflows

No salary-specific component hierarchy or section relationship could be
established without transcribing potentially sensitive text. No original
data relationship, ERD, salary calculation, payslip, edit, or approval
workflow is supported by this inspection.
