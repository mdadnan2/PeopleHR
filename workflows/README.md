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

## Me → Skills — observed and verified read-only navigation

```mermaid
flowchart LR
    A[Authenticated Employee session] --> B[Select Me]
    B --> C[MyDetails page]
    C --> D[Select Skills]
    D --> E[Skills navigation becomes active]
    E --> F[Personal Skills subsection is active]
    F --> G[Inspect visible Skills structure without recording values]
```

**Evidence:** `FYHBA-SKL-001` and `FYHBA-SKL-002`. The Skills navigation and
Personal Skills subsection were observed in the Employee session. Team Skills
was not opened.

**Not verified:** Any skill data change, add/edit/delete, save, proficiency,
or validation workflow. No action other than normal navigation was activated.

## Me → Salary Details — verified read-only navigation

```mermaid
flowchart LR
    A[Authenticated Employee session] --> B[Select Me]
    B --> C[MyDetails page]
    C --> D[Select Salary Details]
    D --> E[Salary Details navigation becomes current]
    E --> F[Inspect value-free structural metadata only]
```

**Evidence:** `FYHBA-SAL-001` and `FYHBA-SAL-002`. Navigation was exercised
through the authorized UI. The URL remained `MyDetails.aspx`; sensitive
headings, values, and unapproved link labels were not transcribed.

**Not verified:** Any salary calculation, payroll-document access, edit,
tax/declaration, save, validation, or approval workflow. No financial action
or content link was activated.

## Me → Planner — verified read-only navigation

```mermaid
flowchart LR
    A[Authenticated Employee session] --> B[Select Me]
    B --> C[MyDetails page]
    C --> D[Select Me secondary Planner]
    D --> E[Planner subsection becomes current]
    E --> F[Inspect structure without reading calendar cell content]
```

**Evidence:** `FYHBA-MPL-001` and `FYHBA-MPL-002`. The Me secondary
navigation link was selected; the separate top-level Planner destination was
not opened. The URL remained `MyDetails.aspx`.

**Not verified:** Any event/task content, filter, date/view navigation,
create/edit/delete action, or calendar workflow. No calendar control or
content link was activated.

## Me → Expenses — verified read-only navigation

```mermaid
flowchart LR
    A[Authenticated Employee session] --> B[Select Me]
    B --> C[MyDetails page]
    C --> D[Select Me secondary Expenses]
    D --> E[Expenses navigation becomes active]
    E --> F[Inspect structure without reading financial content]
```

**Evidence:** `FYHBA-MEX-001` and `FYHBA-MEX-002`. The Me secondary
navigation Expenses link was selected; the separate Authorizations → Expenses
area was not opened. The URL remained `MyDetails.aspx`.

**Not verified:** Any transaction content, filter, document access,
create/edit/submit/cancel/approve action, validation, or expense workflow. No
control other than normal navigation was activated.

## Me → Documents — verified read-only navigation

```mermaid
flowchart LR
    A[Authenticated Employee session] --> B[Select Me]
    B --> C[MyDetails page]
    C --> D[Select Me secondary Documents]
    D --> E[Documents navigation becomes active]
    E --> F[Inspect structure without reading document information]
```

**Evidence:** `FYHBA-MDO-001` and `FYHBA-MDO-002`. The Me secondary
navigation Documents link was selected; the separate top-level Documents
section was not opened. The URL remained `MyDetails.aspx`.

**Not verified:** Any document content, metadata, category, file format,
upload/download/preview/print/edit/delete/share action, validation, or
document workflow. No document link or control was activated.

## Me → Thanks — verified read-only navigation

```mermaid
flowchart LR
    A[Authenticated Employee session] --> B[Me primary navigation]
    B --> C[Select Me secondary-navigation Thanks]
    C --> D[Thanks link becomes active]
```

**Evidence:** `FYHBA-MTH-001` and `FYHBA-MTH-002`. The separate top-level
Thanks destination was not opened. No appreciation post or comment was
opened, and no content-level action was activated.

**Not verified:** Any content, posting, commenting, reaction, moderation,
notification, permission, or other Thanks workflow.

## Me → TDS Declaration — verified read-only navigation

```mermaid
flowchart LR
    A[Authenticated Employee session] --> B[Me primary navigation]
    B --> C[Select Me secondary-navigation TDS Declaration]
    C --> D[TDS Declaration link becomes active]
```

