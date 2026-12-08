# Dashboard Module

## A. Module Overview

- **Module name:** Dashboard.
- **Purpose — OBSERVED:** The landing page presents an employee-specific
  overview with attendance, work-time, leave/event, and team-summary areas.
- **Business functionality — OBSERVED:** Profile summary, today's attendance
  entries, work/break totals, working-hours and punctuality summaries, team
  leave / pending-approval areas, holiday and leave/event balance summaries,
  and a Request Other Events affordance are visible.
- **Target users — OBSERVED:** A signed-in employee can view a personalized
  Dashboard. Other target roles and their data scope are **UNKNOWN**.
- **Related modules — OBSERVED:** Primary navigation exposes News, Me,
  Documents, Thanks, Planner, Tasks, Authorizations, Reports, Notifications,
  and Org Chart. Dashboard data relationships to these modules are
  **INFERRED** and require domain confirmation.

## B. Navigation and Page Structure

- **Navigation location — OBSERVED:** Top-level left-side navigation, link
  labelled `Dashboard`.
- **Page URL — OBSERVED:** `https://fyhba.peopleapps.in/Pages/LeftSegment/PeopleNewDashboard.aspx`
- **Page hierarchy — OBSERVED:** Authenticated portal → Dashboard.
- **Tabs and subsections — OBSERVED:** A `My Dashboard` link is visible;
  its behavior was not tested. Dashboard content is arranged as profile,
  attendance, work-time summaries, team leave/approval, holiday, and
  other-event areas.
- **Navigation relationships — OBSERVED:** The same page exposes top-level
  links to News, Me, Documents, Thanks, Planner, Tasks, Authorizations,
  Reports, Notifications, and Org Chart.

## C. UI Components

| Component | Observation |
|---|---|
| Profile summary | **OBSERVED:** Signed-in employee name/role and labeled contact/emergency/reporting attributes are displayed. Values are intentionally omitted. |
| Attendance summary | **OBSERVED:** Date, total work time, total break time, time-in/time-out placeholders, and today's entry list are present. |
| Attendance affordances | **OBSERVED:** `Tap In` and `Tap Out` labels are visible. Whether they are buttons and their effects are **UNKNOWN**; neither was activated. |
| Work-time panels | **OBSERVED:** `Average Daily Working Hours` and `On-time Arrival` panels are visible. |
| Leave/team panels | **OBSERVED:** Team Members On Leave and Leave Approval Pending areas are visible. |
| Holiday / balance panels | **OBSERVED:** Holiday, leave-category balance, and Other Events content areas are visible. |
| Other-event affordance | **OBSERVED:** `Request Other Events` is visible. Its interaction and workflow are **UNKNOWN**; it was not activated. |
| Forms and inputs | **OBSERVED:** No conventional data-entry form was visible. One checked checkbox with no visible label was present; its purpose is **UNKNOWN**. |
| Tables/charts | **OBSERVED:** Multiple table/chart containers are present, including attendance and summary areas. Their detailed schema is not exposed by the snapshot. |
| Search, filters, date picker, pagination | **OBSERVED:** None were visible in the captured Dashboard content. |
| Loading/error/empty states | **UNKNOWN:** No explicit Dashboard loading or error message was visible in the captured snapshot. Empty-state behavior was not established. |

## D. Field Specification

Requiredness and editability are not inferred from display labels. No values
containing personal information are recorded here.

