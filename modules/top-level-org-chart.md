# Top-level Org Chart

## 1. Inspection record

- **Application:** FYHBA PeopleHR production portal.
- **Account role:** Employee.
- **Capture date:** 2026-12-09.
- **Scope:** Top-level Org Chart navigation and safe control-panel
  structure.
- **Safety:** No chart node, employee profile, employee name, photograph,
  job title, reporting relationship, location assignment, or department
  assignment was inspected or recorded. No chart control was activated.
- **Evidence:** [Evidence register](../evidence/evidence-register.md),
  reviewed navigation-only screenshot
  [FYHBA-TORG-001](../screenshots/FYHBA-TORG-001.png), and sanitized
  structural transcription
  [FYHBA-TORG-002](../evidence/FYHBA-TORG-002-top-level-org-chart-dom.redacted.md).

## 2. Scope and distinction

**VERIFIED:** This record covers the **Org Chart** item in primary
navigation. The chart and its controls are not treated as verified
employee-data access or hierarchy semantics.

## 3. Navigation and page identity

- **VERIFIED:** Navigation path: Authenticated Employee session → primary
  navigation → Org Chart. The primary Org Chart item became active after
  selection.
- **VERIFIED:** Page title: **People**. Actual URL reached through the
  visible link:
  `https://fyhba.peopleapps.in/Pages/LeftSegment/OrganisationChart.aspx`.
- **OBSERVED:** A visible generic heading, **Organisation Chart**, was
  present. One other heading was counted but its text was not retained.

## 4. Safe structural observations

**OBSERVED:** No native section, form, or table was detected. The safe
control-panel inspection found one text input, three native selects, one
checkbox input, five input-type buttons, and two native buttons. The
chart-like region's node, row, image, employee, and relationship counts
were deliberately not collected.

**OBSERVED:** A chart-like structural region and a scrollable container
associated with it were detected using layout metadata only. No chart
contents, employee counts, update dates, or dynamic organization metadata
were read.

## 5. Controls

| Visible label | Structural type | Safe observation |
|---|---|---|
| Search by Name | Text input with a visible label | Present; no text was entered and no value was read. Programmatic label association was not confirmed. |
| Location | Native select | Present; no option was opened and no selection value was read. |
| Department | Native select | Present; no option was opened and no selection value was read. |
| Job Role | Native select | Present; no option was opened and no selection value was read. |
| Show future starters | Checkbox input | Present; checked state was not read or changed. |
| Clear Filters | `input` of type `button` | Present; not activated. |
| Download PDF | Link | Present; not activated; no download was initiated. |
| Preview PDF | Link | Present; not activated; no preview was opened. |
| Zoom In / Zoom Out | Native buttons | Present; neither was activated. |
| Orientation controls | UNKNOWN | No orientation control label was safely confirmed. Four additional input-type buttons were not classified or activated. |

Visible filter labels were adjacent to corresponding native selects; their
programmatic label associations were not established. No control was
changed, opened, or activated.

## 6. Submodule discovery

**OBSERVED:** The primary navigation item was the only verified navigation
destination. No additional navigation landmark or tab destination was
detected within the inspected page. The filter and chart controls are not
documented as submodules.

## 7. Page-state observations

**OBSERVED:** No visible busy/loading marker, alert, status region,
progressbar, or live region was detected. These checks do not establish
all loading or error behavior.

## 8. Functional requirements

- **VERIFIED:** `TORG-FR-001` records the Employee session's ability to
  reach Top-level Org Chart through primary navigation.
- **UNKNOWN:** Search, filters, orientation, future-starter inclusion,
  PDF actions, zoom behavior, and chart hierarchy behavior were not tested.

See [functional requirements](../02-functional-requirements.md).

## 9. Role and permission observations

**VERIFIED:** Org Chart navigation was available in the inspected Employee
session. Access to employee information and Manager, HR, or Administrator
permissions remain **UNKNOWN**. Navigation visibility does not establish
record access or action authorization.

See the [RBAC matrix](../04-rbac-matrix.md).

## 10. Business rules

No organization hierarchy, reporting, future-starter, filtering,
orientation, export, or validation rule was verified. These remain
**UNKNOWN**; see [business rules](../03-business-rules.md).

## 11. Original data model

**UNKNOWN:** Original organization data, ownership, relationships, source,
and retention were not established. No replacement entity or hierarchy is
proposed; see [database design](../06-database-design.md).

## 12. Original API

**UNKNOWN:** No production API was called or inferred from the page URL.
Original endpoints, contracts, and permissions remain unknown; no
replacement endpoint is proposed. See [API specification](../07-api-specification.md).

## 13. Diagram and evidence references

The [Top-level Org Chart diagram](../diagrams/top-level-org-chart.md)
shows only the verified primary-navigation path. It does not represent
chart nodes, reporting relationships, or control workflows.

## 14. Open questions

See `TORG-UNK-001` through `TORG-UNK-008` in
[open questions](../08-open-questions.md). They cover orientation,
filters, chart hierarchy/data scope, search, PDF/zoom actions, permissions,
page states, and original data/API design.

## 15. Privacy and inspection limitations

- **VERIFIED:** Search was not used; filters, checkbox, orientation,
  Clear Filters, PDF links, and zoom controls were not activated.
- **VERIFIED:** No employee node, profile, name, photograph, title,
  relationship, location, or department assignment was inspected or
  recorded.
- **OBSERVED:** `FYHBA-TORG-001` is cropped to the active primary Org Chart
  item only and was visually reviewed.
- **OBSERVED:** `FYHBA-TORG-002` is a sanitized aggregate transcription,
  not raw DOM or an HTML snapshot.
- Raw browser captures remain private in the git-ignored `.playwright-mcp/`
  directory and must not be copied into shareable documentation.
