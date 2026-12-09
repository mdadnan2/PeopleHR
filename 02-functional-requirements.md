# Functional Requirements

Dashboard requirements are based on visible page content only. Priority is a
proposed replacement-project priority, not an observed People HR setting.

| Requirement ID | Description | Priority | Evidence | Status |
|---|---|---|---|---|
| DASH-FR-001 | The replacement dashboard shall be reachable from the primary application navigation. | P1 (proposed) | DASH-OBS-001 | OBSERVED navigation; replacement behavior proposed. |
| DASH-FR-002 | The dashboard shall display a signed-in employee summary and available profile attributes without exposing unrelated employees' private data. | P1 (proposed) | DASH-OBS-002 | OBSERVED display; access policy UNKNOWN. |
| DASH-FR-003 | The dashboard shall display attendance totals and today's time-entry summary when available. | P1 (proposed) | DASH-OBS-003 | OBSERVED display; calculation rules UNKNOWN. |
| DASH-FR-004 | The dashboard shall display work-hours and on-time-arrival summary panels when data is available. | P2 (proposed) | DASH-OBS-004 | OBSERVED display; calculation rules UNKNOWN. |
| DASH-FR-005 | The dashboard shall display leave/event balance and team leave/approval summary areas when available to the user. | P1 (proposed) | DASH-OBS-005 | OBSERVED display; data access rules UNKNOWN. |
| DASH-FR-006 | The dashboard may expose attendance and event-request actions, but the replacement workflow must be specified and authorized before implementation. | P1 (proposed) | DASH-OBS-003, DASH-OBS-005, DASH-UNK-004 | INFERRED affordance; workflow UNKNOWN. |

## Me → Personal

Priority is a proposed replacement-project priority, not an observed portal setting. Classification describes the source status; proposed replacement behavior remains separate from original-system facts.

| Requirement ID | Requirement description | Source evidence ID | Classification | Priority and justification | Acceptance criteria | Dependencies | Open questions |
|---|---|---|---|---|---|---|---|
| PER-FR-001 | An authenticated Employee must be able to reach the Personal view through Me → Personal. | `FYHBA-PER-001`, `FYHBA-PER-002` | VERIFIED | P1 — core employee self-service navigation. | From the signed-in portal, selecting Me and then Personal displays the Personal view and marks Personal active. | Authentication and employee navigation. | Is this view available to other roles, and what is each role's data scope? |
| PER-FR-002 | The replacement Personal view should present the observed labeled personal, employment/organization, and identity-data categories without copying production values into documentation or test fixtures. | `FYHBA-PER-002` | FYHBA-OBSERVED | P1 — the module contains core and sensitive employee information. | A synthetic-data test confirms all documented field labels are represented; no live values are used. | Approved field ownership, privacy policy, and data model. | Which fields are required, optional, editable, or withheld by role? |
| PER-FR-003 | The replacement must enforce explicit field- and role-level authorization for sensitive Personal data; visible controls alone must not grant update permission. | `FYHBA-PER-002` | INFERRED | P1 — the view includes national identifiers and personal data. | Authorized and unauthorized test identities receive only the fields/actions specified by an approved access matrix; update requests without permission are rejected. | Approved RBAC and field-level privacy decisions. | Who may view or update each sensitive field? |
| PER-FR-004 | Replacement Personal controls should expose accessible names that correspond to their visible labels. | `FYHBA-PER-002` | INFERRED | P2 — the accessibility snapshot did not expose the Personal field controls. | Automated accessibility inspection finds an accessible name for each field/control matching its visible label or approved equivalent. | Accessible component design and validated field labels. | Is the snapshot omission caused by custom markup, hidden controls, or another accessibility-layer issue? |

The requirements above do not establish original-system update behavior or validation rules.

## Me → Contacts

Priority is a proposed replacement-project priority, not an observed portal setting. Classification describes the source status; proposed replacement behavior remains separate from original-system facts.

