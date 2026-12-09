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
  reach Top-level Tasks through primary navigation; `TTASK-FR-002` records
  the verified navigation among its seven visible submodules.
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
[navigation record](../workflows/README.md) show the verified primary
navigation path and the seven visible Tasks subnavigation destinations. They
do not establish submodule semantics or imply a task lifecycle, assignment,
status, approval, or notification workflow.

## 9. Open questions

See `TTASK-UNK-001` through `TTASK-UNK-015` in
[open questions](../08-open-questions.md). They cover page structure,
task/list content and semantics, submodule membership, controls and their
effects, permissions and role availability, behavior, page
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

## 11. Submodule overview

**VERIFIED:** The seven labels below were individually selected through the
visible Tasks subnavigation, and each became active. All remained on the
same `Task.aspx` route with page title **People**.

Structure columns are counts of visible elements in this order: headings /
sections / forms / buttons / links / tables; lists / list items; inputs /
selects / textareas; images. Counts do not include any interpretation of
task values.

| Submodule | Navigation verified | Page rendered | Structural evidence | Functional behavior |
|---|---|---|---|---|
| My Tasks | VERIFIED — active | OBSERVED — yes | `1/0/0/1/54/0; 3/7; 0/0/0; 2`; 5 task/todo markers; `TTASK-OBS-004` | UNKNOWN |
| Overdue | VERIFIED — active | OBSERVED — yes | `1/0/0/1/53/0; 3/6; 0/0/0; 2`; 2 task/todo markers; `TTASK-OBS-006` | UNKNOWN |
| New | VERIFIED — active | OBSERVED — yes | `1/0/0/1/53/0; 3/6; 0/0/0; 2`; 2 task/todo markers; `TTASK-OBS-008` | UNKNOWN |
| Due Today | VERIFIED — active | OBSERVED — yes | `1/0/0/0/53/0; 3/5; 0/0/0; 2`; 2 task/todo markers; `TTASK-OBS-010` | UNKNOWN |
| Upcoming | VERIFIED — active | OBSERVED — yes | `1/0/0/1/53/0; 3/6; 0/0/0; 2`; 2 task/todo markers; `TTASK-OBS-012` | UNKNOWN |
| Completed | VERIFIED — active | OBSERVED — yes | `1/0/0/1/53/0; 3/6; 0/0/0; 2`; 2 task/todo markers; `TTASK-OBS-014` | UNKNOWN |
| All Tasks | VERIFIED — active | OBSERVED — yes | `1/0/0/1/53/0; 3/6; 0/0/0; 2`; 2 task/todo markers; `TTASK-OBS-016` | UNKNOWN |

**OBSERVED:** A task-list-like structure was detectable in each submodule
from aggregate list and task/todo-marker counts. Actual task-record presence
is **UNKNOWN**: no list item or task record was opened or interpreted.
Visible content structure does not prove that a submodule contains tasks or
is empty.

## 12. Individual submodule analysis

The structural counts below are summarized in the overview table. Each
submodule rendered visible main-area structure; the content was not read.
The actual URL remained
`https://fyhba.peopleapps.in/Pages/LeftSegment/Task.aspx` and the title
remained **People** throughout.

### My Tasks

- **VERIFIED:** The visible My Tasks navigation item was selected and became
  active.
- **OBSERVED:** The route rendered; aggregate structure and task/todo marker
  counts are recorded in `TTASK-OBS-004`. A task-list-like structure was
  detectable; task membership and record presence remain **UNKNOWN**.
- **UNKNOWN:** The meaning of My Tasks, its inclusion rules, task behavior,
  and permission/data scope were not established.
- **Evidence:** `FYHBA-TTASK-003`.

### Overdue

- **VERIFIED:** The visible Overdue navigation item was selected and became
  active.
- **OBSERVED:** The route rendered; aggregate structure and task/todo marker
  counts are recorded in `TTASK-OBS-006`. A task-list-like structure was
  detectable; task membership and record presence remain **UNKNOWN**.
- **UNKNOWN:** The overdue rule, date/time calculation, task behavior, and
  permission/data scope were not established.
- **Evidence:** `FYHBA-TTASK-003`.

### New

- **VERIFIED:** The visible New navigation item was selected and became
  active.
- **OBSERVED:** The route rendered; aggregate structure and task/todo marker
  counts are recorded in `TTASK-OBS-008`. A task-list-like structure was
  detectable; task membership and record presence remain **UNKNOWN**.
- **UNKNOWN:** The meaning of New, task behavior, and permission/data scope
  were not established.
- **Evidence:** `FYHBA-TTASK-003`.

### Due Today

- **VERIFIED:** The visible Due Today navigation item was selected and
  became active.
- **OBSERVED:** The route rendered; aggregate structure and task/todo marker
  counts are recorded in `TTASK-OBS-010`. A task-list-like structure was
  detectable; task membership and record presence remain **UNKNOWN**.
- **UNKNOWN:** Due-date membership, timezone, task behavior, and
  permission/data scope were not established.
- **Evidence:** `FYHBA-TTASK-003`.

### Upcoming

