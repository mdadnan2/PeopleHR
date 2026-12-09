# Open Questions

## Dashboard

| Question ID | Classification | Open question |
|---|---|---|
| DASH-UNK-001 | UNKNOWN | Which employee attributes are intentionally displayed on the Dashboard, and which should be hidden based on privacy or role? |
| DASH-UNK-002 | UNKNOWN | What are the authoritative data sources, calculation formulas, periods, and rounding rules for work time, break time, average working hours, and on-time arrival? |
| DASH-UNK-003 | UNKNOWN | What does the checked, unlabeled checkbox control, if anything? It was not activated. |
| DASH-UNK-004 | UNKNOWN | Are the Tap In, Tap Out, and Request Other Events labels interactive actions, and what are their exact workflows and authorization requirements? They were not activated. |
| DASH-UNK-005 | UNKNOWN | Which roles may view team leave and pending-approval summaries? |
| DASH-UNK-006 | UNKNOWN | What are the table columns, sorting, pagination, loading behavior, and empty-state behavior for the dashboard's chart/table areas? |
| DASH-UNK-007 | UNKNOWN | What accessibility labels and keyboard behavior apply to icon-only controls? |
| DASH-UNK-008 | UNKNOWN | What error and loading states appear when dashboard data is unavailable? |
| DASH-UNK-009 | UNKNOWN | What are the original application's database schema, API contracts, and internal architecture? No production APIs or databases were inspected. |

## Me → Personal

| Question ID | Classification | Open question |
|---|---|---|
| PER-UNK-001 | UNKNOWN | Which employee roles may view this page and each field? Does Employee access guarantee that only the signed-in employee's own record is shown? |
| PER-UNK-002 | UNKNOWN | Which visible controls are editable in normal use, and what explicit save/update workflow exists? No save or submit action was activated. |
| PER-UNK-003 | UNKNOWN | Does the Employee Photo file input or adjacent edit icon initiate an upload/change, and what are the file, approval, and audit rules? Neither was activated. |
| PER-UNK-004 | UNKNOWN | Do asterisk markers denote required data, and what validation is applied? The inspected HTML required attributes were false; client/server validation was not tested. |
| PER-UNK-005 | UNKNOWN | What is the complete Marital Status option set and current selection? Five non-selected labels were observed; the selected option was intentionally not recorded. |
| PER-UNK-006 | UNKNOWN | What are the option sets and effective editability for Title, Reports to, Additional Reports To, Job Role, Grade, Company, Location, Department, Nationality, and Employment Type? Dropdowns were not opened. |
| PER-UNK-007 | UNKNOWN | What do the unlabeled icon links adjacent to fields do? None were activated. |
| PER-UNK-008 | UNKNOWN | What are the field-level data types, source systems, ownership, history, and retention rules for profile and national-identity data? |
| PER-UNK-009 | UNKNOWN | Why does the accessibility snapshot omit the Personal field controls that are present in the DOM, and what accessible names/keyboard behavior are intended? |
| PER-UNK-010 | UNKNOWN | Are there loading, empty, validation, or error states for Personal data? None were observed during this read-only session. |

## Evidence / privacy

The referenced browser snapshot includes personal information in the source
capture. Do not copy those values into project documentation or distribute the
raw capture. The earlier Dashboard inspection did not capture a screenshot.

For Me → Personal, a full-page screenshot contains employee data and remains
local in the git-ignored `.playwright-mcp/` directory; it is not copied into
shareable evidence. See [the evidence register](./evidence/evidence-register.md)
for its restricted location and sanitized evidence references.

## Me → Contacts