| Requirement ID | Requirement description | Source evidence ID | Classification | Priority and justification | Acceptance criteria | Dependencies | Open questions |
|---|---|---|---|---|---|---|---|
| CON-FR-001 | An authenticated Employee must be able to reach the Contacts view through Me → Contacts. | `FYHBA-CON-001`, `FYHBA-CON-002` | VERIFIED | P1 — core employee self-service navigation. | From the signed-in portal, selecting Me and then Contacts displays the Contacts view and marks Contacts active. | Authentication and employee navigation. | Does access guarantee the view is limited to the signed-in employee's own contact data? |
| CON-FR-002 | The replacement Contacts view should represent the observed address, phone/email, and Family / Emergency Contacts categories without copying production values into documentation or test fixtures. | `FYHBA-CON-002` | OBSERVED | P1 — contact details are sensitive employee data. | A synthetic-data test confirms the documented visible labels and categories are represented; no live values are used. | Approved field ownership, privacy policy, and data model. | What are the labels and meanings of the additional controls whose text was withheld? |
| CON-FR-003 | Replacement contact controls must expose accessible names and programmatic label associations for their visible field labels. | `FYHBA-CON-002` | INFERRED | P1 — no programmatic names were found for the inspected controls. | Automated accessibility inspection confirms each contact input has an accessible name and each visible field label is programmatically associated or has an approved equivalent. | Accessible component design and verified field labels. | What are the intended labels and keyboard interactions for each control? |

These requirements do not verify original-system save, edit, add, or validation behavior.

## Me → Skills

Priority is a proposed replacement-project priority, not an observed portal setting. Classification describes the source status; proposed replacement behavior remains separate from original-system facts.

| Requirement ID | Requirement description | Source evidence ID | Classification | Priority and justification | Acceptance criteria | Dependencies | Open questions |
|---|---|---|---|---|---|---|---|
| SKL-FR-001 | An authenticated Employee must be able to reach Skills through Me → Skills and see Personal Skills as the active subsection. | `FYHBA-SKL-001`, `FYHBA-SKL-002` | VERIFIED | P1 — core employee self-service navigation. | From the signed-in portal, selecting Me and then Skills displays the Skills view with Personal Skills active. | Authentication and employee navigation. | Does Employee access include any other Skills scope? |
| SKL-FR-002 | The replacement Skills view should represent the observed Personal Skills subsection without copying production skill values into documentation or test fixtures. | `FYHBA-SKL-002` | OBSERVED | P1 — employee skill data may be personal and employment-related. | A synthetic-data test confirms the documented safe labels and navigation are represented; no live values are used. | Approved Skills fields, privacy policy, and data model. | Which skill fields, categories, or indicators are intended? |
| SKL-FR-003 | Replacement Skills controls must expose accessible names and programmatic label associations. | `FYHBA-SKL-002` | INFERRED | P2 — none of the three visible text inputs had a programmatic name. | Automated accessibility inspection confirms each Skills input and action has an accessible name and each visible field label is associated or has an approved equivalent. | Accessible component design and verified field labels. | What are the intended names and keyboard interactions for each control? |

These requirements do not verify original-system skill editing, proficiency rules, or validation.

## Me → Salary Details

Priority is a proposed replacement-project priority, not an observed portal setting. Classification describes the source status; replacement safeguards remain proposals.

| Requirement ID | Requirement description | Source evidence ID | Classification | Priority and justification | Acceptance criteria | Dependencies | Open questions |
|---|---|---|---|---|---|---|---|
| SAL-FR-001 | An authenticated Employee must be able to reach the Salary Details view through Me → Salary Details. | `FYHBA-SAL-001`, `FYHBA-SAL-002` | VERIFIED | P1 — preserves observed employee navigation. | From the signed-in portal, selecting Me and then Salary Details displays the module with Salary Details current. | Authentication and employee navigation. | Does page access establish any permission to view individual financial fields? |
| SAL-FR-002 | PROPOSED replacement safeguard: Do not expose salary, payroll, tax, or payment data until field-level visibility and role authorization are explicitly approved. | `FYHBA-SAL-002` | INFERRED | P1 — financial and employment data is highly sensitive. | Given an approved field/role access matrix, tests confirm unauthorized roles and requests receive no protected fields; no unapproved field is returned. | Approved data inventory, privacy policy, and RBAC decisions. | Which data categories and roles are authorized? |

These requirements do not establish original-system salary visibility, editing, document access, or validation behavior.

## Me → Planner

Priority is a proposed replacement-project priority, not an observed portal setting. Classification describes the source status; replacement navigation recommendations remain proposals.

| Requirement ID | Requirement description | Source evidence ID | Classification | Priority and justification | Acceptance criteria | Dependencies | Open questions |
|---|---|---|---|---|---|---|---|
| MPL-FR-001 | An authenticated Employee must be able to reach Me → Planner through the Me secondary navigation. | `FYHBA-MPL-001`, `FYHBA-MPL-002` | VERIFIED | P1 — preserves observed employee navigation. | Selecting Me and then the secondary Planner link displays the view and marks that link current. | Authentication and employee navigation. | What view and calendar functions are intended? |
| MPL-FR-002 | PROPOSED replacement requirement: distinguish Me → Planner from the separate top-level Planner destination in navigation. | `FYHBA-MPL-002` | INFERRED | P2 — both destinations are visibly labelled Planner. | The replacement navigation makes the Me hierarchy and top-level Planner destination distinguishable without relying on an ambiguous duplicate label alone. | Approved navigation and information architecture. | Should the two Planner destinations remain separate in the replacement? |