| Field name | Input type | Required | Default value | Editable | Validation | Description |
|---|---|---|---|---|---|---|
| Employee name | Display text | Unknown | Not recorded | Unknown | Unknown | Signed-in employee summary. |
| Job title / role | Display text | Unknown | Not recorded | Unknown | Unknown | Role/title displayed with the profile summary. |
| Official Email | Display text | Unknown | Redacted | Unknown | Unknown | Contact attribute label displayed in profile summary. |
| Work Phone | Display text | Unknown | Redacted | Unknown | Unknown | Contact attribute label displayed in profile summary. |
| Personal Email | Display text | Unknown | Redacted | Unknown | Unknown | Contact attribute label displayed in profile summary. |
| Personal Mobile | Display text | Unknown | Redacted | Unknown | Unknown | Contact attribute label displayed in profile summary. |
| Emergency Contact | Display text | Unknown | Redacted | Unknown | Unknown | Emergency contact attribute label displayed in profile summary. |
| Emergency Mobile | Display text | Unknown | Redacted | Unknown | Unknown | Emergency mobile attribute label displayed in profile summary. |
| Blood Group | Display text | Unknown | Redacted | Unknown | Unknown | Blood group attribute label displayed in profile summary. |
| Reporting Manager | Display text | Unknown | Not recorded | Unknown | Unknown | Reporting manager attribute label displayed in profile summary. |
| Dashboard date | Display text | Unknown | Current dashboard date was displayed; exact value omitted | Unknown | Unknown | Date associated with attendance summary. |
| Total Work Time | Display text | Unknown | Not recorded | Unknown | Unknown | Aggregated attendance measure; formula unknown. |
| Total Break Time | Display text | Unknown | Not recorded | Unknown | Unknown | Aggregated break measure; formula unknown. |
| Time In / Time Out | Display text / affordance | Unknown | Blank placeholders were visible | Unknown | Unknown | Attendance times and adjacent Tap In/Tap Out labels. |
| Today's Entries | Display list | Unknown | Existing entries were visible; values omitted | Unknown | Unknown | Same-day attendance entry summary. |
| Unlabeled checkbox | Checkbox | Unknown | Checked | Unknown | Unknown | Purpose and effect unknown; not activated. |
| Leave/event balance values | Display text | Unknown | Not recorded | Unknown | Unknown | Category, booked, and remaining balance concepts. |
| Request Other Events | Link/button-like affordance | Unknown | N/A | Unknown | Unknown | Entry point appears to relate to other-event requests; workflow unverified. |

## E. Table Specification

| Table / panel | Visible columns or data | Search | Sorting | Pagination | Empty state |
|---|---|---|---|---|---|
| Today's Entries | **OBSERVED:** Time-entry values are displayed as a list; column labels were not visible. | Not visible | Unknown | Unknown | Unknown |
| Average Daily Working Hours | **OBSERVED:** Summary panel and a table/chart container. Detailed columns not exposed. | Not visible | Unknown | Unknown | Unknown |
| On-time Arrival | **OBSERVED:** Percentage summary panel and a table/chart container. Detailed columns not exposed. | Not visible | Unknown | Unknown | Unknown |
| Team Members On Leave | **OBSERVED:** Panel and table container. Column labels/rows not exposed. | Not visible | Unknown | Unknown | Unknown |
| Leave Approval Pending | **OBSERVED:** Panel and table container. Column labels/rows not exposed. | Not visible | Unknown | Unknown | Unknown |
| Holiday / leave summary | **OBSERVED:** Holiday and leave-category balance areas. Table schema not exposed. | Not visible | Unknown | Unknown | Unknown |

## F. Functional Requirements

See [02-functional-requirements.md](../02-functional-requirements.md) for
the tracked requirement IDs DASH-FR-001 through DASH-FR-006.

## G. Business Rules

- **OBSERVED:** The UI distinguishes work time from break time and presents
  today's entries separately.
- **OBSERVED:** Leave/event summaries expose category and booked/remaining
  concepts.
- **UNKNOWN:** No calculation, accrual, eligibility, rounding, cutoff, or
  attendance-correction rules can be confirmed from this view.
- **INFERRED:** The dashboard composes data owned by attendance, employee,
  leave/event, and possibly planner domains. This is a replacement design
  hypothesis, not a claim about the original implementation.

See [03-business-rules.md](../03-business-rules.md).

## H. Workflow Documentation

### Safe observed workflow

```mermaid
flowchart TD
    A[Authenticated portal] --> B[Open Dashboard from primary navigation]
    B --> C[Read profile and summary panels]
```