| Question ID | Classification | Open question |
|---|---|---|
| CON-UNK-001 | UNKNOWN | Does Employee access guarantee that only the signed-in employee's own Contacts data is displayed? |
| CON-UNK-002 | UNKNOWN | What are the exact labels, meanings, and groupings of the additional contact-form controls whose text was withheld to avoid recording private contact information? |
| CON-UNK-003 | UNKNOWN | Which address/contact controls can be edited in normal use, and what save/update workflow exists? No action was activated. |
| CON-UNK-004 | UNKNOWN | What do the two address-edit-style icons and thirteen unlabeled `icntime` links do? None were activated. |
| CON-UNK-005 | UNKNOWN | What does Add New initiate, and what authorization, validation, and audit rules apply? It was not activated. |
| CON-UNK-006 | UNKNOWN | Does Family / Emergency Contacts expose distinct categories or relationship types, and what are their rules? The section was not expanded or edited. |
| CON-UNK-007 | UNKNOWN | Are any fields required, and what client/server validation, uniqueness, or conditional rules apply? The inspected native `required` attributes were false; validation was not tested. |
| CON-UNK-008 | UNKNOWN | What accessible names and keyboard interactions are intended for the fields, icon links, phone-country controls, and Add New? Keyboard behavior was not tested. |
| CON-UNK-009 | UNKNOWN | What are the original data ownership, schema, API, privacy, and retention rules for contact information? No database or API was inspected. |
| CON-UNK-010 | UNKNOWN | What loading, empty, validation, and error states appear when Contacts data is unavailable? None were observed during this inspection. |

## Me → Skills

| Question ID | Classification | Open question |
|---|---|---|
| SKL-UNK-001 | UNKNOWN | What are the exact labels and meanings of the visible Skills inputs and any skill-related content? Individual skill values were not transcribed. |
| SKL-UNK-002 | UNKNOWN | Which skill categories, proficiency levels, ratings, experience measures, or status indicators does the original UI use? |
| SKL-UNK-003 | UNKNOWN | What does the Select link and each unlabeled icon link do? None was activated. |
| SKL-UNK-004 | UNKNOWN | What authorization applies to Personal Skills and Team Skills, and can the Employee role view any other employees' records? The Team Skills tab was not opened. |
| SKL-UNK-005 | UNKNOWN | Which controls can add, edit, or delete skills, and what are their save, validation, and approval workflows? No data-changing action was attempted. |
| SKL-UNK-006 | UNKNOWN | What accessible names and keyboard interactions are intended for the three visible text inputs and icon links? Keyboard behavior was not tested. |
| SKL-UNK-007 | UNKNOWN | What loading, empty, validation, and error states appear when Skills data is unavailable? No state could be safely established from the inspected view. |
| SKL-UNK-008 | UNKNOWN | What are the original Skills data model, ownership, retention rules, and API contracts? No database or API was inspected. |

## Me → Salary Details

| Question ID | Classification | Open question |
|---|---|---|
| SAL-UNK-001 | UNKNOWN | Which Salary Details fields and sections are present, and which employee/role may view each? Their labels and values were withheld from transcription. |
| SAL-UNK-002 | UNKNOWN | What are the intended names, purposes, and accessible labels for the four visible text inputs? Their values were not read. |
| SAL-UNK-003 | UNKNOWN | Are payroll documents or payslips available from this view, and what are their access, retention, and audit rules? Link labels were not safely transcribed and no link was activated. |
| SAL-UNK-004 | UNKNOWN | Which controls, if any, edit salary, payment, bank, tax, or declaration data, and what authorization applies? No control was activated. |
| SAL-UNK-005 | UNKNOWN | What payroll periods, salary calculations, component rules, or effective-date rules apply? No values or calculations were inspected. |
| SAL-UNK-006 | UNKNOWN | What tax or declaration workflows, validation, and approval processes exist? They were not tested. |
| SAL-UNK-007 | UNKNOWN | What are the financial-data ownership, retention, history, and audit requirements? |
| SAL-UNK-008 | UNKNOWN | What are the original Salary Details database schema and API contracts? No database or API was inspected. |

## Me → Planner

| Question ID | Classification | Open question |
|---|---|---|
| MPL-UNK-001 | UNKNOWN | What is the intended Planner view type, displayed period, and safe page heading? These labels were not established. |
| MPL-UNK-002 | UNKNOWN | What do the two table structures represent, and where are weekday headers and date organization provided? Cell content was not inspected. |
| MPL-UNK-003 | UNKNOWN | Which categories, filters, or legends belong specifically to Me → Planner? Top-level Planner categories have not been attributed to this subsection. |
| MPL-UNK-004 | UNKNOWN | Which links or controls navigate calendar periods or change views, and are those interactions read-only? Their labels and effects were not safely established. |
| MPL-UNK-005 | UNKNOWN | What do visible calendar/event/task indicators represent? No event descriptions or color semantics were inspected. |
| MPL-UNK-006 | UNKNOWN | Which create/edit/delete actions, permissions, validations, and workflows, if any, are available for this Employee session? No action was activated. |
| MPL-UNK-007 | UNKNOWN | What loading, empty, and error states occur in Me → Planner? No such state was established safely. |
| MPL-UNK-008 | UNKNOWN | What are the original Planner data ownership, database schema, API contracts, and relationships? No production API or database was inspected. |

