# FYHBA-TAUTH-002 — Top-level Authorizations submodule evidence

- **Classification:** Sanitized transcription of value-free structural
  inspection.
- **Application:** FYHBA PeopleHR production portal.
- **Account role:** Authenticated Employee session.
- **Capture date:** 2026-12-09.
- **Page title:** `People`.
- **Actual URL for all inspected submodules:**
  `https://fyhba.peopleapps.in/Pages/LeftSegment/Authorization.aspx`.
- **Navigation path:** Authenticated Employee session → primary navigation
  → Authorizations → visible Authorizations subnavigation.

## Navigation verification

The primary Authorizations item was active. Each label below was selected
through the visible subnavigation and observed active. The page title and
URL remained unchanged.

| Submodule | Active state verified | Page rendered |
|---|---|---|
| Leave & Other Event | Yes | Yes |
| Timesheet | Yes | Yes |
| Timesheet - Week View | Yes | Yes |
| Logbook | Yes | Yes |
| Expenses | Yes | Yes |

The left-side subnavigation panel was scrolled to its bottom. No additional
label beyond these five appeared in the inspected Employee session. Other
roles or states were not checked.

## Aggregate visible structure

Counts are in this order: headings / sections / forms / buttons / links /
tables; lists / list items; inputs / selects / textareas; images. Counts
include visible navigation and page elements. Generic marker counts include
only counts of class/ID matches in the visible content area; the matching
values were not retained.

| Submodule | Counts | ARIA roles | Generic content markers | List/table-like structure |
|---|---|---|---:|---|
| Leave & Other Event | `1/0/0/1/26/0; 3/8; 0/0/0; 2` | `button: 1` | 4 | List-like detected; record presence indeterminate |
| Timesheet | `1/0/0/1/26/0; 3/8; 0/0/0; 2` | `button: 1` | 4 | List-like detected; record presence indeterminate |
| Timesheet - Week View | `1/0/0/0/18/0; 2/3; 0/0/0; 2` | None detected | 2 | List-like detected; record presence indeterminate |
| Logbook | `1/0/0/0/23/0; 3/5; 0/0/0; 2` | None detected | 3 | List-like detected; record presence indeterminate |
| Expenses | `1/0/0/0/23/0; 3/5; 1/0/0; 2` | None detected | 4 | List-like detected; record presence indeterminate |

No visible native table, section, or form was detected. No visible
loading/spinner marker, `aria-busy="true"` element, alert, status region, or
progressbar was detected in the inspected views. These checks do not
establish all loading, empty, error, or accessibility behavior.

## Shared controls

The initial screenshot description supplied with the task lists Search,
Select date range, Leave Type, and Quick Filters. The live structural
inspection confirmed the following without activating any control:

| Control | Submodule observed | Safe structural metadata |
|---|---|---|
| Leave Type | Leave & Other Event | Link-shaped custom control; generic visible label. Disabled state not exposed. |
| Quick Filters | Leave & Other Event, Timesheet, Logbook, Expenses | Link-shaped custom control; generic visible label. Disabled state not exposed. |
| Unnamed button | Leave & Other Event, Timesheet | Native `button`, `type="button"`, button role; enabled in DOM; no safe accessible name confirmed. |
| Unnamed checkbox | Expenses | Native checkbox input; enabled in DOM; no safe accessible name confirmed. |
| Search | Screenshot description only | No live control with a safely matching name was confirmed; type/state remain unknown. |
| Select date range | Screenshot description only | No live control with a safely matching name was confirmed; type/state remain unknown. No date values were read. |

No visible control was activated, opened, or changed. The purposes and effects
of these controls remain unknown.

## Privacy and limitations

No employee name or identifier, leave date or reason, attendance value, work
hour, timesheet value, logbook text, expense amount, transaction reference,
receipt, invoice, approval comment, or record content was read or recorded.
List-like structure does not establish that records are present or absent.
The supplied screenshot's heading description was not independently
confirmed; only the aggregate heading count was retained.

`FYHBA-TAUTH-001` is a reviewed navigation-only composite. This file is a
sanitized transcription, not raw DOM or an HTML snapshot.
