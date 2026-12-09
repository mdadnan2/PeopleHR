# Top-level Planner

## 1. Inspection record

- **Application:** FYHBA PeopleHR production portal.
- **Account role:** Employee.
- **Capture date:** 2026-12-09.
- **Scope:** Top-level Planner primary navigation only.
- **Safety:** Read-only navigation and value-free structural inspection.
  Calendar cell text, event/task details, personal dates, employee values,
  and schedule content were not read or recorded. No calendar or content
  control was activated.
- **Evidence:** [Evidence register](../evidence/evidence-register.md);
  cropped primary-navigation screenshot
  [FYHBA-TPLAN-001](../screenshots/FYHBA-TPLAN-001.png) and sanitized
  structural transcription
  [FYHBA-TPLAN-002](../evidence/FYHBA-TPLAN-002-top-level-planner-dom.redacted.md).

## 2. Scope and navigation distinction

**VERIFIED:** This record covers **Top-level Planner**, the Planner item in
primary navigation. It is separate from **Me → Planner**, documented in
[the Me → Planner module](./employee-planner.md). Only the primary-navigation
item was selected for this inspection.

## 3. Navigation and page identity

- **VERIFIED:** Navigation path: Authenticated Employee session →
  Top-level primary navigation → Planner. The primary Planner item became
  active after selection.
- **VERIFIED:** The page title is **People** and the actual URL is
  `https://fyhba.peopleapps.in/Pages/LeftSegment/CompanyPlanner.aspx`.
- **OBSERVED:** The route rendered its page structure in the authenticated
  session. The page was identified without interacting with calendar content.

## 4. Safe structural observations

**OBSERVED:** Aggregate inspection found one visible heading, 13 sections,
one form, 21 links, 12 native tables, five native list elements, one checkbox
input, and two visible image elements. No visible native button, select, or
textarea was detected. The checkbox state, heading text, table contents,
list contents, non-navigation link labels, and image content were not
inspected.

**OBSERVED:** Twenty-five visible elements had a class or ID containing the
generic term `calendar`. This, together with the native tables, supports the
presence of calendar-like page structure; it does not establish table
semantics, a calendar view, or functionality.

**OBSERVED:** No visible ARIA roles were detected among the inspected set:
table, grid, row, columnheader, gridcell, tab, tabpanel, form, alert, status,
progressbar, button, textbox, feed, article, list, or listitem. No visible
`aria-busy="true"` element or `aria-live` region was found. These counts do
not establish loading, empty, error, or accessibility behavior.

**UNKNOWN:** The tables, lists, images, checkbox, and other links were not
interpreted. No table rows, calendar cells, event/task entries, or personal
schedules were inspected.

## 5. Functional analysis and requirements

- **VERIFIED:** `TPLAN-FR-001` records the Employee session's ability to
  reach Top-level Planner through primary navigation.
- **UNKNOWN:** Calendar period, date organization, view behavior, filters,
  event/task content, actions, scheduling, leave handling, and persistence
  were not established.
- **PROPOSED:** No replacement calendar or scheduling behavior is specified
  by this structural inspection.
- **UNKNOWN:** No Planner-specific business or validation rule was verified.

See [functional requirements](../02-functional-requirements.md) and
[business rules](../03-business-rules.md).

## 6. Role and permission observations

**VERIFIED:** Top-level Planner navigation was available in the inspected
Employee session. This does not establish access to event details, personal
schedules, or any action. Manager, HR, and Administrator permissions remain
**UNKNOWN**. See the [RBAC matrix](../04-rbac-matrix.md).

## 7. Original data model and API

**UNKNOWN:** The original Planner data model, ownership, relationships, and
retention rules were not established. No replacement entity or attributes
are proposed; see [database design](../06-database-design.md).

**UNKNOWN:** No production API was called or inferred. Original API
contracts, integrations, and permissions remain unknown; no replacement
endpoint is proposed. See [API specification](../07-api-specification.md).

## 8. Diagram and workflow

The [top-level Planner diagram](../diagrams/top-level-planner.md) and
[navigation record](../workflows/README.md) show only the verified primary
navigation path. No calendar, event/task, approval, or synchronization
workflow is inferred.

## 9. Open questions

See `TPLAN-UNK-001` through `TPLAN-UNK-008` in
[open questions](../08-open-questions.md). They cover calendar structure,
table semantics, period/view organization, event/task behavior, roles,
controls, page states/accessibility, and original data/API design.

## 10. Evidence and privacy limitations

- **OBSERVED:** `FYHBA-TPLAN-001` is cropped to the active primary
  navigation Planner item only; the screenshot was reviewed and contains no
  calendar content or personal schedule information.
- **OBSERVED:** `FYHBA-TPLAN-002` contains aggregate structural metadata
  only; it is not a raw DOM snapshot.
- **UNKNOWN:** The calendar-like structure may contain employee-specific
  schedule information. Cell text, dates, event/task details, names, leave
  reasons, and personal activities were deliberately not inspected or
  recorded.
- **VERIFIED:** No calendar control, event/task entry, or content-level
  action was activated, and no production data was modified.
- Raw browser captures remain private in the git-ignored `.playwright-mcp/`
  directory and must not be copied into shareable documentation.