## Me → Expenses

| Question ID | Classification | Open question |
|---|---|---|
| MEX-UNK-001 | UNKNOWN | What are the safe, generic section labels and the purpose of the page's visible content? Heading and content labels were not transcribed. |
| MEX-UNK-002 | UNKNOWN | What expense or reimbursement information and data layout does this view present? Transaction contents and values were not inspected. |
| MEX-UNK-003 | UNKNOWN | What is the visible button's label, accessible name, and apparent purpose? It was not activated. |
| MEX-UNK-004 | UNKNOWN | Which visible links, if any, are navigation or actions, and what do they do? Labels beyond the verified Me Expenses navigation were not recorded. |
| MEX-UNK-005 | UNKNOWN | What loading, empty, and error states appear? No message text was inspected; no alert, status, progress, or busy indicator was detected. |
| MEX-UNK-006 | UNKNOWN | What data can the Employee role view, and what are the Manager, HR, and Administrator permissions and data scopes? |
| MEX-UNK-007 | UNKNOWN | What expense categories, lifecycle, approval, reimbursement, currency, limit, required-field, attachment, or validation rules apply? |
| MEX-UNK-008 | UNKNOWN | What are the original Expenses data ownership, database schema, API contracts, and retention/audit requirements? No database or API was inspected. |
| MEX-UNK-009 | UNKNOWN | What accessible names and keyboard interactions are intended for the visible button and page links? Keyboard behavior was not tested. |

## Me → Documents

| Question ID | Classification | Open question |
|---|---|---|
| MDO-UNK-001 | UNKNOWN | What safe, generic headings and content structure are intended for this view? Heading text was not inspected. |
| MDO-UNK-002 | UNKNOWN | Does the Me → Documents view display employee-specific documents or metadata? No document rows or labels were inspected. |
| MDO-UNK-003 | UNKNOWN | Which visible links, if any, relate to documents, and what are their purposes? Labels and destinations other than the verified navigation item were not inspected. |
| MDO-UNK-004 | UNKNOWN | What document types, categories, file formats, metadata, ownership, or relationships are supported? |
| MDO-UNK-005 | UNKNOWN | Which roles may view document content or metadata, and what is the data scope for the Employee session? Manager, HR, and Administrator permissions are unknown. |
| MDO-UNK-006 | UNKNOWN | What upload, download, preview, print, edit, delete, or sharing workflows and permissions exist? No document control was activated. |
| MDO-UNK-007 | UNKNOWN | What access, retention, deletion, audit, legal, or compliance rules apply to employee documents? |
| MDO-UNK-008 | UNKNOWN | What loading, empty, and error states appear? Message text was not inspected; no alert, status, progress, or busy indicator was detected. |
| MDO-UNK-009 | UNKNOWN | What accessible names and keyboard interactions are intended for the view's links and controls? Keyboard behavior was not tested. |
| MDO-UNK-010 | UNKNOWN | What are the original Documents data ownership, database schema, API contracts, and integrations? No database or API was inspected. |

## Me → Thanks

