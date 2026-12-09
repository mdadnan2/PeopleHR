# People HR Analysis

## Purpose

Read-only functional and technical discovery of the authenticated People HR
portal, to inform a separately proposed HRMS implementation.

## Safety and evidence rules

- Production inspection is strictly read-only.
- Do not activate actions that submit, save, approve, reject, upload, download,
  or alter filters, settings, attendance, or records.
- Label findings `OBSERVED`, `INFERRED`, or `UNKNOWN`.
- Do not record employee names, contact details, salary or expense values,
  transaction details, or other personal information. Raw browser snapshots
  may contain such data and must remain local and access-restricted.
- Proposed designs describe the replacement HRMS, not the original portal.

## Progress

Dashboard, Me → Personal, Me → Contacts, Me → Skills, Me → Salary Details,
Me → Planner, Me → Expenses, Me → Documents, Me → Thanks, Me → TDS
Declaration, Me → Salary Loan, top-level Documents, Thanks, Planner, Tasks,
Authorizations, News, Reports, Notifications, and Org Chart are documented
from read-only inspection.
Top-level Documents, Thanks, and Planner are separate from their respective
Me subsections. Top-level Tasks is distinct from task-related references in
Planner, Me, and Authorizations. The seven visible Tasks subnavigation
destinations are documented structurally; their task semantics remain
unknown. Top-level Authorizations and its five visible submodules are
documented structurally; record content, permissions, and operational
behavior remain unknown. Remaining coverage is tracked in the
[01-discovery-register.md](./01-discovery-register.md) and will be documented
incrementally.

## Documents

- [Project overview](./00-project-overview.md)
- [Discovery register](./01-discovery-register.md)
- [Functional requirements](./02-functional-requirements.md)
- [Business rules](./03-business-rules.md)
- [RBAC matrix](./04-rbac-matrix.md)
- [System architecture](./05-system-architecture.md)
- [Database design](./06-database-design.md)
- [API specification](./07-api-specification.md)
- [Open questions](./08-open-questions.md)
- [Dashboard module](./modules/dashboard.md)
- [Me → Personal module](./modules/employee-personal.md)
- [Me → Contacts module](./modules/employee-contacts.md)
- [Me → Skills module](./modules/employee-skills.md)
- [Me → Salary Details module](./modules/employee-salary-details.md)
- [Me → Planner module](./modules/employee-planner.md)
- [Top-level Planner module](./modules/top-level-planner.md)
- [Top-level Tasks module](./modules/top-level-tasks.md)
- [Top-level Authorizations module](./modules/top-level-authorizations.md)
- [Top-level News module](./modules/top-level-news.md)
- [Top-level Reports module](./modules/top-level-reports.md)
- [Top-level Notifications module](./modules/top-level-notifications.md)
- [Top-level Org Chart module](./modules/top-level-org-chart.md)
- [Me → Expenses module](./modules/employee-expenses.md)
- [Me → Documents module](./modules/employee-documents.md)
- [Top-level Documents module](./modules/top-level-documents.md)
- [Me → Thanks module](./modules/employee-thanks.md)
- [Top-level Thanks module](./modules/top-level-thanks.md)
- [Me → TDS Declaration module](./modules/employee-tds-declaration.md)
- [Me → Salary Loan module](./modules/employee-salary-loan.md)
- [Evidence register](./evidence/evidence-register.md)
