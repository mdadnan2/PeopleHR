# Discovery Register

| Module | Discovery status | Evidence / notes |
|---|---|---|
| Dashboard | Documented | `OBSERVED`; see [module notes](./modules/dashboard.md) and [redacted snapshot transcription](./evidence/dashboard.snapshot.redacted.md). |
| News | Identified; detailed documentation pending | Previously observed empty-state page. |
| Me — Planner | Identified; detailed documentation pending | Secondary section visible in Me navigation. |
| Me — Expenses | Identified; detailed documentation pending | Secondary section visible in Me navigation. |
| Me — Documents | Identified; detailed documentation pending | Secondary section visible in Me navigation. |
| Me — Personal | Identified; detailed documentation pending | Secondary section visible in Me navigation. |
| Me — Salary Details | Identified; detailed documentation pending | Secondary section visible in Me navigation. |
| Me — Contacts | Identified; detailed documentation pending | Secondary section visible in Me navigation. |
| Me — Skills | Identified; detailed documentation pending | Secondary section visible in Me navigation. |
| Me — Thanks | Identified; detailed documentation pending | Secondary section visible in Me navigation. |
| Me — TDS Declaration | Identified; detailed documentation pending | Secondary section visible in Me navigation. |
| Me — Salary Loan | Identified; detailed documentation pending | Secondary section visible in Me navigation. |
| Documents | Identified; detailed documentation pending | Previously observed company-document page with no documents listed. |
| Thanks | Identified; detailed documentation pending | Previously observed posts and Give Thanks / Add Comment affordances. |
| Planner | Identified; detailed documentation pending | Previously observed annual calendar and event/task filters. |
| Tasks | Identified; detailed documentation pending | Previously observed task categories and empty list. |
| Authorizations — Leave / Other Event Requests | Identified; detailed documentation pending | Previously observed request list and related filter controls. |
| Authorizations — Timesheet | Identified; detailed documentation pending | Subsection visible; not inspected. |
| Authorizations — Timesheet - Week View | Identified; detailed documentation pending | Subsection visible; not inspected. |
| Authorizations — Logbook | Identified; detailed documentation pending | Subsection visible; not inspected. |
| Authorizations — Expenses | Identified; detailed documentation pending | Subsection visible; not inspected. |
| Reports | Identified; detailed documentation pending | Previously observed report catalog. |
| Notifications | Identified; detailed documentation pending | Previously observed notification page and filters. |
| Org Chart | Identified; detailed documentation pending | Previously observed chart and filter controls. |

## Dashboard findings

| Finding ID | Classification | Summary | Evidence |
|---|---|---|---|
| DASH-OBS-001 | OBSERVED | Dashboard is a top-level navigation destination at `/Pages/LeftSegment/PeopleNewDashboard.aspx`. | Dashboard page snapshot, referenced in `modules/dashboard.md`. |
| DASH-OBS-002 | OBSERVED | A signed-in employee summary and labeled profile attributes are displayed; personal values are intentionally omitted from documentation. | Same snapshot. |
| DASH-OBS-003 | OBSERVED | The page displays attendance totals, time-in/time-out affordances, and today's time entries. | Same snapshot. |
| DASH-OBS-004 | OBSERVED | The page includes working-hours and on-time-arrival summary panels. | Same snapshot. |
| DASH-OBS-005 | OBSERVED | The page includes team leave, pending leave approval, holiday, leave-balance, and other-event areas. | Same snapshot. |
| DASH-OBS-006 | UNKNOWN | Meaning/effect of unlabeled controls and the behavior of attendance and event-request affordances were not tested. | Read-only boundary. |