| Question ID | Classification | Open question |
|---|---|---|
| MTH-UNK-001 | UNKNOWN | What safe, generic headings and content structure are intended for this view? Heading text and content-bearing elements were not inspected. |
| MTH-UNK-002 | UNKNOWN | What appreciation-related information, if any, does Me → Thanks present, and how is it organized? No post or comment content was inspected. |
| MTH-UNK-003 | UNKNOWN | Which content-level actions, if any, are available in this subsection, and what are their authorization and behavior? No content-level control was activated. |
| MTH-UNK-004 | UNKNOWN | What content scope is available to the Employee session, and what are the Manager, HR, and Administrator permissions? |
| MTH-UNK-005 | UNKNOWN | What categories, posting, commenting, reaction, moderation, notification, or other business rules apply? None were established by safe navigation inspection. |
| MTH-UNK-006 | UNKNOWN | What loading, empty, and error states appear? Content and message text were not inspected; no alert, status, progress, busy, or live-region indicator was detected. |
| MTH-UNK-007 | UNKNOWN | What accessible names and keyboard interactions are intended for any content-level controls? No such control was activated or behaviorally tested. |
| MTH-UNK-008 | UNKNOWN | What are the original Thanks data ownership, database schema, API contracts, and integrations? No database or API was inspected. |

## Me → TDS Declaration

| Question ID | Classification | Open question |
|---|---|---|
| TDS-UNK-001 | UNKNOWN | What safe, generic headings and content structure are intended for this view? Heading text and content-bearing elements were not inspected. |
| TDS-UNK-002 | UNKNOWN | What information and functionality, if any, does Me → TDS Declaration provide beyond the verified navigation entry? Sensitive content was not inspected. |
| TDS-UNK-003 | UNKNOWN | What is the purpose, option set, current state, and effect of the one visible native select? Its options and selected value were not read or changed. |
| TDS-UNK-004 | UNKNOWN | What declaration, proof, or other content-level actions are available, and what are their behavior and authorization requirements? No such action was activated. |
| TDS-UNK-005 | UNKNOWN | What tax information may the Employee session view, and what are the Manager, HR, and Administrator permissions and data scopes? |
| TDS-UNK-006 | UNKNOWN | What tax calculations, declaration rules, validation, proof requirements, or financial-year rules apply? None were established by safe inspection. |
| TDS-UNK-007 | UNKNOWN | What loading, empty, error, and accessibility states apply? Content text and control labels were not inspected. |
| TDS-UNK-008 | UNKNOWN | What are the original TDS Declaration data ownership, database schema, API contracts, and integrations? No database or API was inspected. |

## Me → Salary Loan

| Question ID | Classification | Open question |
|---|---|---|
| SLOAN-UNK-001 | UNKNOWN | What safe, generic headings and content structure are intended for this view? Heading text and content-bearing elements were not inspected. |
| SLOAN-UNK-002 | UNKNOWN | What information and functionality, if any, does Me → Salary Loan provide beyond the verified navigation entry? Sensitive content was not inspected. |
| SLOAN-UNK-003 | UNKNOWN | What loan records, if any, are represented, and how are they organized? No record or repayment entry was opened or inspected. |
| SLOAN-UNK-004 | UNKNOWN | What loan-related actions or documents, if any, are available, and what are their behavior and authorization requirements? No action was activated. |
| SLOAN-UNK-005 | UNKNOWN | What loan information may the Employee session view, and what are the Manager, HR, and Administrator permissions and data scopes? |
| SLOAN-UNK-006 | UNKNOWN | What eligibility, loan terms, interest, repayment, deduction, required-document, or validation rules apply? None were established by safe inspection. |
| SLOAN-UNK-007 | UNKNOWN | What loading, empty, error, and accessibility states apply? Content text and control labels were not inspected. |
| SLOAN-UNK-008 | UNKNOWN | What are the original Salary Loan data ownership, database schema, API contracts, and integrations? No database or API was inspected. |

## Top-level Documents

| Question ID | Classification | Open question |
|---|---|---|
| TDOC-UNK-001 | UNKNOWN | What safe, generic headings and content structure are intended for this destination? Heading text and content-bearing elements were not inspected. |
| TDOC-UNK-002 | UNKNOWN | What document information, if any, does top-level Documents present, and how is it organized? No rows or cards were inspected. |
| TDOC-UNK-003 | UNKNOWN | Which visible controls and links relate to documents, and what are their purposes? No content labels or document links were inspected or activated. |
| TDOC-UNK-004 | UNKNOWN | What document information may the Employee session view, and what are the Manager, HR, and Administrator permissions and data scopes? |
| TDOC-UNK-005 | UNKNOWN | What upload, download, preview, print, export, sharing, or other document workflows and authorization requirements exist? No document action was activated. |
| TDOC-UNK-006 | UNKNOWN | What document types, categories, formats, access, retention, deletion, or validation rules apply? None were established safely. |
| TDOC-UNK-007 | UNKNOWN | What loading, empty, error, and accessibility states apply? Content text and control labels were not inspected. |
| TDOC-UNK-008 | UNKNOWN | What are the original top-level Documents data ownership, database schema, API contracts, storage design, and integrations? No database or API was inspected. |

