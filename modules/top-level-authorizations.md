# Top-level Authorizations

## 1. Inspection record

- **Application:** FYHBA PeopleHR production portal.
- **Account role:** Employee.
- **Capture date:** 2026-12-09.
- **Scope:** Top-level Authorizations and its visible subnavigation only.
- **Safety:** Read-only navigation and value-free structural inspection.
  No request, attendance, timesheet, logbook, expense, or employee-specific
  content was read or recorded. No control other than navigation was
  activated.
- **Evidence:** [Evidence register](../evidence/evidence-register.md),
  reviewed navigation-only screenshot
  [FYHBA-TAUTH-001](../screenshots/FYHBA-TAUTH-001.png), and sanitized
  structural transcription
  [FYHBA-TAUTH-002](../evidence/FYHBA-TAUTH-002-top-level-authorizations-submodules.redacted.md).

## 2. Scope and navigation distinction

**VERIFIED:** This record covers **Top-level Authorizations**, the
Authorizations item in primary navigation, and the five visible submodules
within that destination.

**VERIFIED:** Top-level Authorizations → Expenses is distinct from
[Me → Expenses](./employee-expenses.md). Top-level Tasks and Top-level
Planner are separate destinations and are not included here.

## 3. Parent page identity

- **VERIFIED:** Navigation path: Authenticated Employee session → primary
  navigation → Authorizations. The primary Authorizations item was active.
- **VERIFIED:** Page title: **People**. Actual URL reached through normal
  visible navigation:
  `https://fyhba.peopleapps.in/Pages/LeftSegment/Authorization.aspx`.
- **OBSERVED:** The route rendered its visible application structure in the
  available Employee session.
- **OBSERVED:** One visible heading was counted; its text was not transcribed.

## 4. Submodule discovery

**OBSERVED:** The initial screenshot description supplied with the task
identified five navigation labels: Leave & Other Event, Timesheet, Timesheet
- Week View, Logbook, and Expenses.

**VERIFIED:** Each of these five labels was selected through the visible
Authorizations subnavigation and became active. Each view rendered on the
same route with page title **People**.

**OBSERVED:** The subnavigation panel was scrolled to its bottom. No label
beyond the five listed appeared in the inspected Employee session.
**UNKNOWN:** Other roles or states may expose additional submodules.

## 5. Safe structural observations

Counts are in this order: headings / sections / forms / buttons / links /
tables; lists / list items; inputs / selects / textareas; images. The counts
cover visible elements across each page. Generic marker counts are counts of
visible content-area elements whose class or ID matched broad module-related
terms; no matching class or ID values were retained.

| Submodule | Navigation / rendering | Counts | ARIA roles | Generic content markers | Content structure |
|---|---|---|---|---:|---|
| Leave & Other Event | VERIFIED — active; OBSERVED — rendered | `1/0/0/1/26/0; 3/8; 0/0/0; 2` | `button: 1` | 4 | List-like structure detected; record presence UNKNOWN |
| Timesheet | VERIFIED — active; OBSERVED — rendered | `1/0/0/1/26/0; 3/8; 0/0/0; 2` | `button: 1` | 4 | List-like structure detected; record presence UNKNOWN |
| Timesheet - Week View | VERIFIED — active; OBSERVED — rendered | `1/0/0/0/18/0; 2/3; 0/0/0; 2` | None detected | 2 | List-like structure detected; record presence UNKNOWN |
| Logbook | VERIFIED — active; OBSERVED — rendered | `1/0/0/0/23/0; 3/5; 0/0/0; 2` | None detected | 3 | List-like structure detected; record presence UNKNOWN |
| Expenses | VERIFIED — active; OBSERVED — rendered | `1/0/0/0/23/0; 3/5; 1/0/0; 2` | None detected | 4 | List-like structure detected; record presence UNKNOWN |

**OBSERVED:** No native table, section, or form was detected in these views.
The list-like structure does not establish that the main area contains
records or is empty; content presence remains **UNKNOWN** because no record
content was read.

**OBSERVED:** No visible loading/spinner marker, `aria-busy="true"` element,
alert, status region, or progressbar was detected in the inspected views.
These checks do not establish all loading, empty, error, or accessibility
behavior.

## 6. Shared controls