These requirements do not establish original event, task, calendar, or filter behavior.

## Me → Expenses

Priority is a proposed replacement-project priority, not an observed portal setting. Classification separates verified navigation from replacement-only recommendations.

| Requirement ID | Requirement description | Source evidence ID | Classification | Priority and justification | Acceptance criteria | Dependencies | Open questions |
|---|---|---|---|---|---|---|---|
| MEX-FR-001 | An authenticated Employee must be able to reach the Expenses subsection through Me navigation. | `FYHBA-MEX-001`, `FYHBA-MEX-002` | VERIFIED | P1 — preserves observed employee navigation. | Selecting the Me Expenses secondary-navigation item marks it active while the URL remains `MyDetails.aspx`. | Authentication and employee navigation. | Does page access establish visibility of any financial data? |
| MEX-FR-002 | PROPOSED replacement safeguard: expose expense or reimbursement information only after the data inventory, privacy controls, and role-level authorization are explicitly approved. | `FYHBA-MEX-002` | PROPOSED | P1 — the production content was withheld because it may contain sensitive financial and personal information. | Tests using synthetic data confirm that only explicitly approved fields are returned to authorized roles; no live values are used. | Approved data inventory, privacy policy, and RBAC decisions. | Which data fields and roles, if any, are approved for the replacement view? |

No expense transaction or workflow requirements are established by this inspection.

## Me → Documents

Priority is a proposed replacement-project priority, not an observed portal setting. Classification separates verified navigation from replacement-only recommendations.

| Requirement ID | Requirement description | Source evidence ID | Classification | Priority and justification | Acceptance criteria | Dependencies | Open questions |
|---|---|---|---|---|---|---|---|
| MDO-FR-001 | An authenticated Employee must be able to reach the Documents subsection through Me navigation. | `FYHBA-MDO-001`, `FYHBA-MDO-002` | VERIFIED | P1 — preserves observed employee navigation. | Selecting the Me Documents secondary-navigation item marks it active while the URL remains `MyDetails.aspx`. | Authentication and employee navigation. | What content and access scope does this view provide? |
| MDO-FR-002 | PROPOSED replacement safeguard: make document metadata or content visible only under an explicitly approved data and role-access policy; do not use live production values in documentation or test fixtures. | `FYHBA-MDO-002` | PROPOSED | P1 — employee documents may contain highly sensitive information. | Synthetic-data tests confirm that only explicitly approved information is available to authorized roles; no live values are used. | Approved data inventory, privacy policy, and RBAC decisions. | Which document information and roles, if any, are approved for the replacement view? |

No document type, content, or operational workflow requirement is established by this inspection.

## Me → Thanks

Priority is a proposed replacement-project priority, not an observed portal setting. Classification separates verified navigation from replacement-only recommendations.

| Requirement ID | Requirement description | Source evidence ID | Classification | Priority and justification | Acceptance criteria | Dependencies | Open questions |
|---|---|---|---|---|---|---|---|
| MTH-FR-001 | An authenticated Employee must be able to reach the Thanks subsection through the Me secondary navigation. | `FYHBA-MTH-001`, `FYHBA-MTH-002` | VERIFIED | P1 — preserves observed employee navigation. | Selecting Me → Thanks marks that secondary-navigation item active while the URL remains `MyDetails.aspx`. | Authentication and employee navigation. | What content and access scope does this view provide? |
| MTH-FR-002 | PROPOSED replacement safeguard: expose appreciation or employee-related content only under an explicitly approved privacy and role-access policy; do not use live production content in documentation or test fixtures. | `FYHBA-MTH-002` | PROPOSED | P1 — the content may contain personal information. | Synthetic-data tests confirm that only explicitly approved information is available to authorized roles; no live values are used. | Approved data inventory, privacy policy, and RBAC decisions. | Which content and roles, if any, are approved for the replacement view? |

No appreciation content, posting, commenting, reaction, or other operational workflow requirement is established by this inspection.

## Top-level Authorizations

Priority is a proposed replacement-project priority, not an observed portal
setting. Classification describes verified navigation only; no operational
behavior is inferred.

