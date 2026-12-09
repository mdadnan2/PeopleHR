# FYHBA-TTASK-003 — Top-level Tasks submodule structural evidence

- **Classification:** Sanitized transcription of value-free structural
  inspection.
- **Application:** FYHBA PeopleHR production portal.
- **Account role:** Authenticated Employee session.
- **Capture date:** 2026-12-09.
- **Parent page title:** `People`.
- **Actual URL for all submodules:**
  `https://fyhba.peopleapps.in/Pages/LeftSegment/Task.aspx`.
- **Navigation path:** Authenticated Employee session → primary navigation →
  Tasks → visible Tasks subnavigation.

## Verified subnavigation

Each label below was selected through the visible UI and observed active.
The page title and URL did not change.

| Navigation label | Active state verified | Observation IDs |
|---|---|---|
| My Tasks | Yes | `TTASK-OBS-003`, `TTASK-OBS-004` |
| Overdue | Yes | `TTASK-OBS-005`, `TTASK-OBS-006` |
| New | Yes | `TTASK-OBS-007`, `TTASK-OBS-008` |
| Due Today | Yes | `TTASK-OBS-009`, `TTASK-OBS-010` |
| Upcoming | Yes | `TTASK-OBS-011`, `TTASK-OBS-012` |
| Completed | Yes | `TTASK-OBS-013`, `TTASK-OBS-014` |
| All Tasks | Yes | `TTASK-OBS-015`, `TTASK-OBS-016` |

The left navigation panel was scrolled to its bottom without scrolling the
main content. No label beyond these seven appeared in the inspected Employee
session (`TTASK-OBS-017`). This does not establish whether other roles or
states expose further entries.

## Aggregate visible structure

Counts are in this order: headings / sections / forms / buttons / links /
tables; lists / list items; inputs / selects / textareas; images. The button
count includes native buttons and elements with button role. Task/todo
markers are aggregate counts of visible class or ID values matching generic
terms; the actual values were not transcribed.

| Submodule | Counts | Task/todo markers in main area | ARIA roles | Task-list-like structure |
|---|---|---:|---|---|
| My Tasks | `1/0/0/1/54/0; 3/7; 0/0/0; 2` | 5 | `button: 1` | Detected; record presence indeterminate |
| Overdue | `1/0/0/1/53/0; 3/6; 0/0/0; 2` | 2 | `button: 1` | Detected; record presence indeterminate |
| New | `1/0/0/1/53/0; 3/6; 0/0/0; 2` | 2 | `button: 1` | Detected; record presence indeterminate |
| Due Today | `1/0/0/0/53/0; 3/5; 0/0/0; 2` | 2 | None detected | Detected; record presence indeterminate |
| Upcoming | `1/0/0/1/53/0; 3/6; 0/0/0; 2` | 2 | `button: 1` | Detected; record presence indeterminate |
| Completed | `1/0/0/1/53/0; 3/6; 0/0/0; 2` | 2 | `button: 1` | Detected; record presence indeterminate |
| All Tasks | `1/0/0/1/53/0; 3/6; 0/0/0; 2` | 2 | `button: 1` | Detected; record presence indeterminate |

No visible `aria-busy="true"` element, alert/status role, live region,
progressbar, or class/ID loading/spinner/loader match was detected in the
inspected views. These checks do not establish all loading, empty, error, or
accessibility behavior.

## Parent-page shared controls

The plus, Search, date-range, and Category controls were not activated.
Control types and states were inspected structurally only.

| Control | Structural observation | Accessible name and DOM state |
|---|---|---|
| Plus | Link-shaped control, as identified in the supplied parent view. | No safe accessible name was confirmed from inspected naming attributes. No disabled state was exposed by the link. |
| Search | Link-shaped control; no native search input was detected. | No safe accessible name was confirmed from inspected naming attributes. No disabled state was exposed by the link. |
| Date range | Native `button`, `type="button"`. | Enabled in the DOM. No explicit accessible-name attribute was detected; displayed date values were not read. |
| Category | Link-shaped control with generic visible label `Category`; no native `select` was detected. | Generic label is safe. No explicit accessible-name attribute or disabled state was detected. |

No control effect, search behavior, date calculation, category option, or
filter behavior was tested.

## Privacy and inspection limits

No task title, description, comment, attachment, assignee, due date, employee
value, task-row content, or task-level link label was read or recorded.
Navigation labels were retained without any adjacent badge values. No task
record or profile was opened. No plus, search, date-range, Category, sorting,
pagination, or task-level control was activated.

Task-list-like structure was detected from aggregate lists and generic
task/todo markers only. This does not establish that any submodule contains
task records or that a visually minimal area is empty.

No additional submodule screenshot was saved because the shared content area
may contain task or employee information. Existing parent navigation
screenshot `FYHBA-TTASK-001` remains separate and unchanged.

This file is a sanitized structural transcription, not a raw DOM capture.
