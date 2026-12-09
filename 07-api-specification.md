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

## Me → Personal — replacement proposal only

No production endpoint was called or inferred from the page URL.

| Method | Proposed endpoint | Purpose | Request / response | Proposed permission | Status |
|---|---|---|---|---|---|
| GET | `/api/v1/me/personal` | Return the authenticated user's approved Personal view fields. | No request body. Response schema, field allowlist, and redaction rules require approval. | `personal:read:self` (PROPOSED; not verified) | PROPOSED replacement API only. |

No update, upload, or delete endpoint is specified. Any such endpoint must wait
for verified field ownership, authorization, validation, audit, and workflow
requirements. The original system's API remains UNKNOWN.

## Me → Contacts — replacement proposal only

No production endpoint was called or inferred from the page URL.

| Method | Proposed endpoint | Purpose | Request / response | Proposed permission | Status |
|---|---|---|---|---|---|
| GET | `/api/v1/me/contacts` | Return the authenticated user's approved Contacts view fields. | No request body. Response schema, field allowlist, and redaction rules require approval. | `contacts:read:self` (PROPOSED; not verified) | PROPOSED replacement API only. |

No write, upload, or delete endpoint is proposed. Original endpoints and
request/response schemas remain **UNKNOWN**.

## Me → Skills — replacement proposal only

No production endpoint was called or inferred from the page URL.

| Method | Proposed endpoint | Purpose | Request / response | Proposed permission | Status |
|---|---|---|---|---|---|
| GET | `/api/v1/me/skills` | Return the authenticated user's approved Skills view. | No request body. Response fields, privacy rules, and any proficiency model require approval. | `skills:read:self` (PROPOSED; not verified) | PROPOSED replacement API only. |

No write endpoint is proposed. Original Skills endpoints and request/response
schemas remain **UNKNOWN**.

## Me → Salary Details — replacement boundary

No production endpoint was called or inferred from the page URL. The original
Salary Details API and response schema remain **UNKNOWN**.

No replacement endpoint is proposed yet because safe inspection did not
establish field names, response scope, or authorization. Any future API must
be explicitly **PROPOSED** and wait for approved field-level privacy and
RBAC requirements. No financial write endpoint is specified.

## Me → Planner — API boundary

No production endpoint was called or inferred from the page URL. The original
Me → Planner API, request/response contracts, and permissions remain
**UNKNOWN**. No replacement endpoint is proposed because the observed view's
function, fields, categories, and data ownership were not established safely.

## Me → Expenses — API boundary

No production endpoint was called or inferred from the page URL. The original
Me → Expenses API, request/response contracts, and permissions remain
**UNKNOWN**. No replacement endpoint is proposed because financial fields,
data ownership, and authorization requirements were not established safely.

## Me → Documents — API boundary

No production endpoint was called or inferred from the page URL. The original
Me → Documents API, request/response contracts, and permissions remain
**UNKNOWN**. No replacement endpoint is proposed because document data,
ownership, and authorization requirements were not established safely.

## Me → Thanks — API boundary

No production endpoint was called or inferred from the page URL. The original
Me → Thanks API, request/response contracts, and permissions remain
**UNKNOWN**. No replacement endpoint is proposed because content, data
ownership, and authorization requirements were not established safely.

## Me → TDS Declaration — API boundary

No production endpoint was called or inferred from the page URL. The original
Me → TDS Declaration API, request/response contracts, and permissions remain
**UNKNOWN**. No replacement endpoint is proposed because declaration data,
ownership, and authorization requirements were not established safely.

## Me → Salary Loan — API boundary

No production endpoint was called or inferred from the page URL. The original
Me → Salary Loan API, request/response contracts, and permissions remain
**UNKNOWN**. No replacement endpoint is proposed because loan data, ownership,
and authorization requirements were not established safely.

## Top-level Documents — API boundary

No production endpoint was called or inferred from the page URL. The original
top-level Documents API, request/response contracts, and permissions remain
**UNKNOWN**. No replacement endpoint is proposed because document data,
ownership, and authorization requirements were not established safely.

## Top-level Thanks — API boundary

No production endpoint was called or inferred from the page URL. The original
top-level Thanks API, request/response contracts, and permissions remain
**UNKNOWN**. No replacement endpoint is proposed because content, ownership,
and authorization requirements were not established safely.

## Top-level Planner — API boundary

No production endpoint was called or inferred from the page URL. The original
top-level Planner API, request/response contracts, and permissions remain
**UNKNOWN**. No replacement endpoint is proposed because calendar data,
ownership, and authorization requirements were not established safely.

## Top-level Tasks — API boundary

No production endpoint was called or inferred from the page URL. The original
top-level Tasks API, request/response contracts, and permissions remain
**UNKNOWN**. No replacement endpoint is proposed because task data, ownership,
and authorization requirements were not established safely.
The seven observed subnavigation destinations do not establish separate API
operations or request/response behavior.

## Top-level Authorizations API boundary

No production endpoint was called or inferred from the page URL. The
original Authorizations API, request/response contracts, permissions, and
integrations remain **UNKNOWN**. The five visible submodules do not establish
separate API operations. No replacement endpoint is proposed.

## Top-level News, Reports, Notifications, and Org Chart — API boundary

No production endpoint was called or inferred from the page URLs. Original
endpoints, request/response contracts, data scopes, permissions, and
integrations remain **UNKNOWN** for all four modules. The visible page
structure and controls do not establish API operations. No replacement
endpoint is proposed.
