# Me → Planner

## 1. Inspection record

- **Application:** FYHBA PeopleHR production portal.
- **Account role:** Employee.
- **Capture date:** 2026-12-09.
- **URL reached through normal navigation:** `https://fyhba.peopleapps.in/Pages/LeftSegment/MyDetails.aspx`.
- **Scope:** Me → Planner only. The separate top-level Planner destination
  was not opened.
- **Safety:** Read-only navigation and value-free structural inspection.
  No event/task content, personal dates, employee values, or calendar-cell
  text was transcribed. No calendar control or action was activated.
- **Evidence:** [Evidence register](../evidence/evidence-register.md);
  sanitized structural transcription
  [FYHBA-MPL-002](../evidence/FYHBA-MPL-002-planner-dom.redacted.md).

## 2. Navigation and page structure

**Verified path:** Authenticated portal → Me → the Me secondary-navigation
Planner link. The secondary link became current; the URL remained
`MyDetails.aspx`. The page title is **People**.

The portal also contains a separate top-level Planner link. It was not opened.
The two destinations are distinguished by navigation position and link
element; this inspection covers only Me → Planner.

A value-free structural check found three visible headings and seventeen
visible section elements. Heading text was not retained because it could
include private calendar content. The UI contains two visible HTML tables;
the contents and semantic relationship of their cells were not inspected.

## 3. Calendar layout

The first visible table had nine rows with one cell per row. The second had
nine rows with thirty-one cells per row. Neither table had header cells; no
ARIA grid, row, column-header, or grid-cell roles were detected. This is
structural evidence only and does not establish that either table is a
calendar grid or identify a month/week/year view.

Weekday headers, visible date organization, displayed period, and calendar
view type remain **UNKNOWN**. No cell text or event date was read.

## 4. Visible categories and legends

No safe Me → Planner category or legend label was established. The previously
recorded Office, Absence, Earned Leaves, and Late filters refer to the
separate top-level Planner observation and are not attributed to this
subsection. No category was inferred from color.

## 5. Filters and controls

| Control | Safe observation | Tested |
|---|---|---|
| Me → Planner | Secondary-navigation link; became current after normal navigation. | Yes; navigation only. |
| Top-level Planner | A separate link with the same visible label is present in primary navigation. | No; deliberately not opened. |
| Other visible links | Thirty-two additional visible links were not transcribed because they may be event/task labels or other private content. | No. |
| Native buttons, forms, inputs, selects, textareas | None detected by the value-free visible DOM check. | No. |
| Calendar period, view, filter, or category controls | No safely identified label or purpose; link-based controls may exist. | No. |

There were thirty-four visible links in total, including the two Planner
navigation links. No action other than selecting Me and the Me secondary
Planner link was performed. No filters or date selections were changed.

## 6. Calendar content observations

Calendar table cells were not read. No employee names, event descriptions,
leave reasons, personal appointments, sensitive dates, or event values are
included in this document. The presence and meaning of any event/task
indicators remain **UNKNOWN**.

No visible ARIA alert, progress bar, or `aria-busy` state was detected. This
does not establish the absence of other loading, empty, or error states;
those states remain **UNKNOWN**.

## 7. Functional analysis

- **Observed purpose:** Me → Planner is a reachable Employee subsection.
- **Observed structure:** Two HTML tables and calendar-related page
  structure are present, but safe evidence does not establish their exact
  content, view type, or relationship.
- **Categories and filters:** No safe Me → Planner category, legend, or
  filter was identified. Top-level Planner observations are kept separate.
- **Actions:** Event/task creation, editing, deletion, recurrence,
  notifications, synchronization, and persistence were not tested.
- **Dependencies:** Original data ownership, database, APIs, and integrations
  are **UNKNOWN**.

## 8. Requirements

See `MPL-FR-001` and `MPL-FR-002` in
[02-functional-requirements.md](../02-functional-requirements.md). The first
records verified Employee navigation; the second is an explicitly proposed
replacement-navigation distinction between the two Planner destinations.

## 9. Business rules

No Me → Planner business rule was confirmed. Date organization, event/task
classification, leave rules, recurrence, notification, and persistence rules
remain **UNKNOWN**. See [03-business-rules.md](../03-business-rules.md).

## 10. RBAC observations

The Employee session can navigate to Me → Planner. Access to specific
calendar content or actions is **UNKNOWN**. Manager, HR, and Administrator
permissions are **UNKNOWN**. See [04-rbac-matrix.md](../04-rbac-matrix.md).

## 11. Data and API boundaries

The original Planner schema, API contracts, and data relationships are
**UNKNOWN**. No production API or database was accessed. No event/task model
or replacement endpoint is proposed from the available structural evidence.
See [06-database-design.md](../06-database-design.md) and
[07-api-specification.md](../07-api-specification.md).

## 12. Diagrams and workflows

See [Planner diagrams](../diagrams/employee-planner.md) and
[workflows/README.md](../workflows/README.md). Only the verified navigation
path is diagrammed. No calendar-content, create/edit, or approval workflow is
inferred.

## 13. Open questions

See `MPL-UNK-001` through `MPL-UNK-008` in
[08-open-questions.md](../08-open-questions.md). Unknowns include calendar
view and date organization, table semantics, categories, control purposes,
event/task behavior, permissions, failure states, and original data/API
design.

## 14. Evidence and privacy

- `FYHBA-MPL-001`: screenshot cropped to the Me secondary-navigation Planner
  link only.
- `FYHBA-MPL-002`: sanitized DOM-derived structural transcription; table
  cells, event details, dates, and unsafe labels are omitted.
- Raw Playwright captures remain local in the git-ignored `.playwright-mcp/`
  directory and must not be copied or committed.

See [evidence-register.md](../evidence/evidence-register.md) for capture
details and restrictions.