- **VERIFIED:** The visible Upcoming navigation item was selected and became
  active.
- **OBSERVED:** The route rendered; aggregate structure and task/todo marker
  counts are recorded in `TTASK-OBS-012`. A task-list-like structure was
  detectable; task membership and record presence remain **UNKNOWN**.
- **UNKNOWN:** The meaning or date range of Upcoming, task behavior, and
  permission/data scope were not established.
- **Evidence:** `FYHBA-TTASK-003`.

### Completed

- **VERIFIED:** The visible Completed navigation item was selected and
  became active.
- **OBSERVED:** The route rendered; aggregate structure and task/todo marker
  counts are recorded in `TTASK-OBS-014`. A task-list-like structure was
  detectable; task membership and record presence remain **UNKNOWN**.
- **UNKNOWN:** The completion definition, task behavior, and permission/data
  scope were not established.
- **Evidence:** `FYHBA-TTASK-003`.

### All Tasks

- **VERIFIED:** The visible All Tasks navigation item was selected and
  became active.
- **OBSERVED:** The route rendered; aggregate structure and task/todo marker
  counts are recorded in `TTASK-OBS-016`. A task-list-like structure was
  detectable; task membership and record presence remain **UNKNOWN**.
- **UNKNOWN:** The meaning and data scope of All Tasks, task behavior, and
  permission/data scope were not established.
- **Evidence:** `FYHBA-TTASK-003`.

**OBSERVED:** The left subnavigation panel had its own scrollable area. It
was scrolled to its bottom without scrolling the main content; no label
beyond these seven appeared in the inspected Employee session.
**UNKNOWN:** This does not establish whether other roles or states expose
additional navigation items. See `TTASK-OBS-017` and `TTASK-UNK-015`.

## 13. Shared parent-page controls

The following controls were observed in the parent Tasks view and were not
activated. No task action, search, or filter behavior was tested.

| Control | Safe structural observation | Accessible name / state |
|---|---|---|
| Plus | **OBSERVED:** Link-shaped control in the supplied parent view. | No safe accessible name was confirmed from inspected naming attributes; no disabled state was present on the link. Purpose remains **UNKNOWN**. |
| Search | **OBSERVED:** Link-shaped control; no native search input was detected. | No safe accessible name was confirmed from inspected naming attributes; no disabled state was present on the link. Search scope and behavior remain **UNKNOWN**. |
| Date range | **OBSERVED:** Native `button` with `type="button"`; enabled in the DOM. | No explicit accessible-name attribute was detected. Displayed date values were not read; date semantics and behavior remain **UNKNOWN**. |
| Category | **OBSERVED:** Link-shaped control with the generic visible label Category; no native `select` was detected. | The generic label is safe; no explicit accessible-name attribute or disabled state was detected. Options and filter behavior remain **UNKNOWN**. |

The observations above do not establish that the plus control creates tasks
or that the search/date-range/Category controls filter task records. See
`TTASK-OBS-018` and `TTASK-UNK-010` through `TTASK-UNK-014`.

## 14. Submodule relationships

**VERIFIED:** The seven visible subnavigation labels are reachable within
the Top-level Tasks destination and each becomes active when selected.

**UNKNOWN:** The labels do not establish which records belong in My Tasks,
Overdue, New, Due Today, Upcoming, Completed, or All Tasks. No inclusion,
exclusion, ordering, date, timezone, category, or completion rule is
inferred. The categories, counts, task rows, and underlying records were not
inspected.

Top-level Planner, Me → Planner, and task-related Authorizations content
remain separate destinations and are not represented as Tasks submodules.

## 15. Permissions and RBAC

**VERIFIED:** The available Employee session could navigate to each of the
seven visible submodules. This does not establish access to any task record
or task data scope.

**UNKNOWN:** Employee task-record permissions and Manager, HR, and
Administrator access and scope remain unknown. No task action or record was
opened. See the [RBAC matrix](../04-rbac-matrix.md).

## 16. Business rules

No task status transitions, overdue calculations, due-date/timezone rules,
completion definitions, priority rules, assignment rules, or category rules
were verified. They remain **UNKNOWN**; see
[business rules](../03-business-rules.md).

## 17. Original database and API

The original task schema, ownership, relationships, and retention are
**UNKNOWN**. The seven navigation labels do not establish database entities
or fields. No production API was called or inferred; endpoints and
request/response contracts remain **UNKNOWN**. See
[database design](../06-database-design.md) and
[API specification](../07-api-specification.md).

## 18. Supplementary evidence and privacy

- **OBSERVED:** `FYHBA-TTASK-003` is a sanitized aggregate transcription of
  subnavigation state, structure, and shared-control metadata; it is not raw
  DOM.
- The existing parent screenshot `FYHBA-TTASK-001` remains unchanged. No
  additional submodule screenshots were saved because the shared content
  area may contain task or employee information; the sanitized transcription
  records navigation without capturing that area.
- No task titles, descriptions, comments, attachments, dates, employee
  values, or filter option labels are included in the supplementary evidence.
- Raw Playwright captures remain private in `.playwright-mcp/` and must not
  be copied into shareable documentation.
