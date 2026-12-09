# Business Rules

## Dashboard

### Confirmed observations

| Rule ID | Classification | Supported rule | Evidence |
|---|---|---|---|
| DASH-BR-001 | OBSERVED | The dashboard labels separate total work time, total break time, and individual time entries. | DASH-OBS-003 |
| DASH-BR-002 | OBSERVED | Leave/event summaries distinguish leave categories and display booked/remaining balance concepts. | DASH-OBS-005 |

### Calculations

- **OBSERVED:** Working-hours and on-time-arrival summaries are displayed.
- **UNKNOWN:** Their source data, formulas, date range, rounding, eligibility,
  and treatment of missing or corrected entries are not established.
- **UNKNOWN:** Leave and other-event balance accrual and booking rules are not
  established by the Dashboard view.

### Assumptions

No assumptions are recorded as business rules. Any replacement behavior must
be confirmed with stakeholders or documented from a safe test environment.

## Me → Personal

No Personal-domain business or validation rule was confirmed. The following
is a directly observed presentation convention only; it must not be treated as
proof of required-field validation.

| Rule ID | Rule description | Evidence | Scope | Exceptions | Verification status |
|---|---|---|---|---|---|
| PER-BR-001 | The visible labels for First Name, Last Name, Job Role, Company, Location, Department, and Employment Type include an asterisk. | `FYHBA-PER-002` | Personal UI label presentation only. | No other starred field label was observed in the inspected field list. | FYHBA-OBSERVED marker; whether it means mandatory input or is enforced is UNKNOWN. |

**Confirmed policy rules:** None. No field validation, conditional behavior,
calculation, save, or approval rule was exercised or established.

## Me → Contacts

No Contacts-domain or validation business rule was confirmed. Visible address
and contact labels, read-only DOM properties, and the Family / Emergency
Contacts heading are UI observations only. Requiredness, validation,
uniqueness, relationship categories, and save behavior remain **UNKNOWN**.

## Me → Skills

No Skills-domain or validation business rule was confirmed. The Personal
Skills/Team Skills tabs and visible control states are UI observations only.
Skill categories, proficiency calculations, requiredness, rating rules,
validation, approval, and save behavior remain **UNKNOWN**.

## Me → Salary Details

No salary, payroll, tax, payment, calculation, requiredness, validation,
approval, or retention business rule was confirmed. The Salary Details
navigation state and sanitized DOM control metadata are UI observations only.

## Me → Planner

No Planner-specific business rule was confirmed. Calendar date organization,
event/task classification, leave rules, recurrence, notifications,
permissions, and action behavior remain **UNKNOWN**. The previously recorded
Office, Absence, Earned Leaves, and Late filters belong to the separate
top-level Planner observation and are not attributed to Me → Planner.

## Me → Expenses

No Expenses-domain or validation business rule was confirmed. Expense
categories, transaction lifecycle, approvals, reimbursement, currencies,
limits, required fields or attachments, and validation remain **UNKNOWN**.
No expense values or transaction contents were read.

## Me → Documents

No document-domain or validation business rule was confirmed. Document types,
categories, file formats, requiredness, access, approval, retention, and
deletion rules remain **UNKNOWN**. No document names, metadata, or contents
were inspected.

## Me → TDS Declaration

No tax-domain or validation business rule was confirmed. Tax calculations,
declarations, proof requirements, financial-year rules, and validation remain
**UNKNOWN**. No tax values, declaration options, or proof information were
inspected.

## Me → Salary Loan

No loan-domain or validation business rule was confirmed. Loan eligibility,
terms, interest, repayment, salary deductions, required documents, and
validation remain **UNKNOWN**. No loan or financial values were inspected.

## Top-level Documents

No document-domain or validation business rule was confirmed. Document
types, categories, access, sharing, approval, retention, and deletion rules
remain **UNKNOWN**. No document content or metadata was inspected.

## Top-level Thanks

No appreciation-domain or validation business rule was confirmed.
Categories, posting, commenting, reactions, moderation, notifications,
content lifecycle, and retention remain **UNKNOWN**. No appreciation content
was inspected.

## Top-level Planner

No Planner-specific or validation business rule was confirmed. Calendar
periods, date organization, event/task classification, leave, recurrence,
notifications, and persistence remain **UNKNOWN**. No calendar content was
inspected.

## Top-level Tasks

No Tasks-specific or validation business rule was confirmed. Task categories,
assignment, status, priority, due dates, notifications, completion, and
persistence remain **UNKNOWN**. No task content or task-related control was
inspected or activated.

The seven verified subnavigation labels do not establish task membership,
overdue/date calculations, category meanings, completion semantics, or any
other business rule. Those semantics remain **UNKNOWN**.

## Top-level Authorizations

No Authorizations-specific approval, leave, attendance, timesheet, logbook,
expense, calculation, eligibility, or validation rule was verified. The
visible subnavigation labels do not establish record status, date rules,
approval routing, reimbursement, or any other business rule. These remain
**UNKNOWN**.

## Top-level News

No News-specific publication, visibility, moderation, categorization,
retention, or validation rule was verified. The page structure and primary
navigation do not establish content behavior; these rules remain
**UNKNOWN**.

## Top-level Reports

No report eligibility, data-scope, calculation, filtering, generation,
export, or authorization rule was verified. Catalog structure does not
establish report behavior; all such rules remain **UNKNOWN**.

## Top-level Notifications

No delivery, ordering, read/unread, dismissal, deletion, retention, or
validation rule was verified. The table/list structure does not establish
notification lifecycle behavior; all such rules remain **UNKNOWN**.

## Top-level Org Chart

No hierarchy, reporting, search, filter, future-starter, orientation, PDF,
zoom, or validation rule was verified. Visible controls do not establish
their effects; all such rules remain **UNKNOWN**.
