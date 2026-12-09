# Top-level Tasks

## 1. Inspection record

- **Application:** FYHBA PeopleHR production portal.
- **Account role:** Employee.
- **Capture date:** 2026-12-09.
- **Scope:** Top-level primary-navigation Tasks only.
- **Safety:** Read-only navigation and value-free structural inspection.
  Task titles, descriptions, comments, attachments, assignees, dates, and
  employee information were not read or recorded. No task-level control was
  activated.
- **Evidence:** [Evidence register](../evidence/evidence-register.md);
  cropped primary-navigation screenshot
  [FYHBA-TTASK-001](../screenshots/FYHBA-TTASK-001.png) and sanitized
  structural transcription
  [FYHBA-TTASK-002](../evidence/FYHBA-TTASK-002-top-level-tasks-dom.redacted.md).

## 2. Scope and navigation distinction

**VERIFIED:** This record covers the **Tasks** item in primary navigation.
It does not cover task-related references under Planner, Me, or
Authorizations. Those destinations and references remain separate; this
inspection did not open them.

**VERIFIED:** The primary-navigation Tasks item was selected. This is not
Top-level Planner, documented in
[the Top-level Planner module](./top-level-planner.md), or Me → Planner,
documented in [the Me → Planner module](./employee-planner.md).

## 3. Navigation and page identity

- **VERIFIED:** Navigation path: Authenticated Employee session → top-level
  primary navigation → Tasks. The primary-navigation Tasks item became
  active after selection.
- **VERIFIED:** Page title: **People**. Actual URL reached through the
  visible navigation item:
  `https://fyhba.peopleapps.in/Pages/LeftSegment/Task.aspx`.
- **OBSERVED:** The route rendered its page structure in the authenticated
  session. No task content was needed to identify the destination.

## 4. Safe structural observations

**OBSERVED:** Aggregate inspection found one visible heading, no visible
section or form, one button/button-role element, 54 links, no visible table,
three list elements, no visible input/select/textarea, and two visible
images. Seven visible list items were counted. Heading text, task content,
control labels, non-navigation link labels, and image content were not read.

**OBSERVED:** Eighteen visible elements had class or ID values matching
generic `task` or `todo` terms. Combined with the visible list structure,
this supports detecting task-related page structure only. It does not
establish what the lists or elements represent or how tasks behave.

**OBSERVED:** The inspected visible ARIA role count was one `button` role.
No visible `aria-busy="true"` element, alert/status role, live region, or
progressbar was detected. No visible class or ID matched generic
loading/spinner/loader terms in the inspected set. These checks do not
establish all loading, empty, error, or accessibility behavior.

**UNKNOWN:** The purpose of the button, links, lists, list items, and images
was not established. No individual row, card, task, or task-related link was
opened.

## 5. Functional analysis and requirement

- **VERIFIED:** `TTASK-FR-001` records the Employee session's ability to
  reach Top-level Tasks through primary navigation.
- **UNKNOWN:** Task titles, descriptions, categories, owners, assignees,
  due dates, statuses, attachments, comments, assignment, completion,
  filtering, notifications, and persistence were not established.
- **PROPOSED:** No replacement task workflow or behavior is specified by
  this structural inspection.
- **UNKNOWN:** No Tasks-specific business or validation rule was verified.

See [functional requirements](../02-functional-requirements.md) and
[business rules](../03-business-rules.md).

## 6. Role and permission observations

**VERIFIED:** Top-level Tasks navigation was available in the inspected
Employee session. This does not establish access to task records or
authorization for any task action. Manager, HR, and Administrator
permissions remain **UNKNOWN**. See the [RBAC matrix](../04-rbac-matrix.md).

## 7. Original data model and API

**UNKNOWN:** The original task data model, ownership, relationships, and
retention rules were not established. No replacement entity or attributes
are proposed; see [database design](../06-database-design.md).

**UNKNOWN:** No production API was called or inferred. Original API
contracts, integrations, and permissions remain unknown; no replacement
endpoint is proposed. See [API specification](../07-api-specification.md).

## 8. Diagram and workflow

The [Top-level Tasks diagram](../diagrams/top-level-tasks.md) and
[navigation record](../workflows/README.md) show only the verified primary
navigation path. No task lifecycle, assignment, status, approval, or
notification workflow is inferred.

## 9. Open questions

See `TTASK-UNK-001` through `TTASK-UNK-008` in
[open questions](../08-open-questions.md). They cover page structure,
task/list semantics and content, controls, permissions, behavior, page
states/accessibility, and original data/API design.

## 10. Evidence and privacy limitations

- **OBSERVED:** `FYHBA-TTASK-001` is cropped to the active primary-navigation
  Tasks item only; the screenshot was reviewed and contains no task content.
- **OBSERVED:** `FYHBA-TTASK-002` contains aggregate structural metadata
  only; it is not a raw DOM snapshot.
- **UNKNOWN:** The visible structure may contain employee-specific task
  information. Task titles, descriptions, comments, assignees, dates,
  attachments, and employee details were deliberately not inspected or
  recorded.
- **VERIFIED:** No task record, task-related action, or content-level link
  was opened or activated, and no production data was modified.
- Raw browser captures remain private in the git-ignored `.playwright-mcp/`
  directory and must not be copied into shareable documentation.