| Requirement ID | Requirement description | Source evidence ID | Classification | Priority and justification | Acceptance criteria | Dependencies | Open questions |
|---|---|---|---|---|---|---|---|
| TAUTH-FR-001 | An authenticated Employee must be able to reach Top-level Authorizations through primary navigation. | `FYHBA-TAUTH-001`, `FYHBA-TAUTH-002` | VERIFIED | P1 — preserves observed Employee navigation. | Selecting the primary Authorizations item marks it active and reaches the observed Authorizations route. | Authentication and primary navigation. | What record content and data scope does the destination provide? |
| TAUTH-FR-002 | An authenticated Employee must be able to select each of the five observed Authorizations submodules. | `FYHBA-TAUTH-002` | VERIFIED | P1 — preserves observed subnavigation. | Selecting Leave & Other Event, Timesheet, Timesheet - Week View, Logbook, or Expenses marks that item active. | Authentication and Top-level Authorizations navigation. | What does each submodule include or mean? |

No request processing, approval, attendance, timesheet, logbook, or expense
workflow requirement is established by this inspection.

## Top-level News

Only the verified primary-navigation requirement is recorded. The P1
priority is a proposed replacement-project priority, not an observed portal
setting. News content and content-level actions were not tested.

| Requirement ID | Requirement description | Source evidence ID | Classification | Priority and justification | Acceptance criteria | Dependencies | Open questions |
|---|---|---|---|---|---|---|---|
| TNEWS-FR-001 | An authenticated Employee must be able to reach Top-level News through primary navigation. | `FYHBA-TNEWS-001`, `FYHBA-TNEWS-002` | VERIFIED | P1 — preserves observed Employee navigation only. | Selecting the primary News item marks it active and reaches the observed News route. | Authentication and primary navigation. | What page content, categories, and access scope are intended? |

## Top-level Reports

Priority is a proposed replacement-project priority, not an observed portal
setting. Classification describes verified navigation only.

| Requirement ID | Requirement description | Source evidence ID | Classification | Priority and justification | Acceptance criteria | Dependencies | Open questions |
|---|---|---|---|---|---|---|---|
| TREP-FR-001 | An authenticated Employee must be able to reach Top-level Reports through primary navigation. | `FYHBA-TREP-001`, `FYHBA-TREP-002` | VERIFIED | P1 — preserves observed Employee navigation only. | Selecting the primary Reports item marks it active and reaches the observed Reports route. | Authentication and primary navigation. | What do the catalog entries represent, and what access is authorized? |

No report listing, execution, or result requirement is verified.

## Top-level Notifications

Priority is a proposed replacement-project priority, not an observed portal
setting. Classification describes verified navigation only.

| Requirement ID | Requirement description | Source evidence ID | Classification | Priority and justification | Acceptance criteria | Dependencies | Open questions |
|---|---|---|---|---|---|---|---|
| TNOTIF-FR-001 | An authenticated Employee must be able to reach Top-level Notifications through primary navigation. | `FYHBA-TNOTIF-001`, `FYHBA-TNOTIF-002` | VERIFIED | P1 — preserves observed Employee navigation only. | Selecting the primary Notifications item marks it active and reaches the observed Notifications route. | Authentication and primary navigation. | What notification content and actions, if any, are authorized? |

No notification viewing, reading, dismissal, or deletion requirement is
verified.

## Top-level Org Chart

Priority is a proposed replacement-project priority, not an observed portal
setting. Classification describes verified navigation only.

| Requirement ID | Requirement description | Source evidence ID | Classification | Priority and justification | Acceptance criteria | Dependencies | Open questions |
|---|---|---|---|---|---|---|---|
| TORG-FR-001 | An authenticated Employee must be able to reach Top-level Org Chart through primary navigation. | `FYHBA-TORG-001`, `FYHBA-TORG-002` | VERIFIED | P1 — preserves observed Employee navigation only. | Selecting the primary Org Chart item marks it active and reaches the observed Org Chart route. | Authentication and primary navigation. | What chart information and access scope are intended? |

No search, filtering, hierarchy, or export requirement is verified.

## Top-level Planner

Priority is a proposed replacement-project priority, not an observed portal setting. Classification describes the source status; no calendar behavior is inferred.

| Requirement ID | Requirement description | Source evidence ID | Classification | Priority and justification | Acceptance criteria | Dependencies | Open questions |
|---|---|---|---|---|---|---|---|
| TPLAN-FR-001 | An authenticated Employee must be able to reach the top-level Planner destination through primary navigation. | `FYHBA-TPLAN-001`, `FYHBA-TPLAN-002` | VERIFIED | P1 — preserves observed Employee navigation. | Selecting the top-level primary-navigation Planner item marks it active; Me → Planner remains a separate destination. | Authentication and primary navigation. | What content and access scope does this destination provide? |

No calendar, event/task, scheduling, leave, or other operational workflow requirement is established by this inspection.

