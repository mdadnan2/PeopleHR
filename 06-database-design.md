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

## Me → Personal data concepts

**OBSERVED UI concepts only:** the Personal view labels personal names and
contact information, gender, birth/marriage information, a photo, employment
dates, reporting relationships, job/grade/company/location/department,
employee identifier, nationality/employment type, contract status, and
Aadhar/PAN identifiers with corresponding name fields. No production values
are recorded.

**PROPOSED replacement design, not the original schema:**

- `EmployeePersonalProfile`: employee-linked personal/contact and
  demographic attributes, with field-level privacy and history decisions
  still required.
- `EmploymentAssignment`: proposed owner for company, location, department,
  job/grade, employment type, service dates, and contract status; authoritative
  ownership is UNKNOWN.
- `EmployeeReportingRelation`: proposed representation for Reports to and
  Additional Reports To; cardinality, effective dating, and whether these are
  manager or organizational relationships are UNKNOWN.
- Sensitive national identifiers and employee photos should be modeled or
  stored with explicit access, encryption, retention, and audit decisions;
  exact storage design is PROPOSED and not inferred from the UI.

These are replacement concepts only. No original data ownership, keys,
relationships, persistence, or update model was observed.

## Prisma

Prisma models are deferred until module discovery and shared entity rules are
documented. Do not infer the original schema from the proposed concepts above.
