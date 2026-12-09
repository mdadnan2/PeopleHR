# Me → Personal diagrams

All diagrams describe only the inspected Employee session. They do not
represent original-system APIs, database tables, permission rules, or
unobserved form actions.

## Navigation — observed and verified

```mermaid
flowchart LR
    A[Authenticated Employee session] --> B[Select Me]
    B --> C[MyDetails page]
    C --> D[Select Personal]
    D --> E[Personal navigation becomes active]
    E --> F[Read Personal field panel]
```

The Me and Personal navigation steps were exercised through normal authorized
UI links; the Personal view was then read without changing data.
**Evidence:** `FYHBA-PER-001`, `FYHBA-PER-002`.

## Component relationships — observed containers, inferred field grouping

```mermaid
flowchart TD
    A[Portal shell] --> B[Primary navigation]
    A --> C[Me employee-summary area]
    C --> D[Me secondary navigation]
    C --> E[Personal content panel]
    E --> F[Personal and demographic field blocks]
    E --> G[Employment and organization field blocks]
    E --> H[Identity-number and name field blocks]
    E --> I[Photo-related control]
```

The portal shell, Me navigation, and Personal content panel are visible in the
rendered page/DOM. Field-group labels summarize the observed controls and are
not asserted to be separate original-system sections.
**Evidence:** `FYHBA-PER-002`.

## Data concepts — inferred from displayed fields, not an ERD

```mermaid
flowchart LR
    A[Employee profile context] --> B[Personal and demographic attributes]
    A --> C[Employment and organization attributes]
    A --> D[National-identity attributes]
    A --> E[Reports to and Additional Reports To fields]
    A --> F[Employee photo control]
```

The page presents these labels in one employee context. This supports only a
conceptual view relationship; data ownership, keys, persistence, cardinality,
and entity boundaries are **UNKNOWN**. Any replacement entities are marked
**PROPOSED** in [database design](../06-database-design.md).
**Evidence:** `FYHBA-PER-002`.

## User workflows

Only the read-only navigation path above is observed and verified. Edit/save,
photo upload, and validation workflows are not drawn because no such action
was performed and their behavior is unknown. No proposed replacement workflow
is asserted.
