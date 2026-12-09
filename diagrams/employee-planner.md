# Me → Planner diagrams

This document represents only safe, verified navigation. The visible table
structure is not given semantic calendar meaning because its labels and cell
contents were not inspected.

## Navigation — observed and verified

```mermaid
flowchart LR
    A[Authenticated Employee session] --> B[Select Me]
    B --> C[MyDetails page]
    C --> D[Select Me secondary Planner]
    D --> E[Me Planner link becomes current]
```

The Me secondary Planner link is distinct from the separate top-level Planner
link, which was not opened. The URL remained `MyDetails.aspx`.
**Evidence:** `FYHBA-MPL-001`, `FYHBA-MPL-002`.

## Calendar relationships and workflows

No safe component or data relationships are established by the table
structure alone. No event/task, leave, recurrence, notification, or
create/edit/delete workflow is diagrammed because none was verified.
