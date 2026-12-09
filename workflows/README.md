# Workflows

## Me → Personal — observed and verified read-only navigation

```mermaid
flowchart LR
    A[Authenticated Employee session] --> B[Select Me]
    B --> C[MyDetails page]
    C --> D[Select Personal]
    D --> E[Personal view is active]
    E --> F[Read displayed field labels and controls]
```

**Evidence:** `FYHBA-PER-001` and `FYHBA-PER-002`. Navigation was exercised
through the authorized UI; the Personal view and field metadata were read.
No field was changed and no action was submitted.

**Not verified:** Any edit, save, photo upload, field validation, or
post-submission workflow. No proposed replacement workflow is drawn because
the production behavior and authorization rules are unknown.

Other workflows remain pending. Only directly observed steps are represented
as confirmed.

## Me → Contacts — observed and verified read-only navigation

```mermaid
flowchart LR
    A[Authenticated Employee session] --> B[Select Me]
    B --> C[MyDetails page]
    C --> D[Select Contacts]
    D --> E[Contacts navigation becomes active]
    E --> F[Read displayed Contacts structure]
```

**Evidence:** `FYHBA-CON-001` and `FYHBA-CON-002`. Navigation was exercised
through the authorized UI; the Contacts panel and its structural metadata
were read without recording values.

**Not verified:** Any edit, save, add, delete, upload, relationship, or
validation workflow. No control other than normal navigation was activated.
