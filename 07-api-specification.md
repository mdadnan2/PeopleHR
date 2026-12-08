# API Specification

All endpoints below are **PROPOSED for the replacement HRMS**. They are not
observed People HR endpoints. No production API was called.

| Method | Endpoint | Purpose | Request | Response | Proposed permission |
|---|---|---|---|---|---|
| GET | `/api/v1/dashboard/overview` | Retrieve the signed-in user's dashboard summary. | No body; optional date/period query only after requirements are confirmed. | Profile summary and available dashboard sections. | `dashboard:read:self` |
| GET | `/api/v1/dashboard/attendance` | Retrieve attendance totals and entries for a permitted period. | Query: `from`, `to` (proposed ISO dates). | Totals and entries, with calculation metadata. | `attendance:read:self` |
| GET | `/api/v1/dashboard/leave-balances` | Retrieve the signed-in user's leave/event balances. | No body. | Category and balance summaries. | `leave:read:self` |
| GET | `/api/v1/dashboard/team-summary` | Retrieve team leave and pending-approval summaries where permitted. | Optional period query, to be confirmed. | Aggregated team summary, minimized to authorized data. | `dashboard:read:team` |

Request and response schemas are placeholders. Field-level privacy, date
semantics, pagination, errors, and permission mapping remain open questions.
