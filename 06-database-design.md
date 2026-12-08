# Database Design

## Status

The original People HR schema is **UNKNOWN**. No production database was
queried. All future schema artifacts in this document are proposals for the
replacement HRMS.

## Dashboard conceptual entities

**PROPOSED, not observed original schema:**

- `Employee`: `id` primary key; profile attributes subject to privacy and
  access policy.
- `AttendanceEntry`: `id` primary key; `employeeId` foreign key; entry type,
  timestamp, and source metadata.
- `WorkSummary`: `id` primary key; `employeeId` foreign key; period and
  calculated work/break totals.
- `LeaveBalance`: `id` primary key; `employeeId` foreign key; leave category,
  period, booked amount, and remaining amount.
- `LeaveRequest`: `id` primary key; employee and approver foreign keys;
  requested period and workflow state (state model remains to be confirmed).
- `Holiday`: `id` primary key; date, calendar, and display label.

Relationships and indexes must be validated during the broader domain design.
In particular, no original keys, constraints, or status values have been
observed.

## Prisma

Prisma models are deferred until module discovery and shared entity rules are
documented. Do not infer the original schema from the proposed concepts above.