## Top-level Tasks

Priority is a proposed replacement-project priority, not an observed portal setting. Classification describes the source status; no task behavior is inferred.

| Requirement ID | Requirement description | Source evidence ID | Classification | Priority and justification | Acceptance criteria | Dependencies | Open questions |
|---|---|---|---|---|---|---|---|
| TTASK-FR-001 | An authenticated Employee must be able to reach the top-level Tasks destination through primary navigation. | `FYHBA-TTASK-001`, `FYHBA-TTASK-002` | VERIFIED | P1 — preserves observed Employee navigation. | Selecting the top-level primary-navigation Tasks item marks it active; task-related references in Planner, Me, and Authorizations remain separate. | Authentication and primary navigation. | What content and access scope does this destination provide? |
| TTASK-FR-002 | An authenticated Employee must be able to reach each of the seven observed subnavigation destinations within Top-level Tasks. | `FYHBA-TTASK-003` | VERIFIED | P1 — preserves observed subnavigation. | Selecting My Tasks, Overdue, New, Due Today, Upcoming, Completed, or All Tasks makes the selected subnavigation item active. | Authentication and Top-level Tasks navigation. | What does each submodule include or mean? |

No task creation, assignment, status, filtering, notification, or other operational workflow requirement is established by this inspection.

## Me → TDS Declaration

Priority is a proposed replacement-project priority, not an observed portal setting. Classification describes the source status; no tax declaration behavior is inferred.

| Requirement ID | Requirement description | Source evidence ID | Classification | Priority and justification | Acceptance criteria | Dependencies | Open questions |
|---|---|---|---|---|---|---|---|
| TDS-FR-001 | An authenticated Employee must be able to reach the TDS Declaration subsection through Me navigation. | `FYHBA-TDS-001`, `FYHBA-TDS-002` | VERIFIED | P1 — preserves observed Employee navigation. | Selecting the Me secondary-navigation TDS Declaration item marks it active while the URL remains `MyDetails.aspx`. | Authentication and employee navigation. | What content and access scope does this view provide? |

No tax declaration, calculation, proof, or operational workflow requirement is established by this inspection.

## Me → Salary Loan

Priority is a proposed replacement-project priority, not an observed portal setting. Classification describes the source status; no loan behavior is inferred.

| Requirement ID | Requirement description | Source evidence ID | Classification | Priority and justification | Acceptance criteria | Dependencies | Open questions |
|---|---|---|---|---|---|---|---|
| SLOAN-FR-001 | An authenticated Employee must be able to reach the Salary Loan subsection through Me navigation. | `FYHBA-SLOAN-001`, `FYHBA-SLOAN-002` | VERIFIED | P1 — preserves observed Employee navigation. | Selecting the Me secondary-navigation Salary Loan item marks it active while the URL remains `MyDetails.aspx`. | Authentication and employee navigation. | What content and access scope does this view provide? |

No loan application, approval, repayment, deduction, or other operational workflow requirement is established by this inspection.

## Top-level Documents

Priority is a proposed replacement-project priority, not an observed portal setting. Classification describes the source status; no document behavior is inferred.

| Requirement ID | Requirement description | Source evidence ID | Classification | Priority and justification | Acceptance criteria | Dependencies | Open questions |
|---|---|---|---|---|---|---|---|
| TDOC-FR-001 | An authenticated Employee must be able to reach the top-level Documents destination through primary navigation. | `FYHBA-TDOC-001`, `FYHBA-TDOC-002` | VERIFIED | P1 — preserves observed Employee navigation. | Selecting the top-level primary-navigation Documents item marks it active; Me → Documents remains a separate destination. | Authentication and primary navigation. | What content and access scope does this destination provide? |

No document access, upload, download, preview, print, export, sharing, or other operational workflow requirement is established by this inspection.

## Top-level Thanks

Priority is a proposed replacement-project priority, not an observed portal setting. Classification describes the source status; no appreciation behavior is inferred.

| Requirement ID | Requirement description | Source evidence ID | Classification | Priority and justification | Acceptance criteria | Dependencies | Open questions |
|---|---|---|---|---|---|---|---|
| TTHANK-FR-001 | An authenticated Employee must be able to reach the top-level Thanks destination through primary navigation. | `FYHBA-TTHANK-001`, `FYHBA-TTHANK-002` | VERIFIED | P1 — preserves observed Employee navigation. | Selecting the top-level primary-navigation Thanks item marks it active; Me → Thanks remains a separate destination. | Authentication and primary navigation. | What content and access scope does this destination provide? |

No appreciation content, posting, commenting, reaction, or other operational workflow requirement is established by this inspection.