## Top-level Thanks

| Question ID | Classification | Open question |
|---|---|---|
| TTHANK-UNK-001 | UNKNOWN | What safe, generic headings and content structure are intended for this destination? Heading text and content-bearing elements were not inspected. |
| TTHANK-UNK-002 | UNKNOWN | What appreciation information, if any, does top-level Thanks present, and how is it organized? No post or comment was inspected. |
| TTHANK-UNK-003 | UNKNOWN | Which content-level actions, if any, are available, and what are their purposes and authorization requirements? No action was activated. |
| TTHANK-UNK-004 | UNKNOWN | What appreciation or employee-specific content may the Employee session view, and what are the Manager, HR, and Administrator permissions and data scopes? |
| TTHANK-UNK-005 | UNKNOWN | What categories, posting, commenting, reactions, sharing, moderation, notification, or content-lifecycle rules apply? None were established safely. |
| TTHANK-UNK-006 | UNKNOWN | What loading, empty, error, and accessibility states apply? Content text and control labels were not inspected. |
| TTHANK-UNK-007 | UNKNOWN | What are the intended names and keyboard interactions of the visible content links and controls? No content-level element was inspected or activated. |
| TTHANK-UNK-008 | UNKNOWN | What are the original top-level Thanks data ownership, database schema, API contracts, and integrations? No database or API was inspected. |

## Top-level Planner

| Question ID | Classification | Open question |
|---|---|---|
| TPLAN-UNK-001 | UNKNOWN | What safe, generic headings and content structure are intended for this destination? Heading and calendar cell text were not inspected. |
| TPLAN-UNK-002 | UNKNOWN | What do the calendar-like class/ID structure, sections, native tables, and lists represent? No table or list content was inspected. |
| TPLAN-UNK-003 | UNKNOWN | What calendar view, period, date organization, and navigation behavior, if any, are provided? No dates or calendar controls were inspected or activated. |
| TPLAN-UNK-004 | UNKNOWN | What event/task content, categories, or personal schedule information, if any, is represented? No records were inspected. |
| TPLAN-UNK-005 | UNKNOWN | What calendar, event, task, and personal-schedule data may the Employee session view, and what are the Manager, HR, and Administrator permissions and scopes? |
| TPLAN-UNK-006 | UNKNOWN | What is the purpose and effect of the visible checkbox and other controls or links? No control label, content link, or control behavior was inspected or tested. |
| TPLAN-UNK-007 | UNKNOWN | What loading, empty, error, and accessibility states apply? Calendar content and control labels were not inspected. |
| TPLAN-UNK-008 | UNKNOWN | What are the original top-level Planner data ownership, database schema, API contracts, and integrations? No database or API was inspected. |

## Top-level Tasks