**Evidence:** `FYHBA-TDS-001` and `FYHBA-TDS-002`. Only the Me secondary
navigation item was selected. No declaration or proof was opened; no
tax-related control was activated.

**Not verified:** Any declaration, tax calculation, proof, validation,
submission, confirmation, or approval workflow.

## Me → Salary Loan — verified read-only navigation

```mermaid
flowchart LR
    A[Authenticated Employee session] --> B[Me primary navigation]
    B --> C[Select Me secondary-navigation Salary Loan]
    C --> D[Salary Loan link becomes active]
```

**Evidence:** `FYHBA-SLOAN-001` and `FYHBA-SLOAN-002`. Only the Me secondary
navigation item was selected. No loan record, repayment entry, or document
was opened; no financial or data-changing control was activated.

**Not verified:** Any loan application, approval, disbursement, repayment,
deduction, document, or other financial workflow.

## Top-level Documents — verified read-only navigation

```mermaid
flowchart LR
    A[Authenticated Employee session] --> B[Top-level primary navigation]
    B --> C[Select Documents]
    C --> D[Top-level Documents becomes active]
```

**Evidence:** `FYHBA-TDOC-001` and `FYHBA-TDOC-002`. The primary-navigation
Documents item was selected. Me → Documents is a separate destination and
was not selected during this inspection. No document or attachment was
opened, and no document action was activated.

**Not verified:** Any document content, metadata, access scope, upload,
download, preview, print, export, sharing, approval, retention, or storage
workflow.

## Top-level Thanks — verified read-only navigation

```mermaid
flowchart LR
    A[Authenticated Employee session] --> B[Top-level primary navigation]
    B --> C[Select Thanks]
    C --> D[Top-level Thanks becomes active]
```

**Evidence:** `FYHBA-TTHANK-001` and `FYHBA-TTHANK-002`. Only the primary
navigation Thanks item was selected. Me → Thanks is a separate destination.
No post, comment, or profile was opened, and no content-level action was
activated.

**Not verified:** Any appreciation content, posting, commenting, reaction,
sharing, moderation, notification, or other interaction workflow.

## Top-level Planner — verified read-only navigation

```mermaid
flowchart LR
    A[Authenticated Employee session] --> B[Top-level primary navigation]
    B --> C[Select Planner]
    C --> D[Top-level Planner becomes active]
```

**Evidence:** `FYHBA-TPLAN-001` and `FYHBA-TPLAN-002`. Only the primary
navigation Planner item was selected. Me → Planner is a separate
destination. No calendar cell, event/task entry, or content-level control
was inspected or activated.

**Not verified:** Any calendar view, date navigation, filtering,
event/task/leave workflow, scheduling, approval, or synchronization behavior.

## Top-level Tasks — verified read-only navigation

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

**Evidence:** `FYHBA-TTASK-001`, `FYHBA-TTASK-002`, and `FYHBA-TTASK-003`.
Each visible Tasks subnavigation item was selected and verified active.
Task-related references in Planner, Me, and Authorizations are separate. No
task record or content-level control was inspected or activated.

**Not verified:** Any task title or description, assignment, status change,
completion, filtering, notification, approval, or other task workflow.

## Top-level Authorizations — verified navigation only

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

**Evidence:** `FYHBA-TAUTH-001` and `FYHBA-TAUTH-002`. The five visible
submodules were selected and verified active. No record, filter, approval,
timesheet, logbook, or expense action was activated.

**Not verified:** Record contents, authorization rules, calculations,
approval routing, and all operational workflows.

## Top-level News — verified navigation only

The [Top-level News module](../modules/top-level-news.md) documents the
verified primary-navigation path only. No article, post, or content-level
action was opened or activated.

## Top-level Reports — verified navigation only

The [Top-level Reports module](../modules/top-level-reports.md) documents
the verified primary-navigation path and safe aggregate catalog structure.
No report was opened, previewed, generated, or executed.

## Top-level Notifications — verified navigation only

The [Top-level Notifications module](../modules/top-level-notifications.md)
documents the verified primary-navigation path and aggregate structure only.
No notification message or record was opened or acted on.

## Top-level Org Chart — verified navigation only

The [Top-level Org Chart module](../modules/top-level-org-chart.md)
documents the verified primary-navigation path and safe control-panel
structure only. No chart node or employee information was inspected.