Controls were not activated, opened, or changed. The initial screenshot
description supplied with the task lists Search, Select date range, Leave
Type, and Quick Filters. Live structural checks safely confirmed the
following:

| Control | Submodule observed | Safe type and accessible name | State |
|---|---|---|---|
| Leave Type | Leave & Other Event | Link-shaped custom control; generic visible label retained. | Disabled state not exposed. |
| Quick Filters | Leave & Other Event, Timesheet, Logbook, Expenses | Link-shaped custom control; generic visible label retained. | Disabled state not exposed. |
| Unnamed button | Leave & Other Event, Timesheet | Native `button`, `type="button"`, with button role; no safe accessible name confirmed. | Enabled in the DOM; purpose UNKNOWN. |
| Unnamed checkbox | Expenses | Native checkbox input; no safe accessible name confirmed. | Enabled in the DOM; purpose UNKNOWN. |
| Search | Initial screenshot description only | No live interactive control with a safely matching name was confirmed. | Type, name, and state UNKNOWN. |
| Select date range | Initial screenshot description only | No live interactive control with a safely matching name was confirmed. Date values were not read. | Type, name, and state UNKNOWN. |

The visible controls do not establish search, filtering, date selection, or
approval behavior. No search, filter, date, sorting, pagination, or
record-level control was activated.

## 7. Functional requirements

- **VERIFIED:** `TAUTH-FR-001` records the Employee session's ability to
  reach Top-level Authorizations through primary navigation.
- **VERIFIED:** `TAUTH-FR-002` records the Employee session's ability to
  select each of the five visible submodules and observe its active state.
- **UNKNOWN:** No request, approval, rejection, attendance, timesheet,
  logbook, or expense operation was tested.

See [functional requirements](../02-functional-requirements.md).

## 8. Role and permission observations

**VERIFIED:** The available Employee session could navigate to Top-level
Authorizations and each of the five visible submodules.

**UNKNOWN:** Access to any record or personal/financial content, data scope,
and authorization for any action remain unknown for Employee, Manager, HR,
and Administrator. Navigation visibility does not establish permission to
approve, reject, or process a record. See the [RBAC matrix](../04-rbac-matrix.md).

## 9. Business rules

No approval, leave, attendance, timesheet, logbook, or expense business rule
was verified. Eligibility, calculations, status transitions, routing,
reimbursement, and validation remain **UNKNOWN**. See
[business rules](../03-business-rules.md).

## 10. Original data model and API

**UNKNOWN:** The original Authorizations schema, record ownership,
relationships, retention, and data scope were not established. The
subnavigation labels do not establish database entities or fields; no
replacement entity is proposed. See
[database design](../06-database-design.md).

**UNKNOWN:** No production API was called or inferred. Original endpoints,
request/response contracts, integrations, and permissions remain unknown; no
replacement endpoint is proposed. See
[API specification](../07-api-specification.md).

## 11. Diagram and evidence

The [Top-level Authorizations diagram](../diagrams/top-level-authorizations.md)
shows only verified navigation from the Employee session through primary
navigation to the five visible submodules. It does not represent approval,
attendance, timesheet, logbook, expense, API, or database workflows.

## 12. Open questions

See `TAUTH-UNK-001` through `TAUTH-UNK-014` in
[open questions](../08-open-questions.md). They cover record content and
scope, submodule meanings, control effects, permissions, business rules,
page states/accessibility, and original data/API design.

## 13. Privacy and inspection limitations

- **VERIFIED:** No individual request, timesheet, logbook entry, expense,
  receipt, invoice, or employee record was opened.
- **VERIFIED:** No approval, rejection, submission, update, filter, date
  selection, search, download, print, or export action was performed.
- **UNKNOWN:** The visible list-like structures may contain sensitive
  information; actual record presence and contents were not inspected.
- **OBSERVED:** `FYHBA-TAUTH-001` contains only the active primary
  Authorizations item and the subnavigation panel. It was reviewed and
  contains no record content.
- **OBSERVED:** `FYHBA-TAUTH-002` is a sanitized aggregate transcription,
  not raw DOM or an HTML snapshot.
- Raw Playwright captures remain private in the git-ignored
  `.playwright-mcp/` directory and must not be copied into shareable
  documentation.