| Question ID | Classification | Open question |
|---|---|---|
| TTASK-UNK-001 | UNKNOWN | What generic page headings and structures are intended for this destination? Heading text and content-bearing elements were not inspected. |
| TTASK-UNK-002 | UNKNOWN | What do the task/todo class or ID markers, lists, and list items represent? No task or list content was inspected. |
| TTASK-UNK-003 | UNKNOWN | What task categories, titles, descriptions, owners, assignees, or due-date information, if any, are represented? No records were inspected. |
| TTASK-UNK-004 | UNKNOWN | What is the purpose and effect of visible buttons, links, or other controls? No labels or task-level control behavior were inspected or tested. |
| TTASK-UNK-005 | UNKNOWN | What task data may the Employee session view, and what are the Manager, HR, and Administrator permissions and scopes? |
| TTASK-UNK-006 | UNKNOWN | What create, assign, edit, status, completion, notification, and persistence behaviors, if any, are supported? No task-level action was activated. |
| TTASK-UNK-007 | UNKNOWN | What loading, empty, error, and accessibility states apply? Task content and control labels were not inspected. |
| TTASK-UNK-008 | UNKNOWN | What are the original top-level Tasks data ownership, database schema, API contracts, and integrations? No database or API was inspected. |
| TTASK-UNK-009 | UNKNOWN | What task membership and business meaning do My Tasks, Overdue, New, Due Today, Upcoming, Completed, and All Tasks have? Navigation labels alone do not establish their semantics. |
| TTASK-UNK-010 | UNKNOWN | What is the purpose, permission requirement, and effect of the visible plus control? It was not activated. |
| TTASK-UNK-011 | UNKNOWN | What search scope and behavior, if any, does the visible search control provide? It was not activated. |
| TTASK-UNK-012 | UNKNOWN | What date range, timezone, and filtering behavior, if any, does the date-range control use? Its displayed values were not read and it was not activated. |
| TTASK-UNK-013 | UNKNOWN | What options, task scope, and filtering behavior, if any, does the Category control provide? It was not activated. |
| TTASK-UNK-014 | UNKNOWN | What accessible names and keyboard interactions are available for the custom plus, search, date-range, and Category controls? No keyboard or control interaction was tested. |
| TTASK-UNK-015 | UNKNOWN | Are additional Tasks subnavigation entries available in other roles, states, or contexts? No further label was visible after scrolling the current Employee navigation panel to its bottom. |

## Top-level Authorizations

| Question ID | Classification | Open question |
|---|---|---|
| TAUTH-UNK-001 | UNKNOWN | What record content and safe content structure, if any, are displayed in each Authorizations submodule? No record content was inspected. |
| TAUTH-UNK-002 | UNKNOWN | What request types, inclusion rules, statuses, and actions, if any, belong to Leave & Other Event? |
| TAUTH-UNK-003 | UNKNOWN | What timesheet data, periods, attendance rules, calculations, and approval behavior, if any, are represented? |
| TAUTH-UNK-004 | UNKNOWN | How does Timesheet - Week View differ from Timesheet, and what date or aggregation rules apply? |
| TAUTH-UNK-005 | UNKNOWN | What do Logbook records represent, and what are their date, ownership, and access rules? |
| TAUTH-UNK-006 | UNKNOWN | What expense data and processing behavior, if any, are available under Top-level Authorizations, and how is this scope distinct from Me → Expenses? |
| TAUTH-UNK-007 | UNKNOWN | What record access and action permissions apply to Employee, Manager, HR, and Administrator? Navigation visibility does not establish these permissions. |
| TAUTH-UNK-008 | UNKNOWN | What are the purpose, accessible names, keyboard interactions, and effects of the unnamed button and checkbox and the visible custom controls? No control was activated. |
| TAUTH-UNK-009 | UNKNOWN | What are the types, states, and effects of Search and Select date range described in the supplied screenshot? They were not activated or safely matched to live controls. |
| TAUTH-UNK-010 | UNKNOWN | What do Leave Type and Quick Filters filter, and what options or rules do they use? No filter was opened or changed. |
| TAUTH-UNK-011 | UNKNOWN | What approval, leave, attendance, timesheet, logbook, expense, calculation, routing, and validation rules apply? None were verified. |
| TAUTH-UNK-012 | UNKNOWN | What loading, empty, error, and accessibility states apply? The structural checks do not establish all such states. |
| TAUTH-UNK-013 | UNKNOWN | What are the original Authorizations data ownership, database schema, API contracts, integrations, and retention rules? No database or API was inspected. |
| TAUTH-UNK-014 | UNKNOWN | Are any additional Authorizations submodules available in other roles, states, or contexts? No further label appeared in the inspected Employee session. |

## Top-level News

