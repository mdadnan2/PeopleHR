# Me → Skills diagrams

These diagrams describe only the inspected Employee session. They do not
represent original-system APIs, database tables, permission rules, or
unobserved skill actions.

## Navigation — observed and verified

```mermaid
flowchart LR
    A[Authenticated Employee session] --> B[Select Me]
    B --> C[MyDetails page]
    C --> D[Select Skills]
    D --> E[Skills navigation becomes active]
    E --> F[Personal Skills subsection is active]
```

Navigation was exercised through the authorized UI. The Team Skills tab was
visible but not opened; the URL remained `MyDetails.aspx`.
**Evidence:** `FYHBA-SKL-001`, `FYHBA-SKL-002`.

## Component relationships — observed navigation hierarchy

```mermaid
flowchart TD
    A[Portal shell] --> B[Primary navigation]
    A --> C[Me secondary navigation]
    C --> D[Skills]
    D --> E[Personal Skills subsection]
    D --> F[Team Skills tab visible; not opened]
    E --> G[Skills content form]
    G --> H[Three text inputs]
    G --> I[Select link]
    G --> J[Two icon-only links]
```

Only the tab labels and control structure are represented. Skill values,
categories, relationships, and permissions are not inferred.
**Evidence:** `FYHBA-SKL-002`.

## Data relationships and workflows

No original-system data relationship or ERD is supported by this inspection.
The observed workflow is limited to read-only navigation. Add, edit, delete,
save, proficiency, and validation workflows are not drawn because none was
verified.