**OBSERVED:** Navigation to and reading the Dashboard were possible.

**UNKNOWN / NOT TESTED:** Tap In, Tap Out, and Request Other Events workflows.
These controls were deliberately not activated because they could alter
production attendance or initiate a request.

## I. Permissions and Roles

| Role | Dashboard permission |
|---|---|
| Employee | **OBSERVED:** Dashboard was visible in the authenticated employee session. Whether access is limited to own data is **UNKNOWN**. |
| Manager | **UNKNOWN** |
| HR | **UNKNOWN** |
| Administrator | **UNKNOWN** |

The visible team leave and pending-approval panels do not establish which
roles may view their underlying records.

## J. Database Design

The original schema is **UNKNOWN**. The following is **PROPOSED** for the
replacement HRMS only:

| Proposed entity | Example attributes | Keys / relationships |
|---|---|---|
| Employee | `id`, permitted profile attributes | `id` primary key |
| AttendanceEntry | `id`, `employeeId`, entry type, timestamp | `employeeId` foreign key to Employee |
| WorkSummary | `id`, `employeeId`, period, work/break totals | `employeeId` foreign key; derivation rules TBD |
| LeaveBalance | `id`, `employeeId`, category, period, booked, remaining | `employeeId` foreign key |
| LeaveRequest | `id`, `employeeId`, approver reference, requested period | Employee and approver relationships; workflow states TBD |
| Holiday | `id`, date, calendar, label | Primary key; calendar relationship TBD |

No original primary keys, foreign keys, constraints, indexes, or storage
structures were observed. Proposed Prisma models are deferred until cross-module
relationships and business rules are confirmed.

## K. API Blueprint

All endpoints are **PROPOSED**, are for the replacement HRMS only, and were
not called against production.

| Method / endpoint | Purpose | Request | Response | Proposed permission |
|---|---|---|---|---|
| `GET /api/v1/dashboard/overview` | Return the authenticated user's summary panels. | No body; optional period query TBD. | Profile-safe summary and available panels. | `dashboard:read:self` |
| `GET /api/v1/dashboard/attendance` | Return attendance totals and entries. | Proposed `from` / `to` query. | Entries and totals with calculation metadata. | `attendance:read:self` |
| `GET /api/v1/dashboard/leave-balances` | Return leave/event balance summaries. | No body. | Categories and balance summaries. | `leave:read:self` |
| `GET /api/v1/dashboard/team-summary` | Return authorized team leave/approval counts. | Period query TBD. | Minimized aggregate summary. | `dashboard:read:team` |

Schemas, date semantics, error responses, pagination, and actual permission
names are **UNKNOWN** and require design review.

## L. Dependencies

- **OBSERVED:** Dashboard content includes profile, attendance, leave/event,
  holiday, and team-summary information.
- **INFERRED:** Replacement dependencies likely include Employee, Attendance,
  Leave/Other Events, and Holiday/Planner domains.
- **UNKNOWN:** Whether the original portal reads these from shared services,
  replicated data, or precomputed aggregates.

## M. Open Questions

See [08-open-questions.md](../08-open-questions.md), DASH-UNK-001 through
DASH-UNK-009. Key unknowns include the calculations, the unlabeled checkbox,
action behavior, role-based visibility, table schemas, and error/loading states.

## N. Evidence Register

| Screenshot filename | Page URL | Page snapshot | Observation date | Finding ID |
|---|---|---|---|---|
| Not captured; avoiding unnecessary retention of personal information. | `https://fyhba.peopleapps.in/Pages/LeftSegment/PeopleNewDashboard.aspx` | [Redacted snapshot transcription](../evidence/dashboard.snapshot.redacted.md). Existing raw local snapshots: `../../.playwright-mcp/page-2026-12-07T18-57-14-215Z.yml` and `../../.playwright-mcp/page-2026-12-07T18-59-11-094Z.yml`; they may contain personal data and must not be distributed. | 2026-12-08 | DASH-OBS-001 through DASH-OBS-006 |