| Question ID | Classification | Open question |
|---|---|---|
| TNEWS-UNK-001 | UNKNOWN | What content, if any, is present, and what is the purpose of the observed empty/placeholder marker? Its content was not inspected. |
| TNEWS-UNK-002 | UNKNOWN | What are the purposes of the two list items and additional non-navigation link? Labels and destinations were not inspected. |
| TNEWS-UNK-003 | UNKNOWN | Are News categories or secondary destinations available? None was verified from safe navigation structure. |
| TNEWS-UNK-004 | UNKNOWN | What content and data scope may an Employee view, and what permissions apply to Manager, HR, and Administrator? |
| TNEWS-UNK-005 | UNKNOWN | What publication, moderation, visibility, retention, and validation rules apply? |
| TNEWS-UNK-006 | UNKNOWN | What loading, empty, error, and accessibility states apply? The marker meaning remains unknown. |
| TNEWS-UNK-007 | UNKNOWN | What are the original News data ownership, schema, API contracts, integrations, and retention model? No database or API was inspected. |

## Top-level Reports

| Question ID | Classification | Open question |
|---|---|---|
| TREP-UNK-001 | UNKNOWN | What categories or hierarchy, if any, are represented by the two list-linked items? Their labels and destinations were not inspected. |
| TREP-UNK-002 | UNKNOWN | What do the nine semantic article elements and their links represent? No article or report label was read. |
| TREP-UNK-003 | UNKNOWN | What report results, fields, data scope, or employee-level information, if any, are available? No report was opened. |
| TREP-UNK-004 | UNKNOWN | What are the purpose and effects of non-navigation links and any report controls? They were not activated. |
| TREP-UNK-005 | UNKNOWN | What report access and data-scope permissions apply to Employee, Manager, HR, and Administrator? |
| TREP-UNK-006 | UNKNOWN | What report eligibility, calculation, filtering, generation, export, and validation rules apply? |
| TREP-UNK-007 | UNKNOWN | What loading, empty, error, and accessibility states apply to catalog and report results? |
| TREP-UNK-008 | UNKNOWN | What are the original report data sources, schema, API contracts, integrations, and retention model? No database or API was inspected. |

## Top-level Notifications

| Question ID | Classification | Open question |
|---|---|---|
| TNOTIF-UNK-001 | UNKNOWN | What do the visible table rows, list items, and links represent? No message or record content was inspected. |
| TNOTIF-UNK-002 | UNKNOWN | Are notification categories or secondary destinations available? None was verified from safe navigation structure. |
| TNOTIF-UNK-003 | UNKNOWN | What messages, dates, read/unread state, or linked records are represented? Content was not inspected. |
| TNOTIF-UNK-004 | UNKNOWN | What are the purpose and effects of the visible button and non-navigation links? No content-level control was activated. |
| TNOTIF-UNK-005 | UNKNOWN | What notification access and data-scope permissions apply to Employee, Manager, HR, and Administrator? |
| TNOTIF-UNK-006 | UNKNOWN | What delivery, ordering, read/unread, dismissal, deletion, retention, and validation rules apply? |
| TNOTIF-UNK-007 | UNKNOWN | What loading, empty, error, and accessibility states apply? Structural checks do not establish them. |
| TNOTIF-UNK-008 | UNKNOWN | What are the original notification data ownership, schema, API contracts, integrations, and retention model? No database or API was inspected. |

## Top-level Org Chart

| Question ID | Classification | Open question |
|---|---|---|
| TORG-UNK-001 | UNKNOWN | What hierarchy, reporting relationships, chart nodes, or employee data are represented? Chart content was not inspected. |
| TORG-UNK-002 | UNKNOWN | What search, location, department, and job-role filter behavior and option scope apply? Controls were not activated. |
| TORG-UNK-003 | UNKNOWN | What does Show future starters include, and what effective-date or visibility rules apply? |
| TORG-UNK-004 | UNKNOWN | What are the purpose and effects of Clear Filters, Download PDF, Preview PDF, zoom, and unclassified input-type buttons? No control was activated. |
| TORG-UNK-005 | UNKNOWN | What employee-data and chart permissions apply to Employee, Manager, HR, and Administrator? |
| TORG-UNK-006 | UNKNOWN | What hierarchy, search, filtering, future-starter, orientation, export, and validation rules apply? |
| TORG-UNK-007 | UNKNOWN | What loading, empty, error, and accessibility states apply? The chart contents and control behavior were not tested. |
| TORG-UNK-008 | UNKNOWN | What are the original organization data ownership, schema, API contracts, integrations, and retention model? No database or API was inspected. |
