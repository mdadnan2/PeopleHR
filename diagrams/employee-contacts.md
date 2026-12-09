# Me → Contacts diagrams

These diagrams describe only the inspected Employee session. They do not
represent original-system APIs, database tables, permission rules, or
unobserved form actions.

## Navigation — observed and verified

```mermaid
flowchart LR
    A[Authenticated Employee session] --> B[Select Me]
    B --> C[MyDetails page]
    C --> D[Select Contacts]
    D --> E[Contacts navigation becomes active]
    E --> F[Read displayed Contacts structure]
```

Navigation was exercised through the authorized UI. The page URL remained
`MyDetails.aspx`; no Contacts-specific route was observed.
**Evidence:** `FYHBA-CON-001`, `FYHBA-CON-002`.

## Component relationships — observed containers

```mermaid
flowchart TD
    A[Portal shell] --> B[Primary navigation]
    A --> C[Employee summary area]
    C --> D[Me secondary navigation]
    C --> E[Contacts content]
    E --> F[Address fields]
    E --> G[Phone and email fields]
    E --> H[Family / Emergency Contacts section]
    H --> I[Add New link]
```

The page visibly groups address and phone/email fields and shows a Family /
Emergency Contacts heading with an Add New link. Contact values are omitted.
The heading does not establish an original data relationship or cardinality.
**Evidence:** `FYHBA-CON-002`.

## Data relationships and workflows

No original-system ERD is supported: contact ownership, relationship types,
keys, cardinality, and persistence remain **UNKNOWN**. The observed workflow
is limited to read-only navigation. Add, edit, save, delete, and validation
workflows are not drawn because none was activated or verified.
