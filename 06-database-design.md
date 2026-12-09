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

## Me → Contacts data concepts

**OBSERVED UI concepts only:** current and permanent address fields; Work
Phone, Mobile, Personal Mobile Number, and Personal Email; additional
contact-form controls whose labels were not safely transcribed; and a
Family / Emergency Contacts section. No values are recorded. The displayed
sections do not establish data ownership, relationships, keys, or persistence.

**PROPOSED replacement design, not the original schema:** an employee-owned
`EmployeeContact` concept may represent separately permissioned contact
details and relationship metadata. Confirm ownership, relationship categories,
emergency designation, effective dating, retention, access, and audit
requirements before defining fields or relationships. Do not create an
emergency-contact relationship or cardinality from the section heading alone.

## Me → Skills data concepts

**OBSERVED UI concepts only:** a Personal Skills subsection and a visible
Team Skills tab. Skill names, categories, proficiency values, relationships,
and data ownership are not recorded or established.

**PROPOSED replacement design, not the original schema:** an `EmployeeSkill`
concept may associate an employee with approved skill information. Define
attributes, categories, proficiency/experience measures, source, history,
visibility, and audit requirements only after stakeholder and authorization
decisions. Do not infer the original schema or Team Skills data scope from the
visible tab.

## Me → Salary Details data concepts

**OBSERVED UI concept only:** a Salary Details navigation destination was
opened. No salary-specific field labels, values, relationships, or data
ownership were safely established. The original schema remains **UNKNOWN**.

No replacement entity or attributes are proposed from this limited evidence.
Any future compensation/payroll model must be explicitly **PROPOSED** and
requires approved field definitions, ownership, access, retention, history,
and audit requirements.

## Me → Planner data concepts

**OBSERVED UI structure only:** the Me → Planner view contains two HTML
tables. Their cell contents, labels, and relationships were not inspected.
No original event, task, leave, or calendar data model is established.

The original schema and data ownership remain **UNKNOWN**. No replacement
entity or relationship is proposed from this limited structural evidence.

## Me → Expenses data concepts

No expense fields, values, transaction relationships, or data ownership were
established by the privacy-safe inspection. The original database schema is
**UNKNOWN**. No replacement entity or attributes are proposed from the
available evidence.

## Me → Documents data concepts

No document fields, metadata, record relationships, or data ownership were
established by the privacy-safe inspection. The original database schema is
**UNKNOWN**. No replacement entity or attributes are proposed from the
available evidence.

## Top-level Planner data concepts

No calendar fields, event/task records, relationships, or data ownership were
established by the privacy-safe inspection. The original database schema is
**UNKNOWN**. No replacement entity or attributes are proposed from the
available evidence.

## Top-level Thanks data concepts

No appreciation fields, post or comment relationships, or data ownership
were established by the privacy-safe inspection. The original database
schema is **UNKNOWN**. No replacement entity or attributes are proposed
from the available evidence.

## Me → Thanks data concepts

No appreciation content, fields, record relationships, or data ownership were
established by the privacy-safe inspection. The original database schema is
**UNKNOWN**. No replacement entity or attributes are proposed from the
available evidence.

## Me → TDS Declaration data concepts

No tax declaration fields, financial values, proof metadata, record
relationships, or data ownership were established by the privacy-safe
inspection. The original database schema is **UNKNOWN**. No replacement tax
entity or attributes are proposed from the available evidence.

## Me → Salary Loan data concepts

No loan fields, financial values, document metadata, record relationships, or
data ownership were established by the privacy-safe inspection. The original
database schema is **UNKNOWN**. No replacement loan entity or attributes are
proposed from the available evidence.

## Top-level Documents data concepts

No document fields, metadata, record relationships, or data ownership were
established by the privacy-safe inspection. The original database schema is
**UNKNOWN**. No replacement entity or attributes are proposed from the
available evidence.

## Top-level Tasks data concepts

No task fields, records, relationships, or data ownership were established
by the privacy-safe inspection. The original database schema is **UNKNOWN**.
No replacement entity or attributes are proposed from the available evidence.
The seven visible subnavigation labels do not establish distinct entities,
fields, or task relationships.

## Top-level Authorizations data concepts

No Authorizations records, fields, relationships, or data ownership were
established by the privacy-safe inspection. The original schema is
**UNKNOWN**. The subnavigation labels do not establish separate entities or
relationships, and no replacement schema is proposed.

## Top-level News, Reports, Notifications, and Org Chart

No records, field values, relationships, data ownership, persistence model,
or original schema were established for these modules. Their structural
elements do not establish database entities or fields. No replacement
entities or attributes are proposed from the available evidence.
