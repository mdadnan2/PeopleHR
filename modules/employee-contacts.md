# Me → Contacts

## Inspection record

- **Application:** FYHBA PeopleHR production portal.
- **Account role:** Employee.
- **Capture date:** 2026-12-09.
- **URL reached through normal navigation:** `https://fyhba.peopleapps.in/Pages/LeftSegment/MyDetails.aspx`.
- **Scope:** Me → Contacts only. No other Me subsection was opened.
- **Safety:** Read-only navigation and inspection. No field was changed and no
  edit, add, delete, dropdown, or submit action was activated.
- **Evidence:** [Evidence register](../evidence/evidence-register.md);
  sanitized DOM-derived transcription
  [FYHBA-CON-002](../evidence/FYHBA-CON-002-contacts-dom.redacted.md).

## A. Navigation and page structure

**Verified path:** Authenticated portal → Me → Contacts. Selecting Contacts
made that secondary-navigation item active. The URL remained
`MyDetails.aspx`; no Contacts-specific URL was observed. The browser title is
**People**.

No breadcrumb was observed. Three visible `h1`–`h6` elements were present;
their text is omitted to avoid recording private employee/contact values. The
visible hierarchy is:

1. Portal header and primary navigation.
2. Employee summary/profile area; employee-specific values are omitted.
3. Me secondary navigation, including Contacts.
4. Contacts content form containing address and phone/email controls.
5. A visible **Family / Emergency Contacts** section heading and **Add New**
   link.

Recognized visible field/section text included Current Address, Permanent
Address, Work Phone, Mobile, Personal Mobile Number, Personal Email, Address,
and Family / Emergency Contacts. No loading, empty, or in-page error state
was observed. Failure states are **NOT VERIFIED**.

### Navigation inventory

| Item | Visible destination/state | Tested |
|---|---|---|
| Me | `MyDetails.aspx` | Yes; opened through the primary navigation. |
| Contacts | `#`; active secondary-navigation item | Yes; selected and verified active. |
| Other Me subsections | Visible in secondary navigation | No; out of scope and not opened. |
| Other primary navigation links | Visible in the portal shell | No; not opened during this module. |

## B. Visible fields and controls

No field values, names, phone numbers, email addresses, addresses, or
relationship values are reproduced. The inspected Contacts form contains
thirteen visible controls: nine text inputs and four textareas. All thirteen
had `disabled=false` and `required=false` in the DOM. Two address textareas
had `readOnly=true`; the other eleven controls were not read-only in the DOM.
This does not prove that they can be changed or saved.

| Visible label | Component / DOM type | Required marker / native required | Observed state | Placeholder |
|---|---|---|---|---|
| Current Address | Textarea | No / false | Read-only in DOM; not disabled. | None observed. |
| Permanent Address | Textarea | No / false | Read-only in DOM; not disabled. | None observed. |
| Work Phone | Text input with an international-phone widget wrapper | No / false | Not read-only in DOM; not disabled. Country/dropdown behavior not inspected. | None observed. |
| Mobile | Text input with an international-phone widget wrapper | No / false | Not read-only in DOM; not disabled. Country/dropdown behavior not inspected. | None observed. |
| Personal Mobile Number | Text input with an international-phone widget wrapper | No / false | Not read-only in DOM; not disabled. Country/dropdown behavior not inspected. | None observed. |
| Personal Email | Text input | No / false | Not read-only in DOM; not disabled. | None observed. |
| Additional contact field 1 — label withheld | Text input | Not established / false | Not read-only in DOM; not disabled. | None observed. |
| Additional contact field 2 — label withheld | Text input | Not established / false | Not read-only in DOM; not disabled. | None observed. |
| Additional contact field 3 — label withheld | Text input | Not established / false | Not read-only in DOM; not disabled. | None observed. |
| Additional contact field 4 — label withheld | Text input | Not established / false | Not read-only in DOM; not disabled. | None observed. |
| Additional contact field 5 — label withheld | Textarea | Not established / false | Not read-only in DOM; not disabled. | None observed. |
| Additional contact field 6 — label withheld | Text input | Not established / false | Not read-only in DOM; not disabled. | None observed. |
| Address | Textarea | No / false | Not read-only in DOM; not disabled. | None observed. |

Six additional field-label nodes were not transcribed because their text could
not be safely separated from private contact information. Their exact labels,
purposes, grouping, and relationship to the Family / Emergency Contacts
section remain **UNKNOWN**. No select element was observed. Three phone fields
use a wrapper with an `allow-dropdown` class; no country selector was opened
and its options are **UNKNOWN**.

The DOM contained visible label elements, but none of the thirteen inspected
controls had a programmatically associated label. No `aria-label`,
`aria-labelledby`, or title-based accessible name was found on those
controls. Keyboard and screen-reader behavior were not tested. No placeholder
or visible validation message was observed; client/server validation is
**UNKNOWN**.

## C. Buttons, links, icons, and actions

| Control | Visible state / purpose indicated by UI | Tested |
|---|---|---|
| Me → Contacts navigation | Link with `href="#"`; becomes the active secondary-navigation item. | Yes; navigation only. |
| Add New | Link with `href="#"`; label suggests adding a contact. Actual effect and permission are unknown. | No. |
| Two address-edit-style icon links | `href="#"`; no accessible name or title. Their effect is unknown. | No. |
| Thirteen `icntime` icon links | `href="#"`; no accessible name or title. Their effect is unknown. | No. |
| Phone country-selector affordances | International-phone wrapper indicates an allow-dropdown control; no selector was opened. | No. |
| Save / Submit / Delete | No visible native button or labeled control with these names was observed. Other icon effects are unknown. | No. |

Visible links do not establish permission or successful operation. No action
with a possible data-change effect was activated.

## D. Functional analysis

- **Observed purpose:** Display employee address and phone/email fields and a
  Family / Emergency Contacts section.
- **Contact categories:** The section heading explicitly combines “Family” and
  “Emergency Contacts.” No individual relationship categories or relationship
  values were safely established.
- **Employee-facing access:** The available Employee session can open and view
  the Contacts panel. Whether the displayed data is restricted to the signed-in
  employee is **UNKNOWN**.
- **Edit/add behavior:** Some controls appear enabled in the DOM and edit/add
  affordances are visible. Actual editability, save behavior, authorization,
  validation, and persistence are **UNKNOWN**.
- **Dependencies:** The UI does not establish original backend, API,
  database, ownership, retention, or integration behavior.

## E. Requirements, business rules, and RBAC

- Requirements: `CON-FR-001` through `CON-FR-003` in
  [02-functional-requirements.md](../02-functional-requirements.md).
- Business rules: no Contacts-domain or validation business rule was
  confirmed. See [03-business-rules.md](../03-business-rules.md).
- RBAC: access is verified only for this Employee session. Other role
  permissions, self-only scope, and field-level permissions are
  **UNKNOWN**. See [04-rbac-matrix.md](../04-rbac-matrix.md).

## F. Data and API boundaries

The original database and APIs are **UNKNOWN**; no production API or database
was accessed. The UI concepts and a separately labelled replacement-only
`EmployeeContact` proposal are in
[06-database-design.md](../06-database-design.md). The
[API specification](../07-api-specification.md) contains only a proposed
read endpoint; no write endpoint is specified.

## G. Diagrams and workflow

See [Contacts diagrams](../diagrams/employee-contacts.md) and
[workflows/README.md](../workflows/README.md). Only the observed read-only
navigation path is shown as a workflow. Add/edit/save behavior and data
relationships are not diagrammed because they were not verified.

## H. Open questions

See `CON-UNK-001` through `CON-UNK-010` in
[08-open-questions.md](../08-open-questions.md). Key unknowns include
self-only data scope, the withheld field labels, edit/add effects, validation,
relationship categories, field accessibility, and original data/API design.

## I. Evidence and privacy

- `FYHBA-CON-001`: sanitized screenshot cropped to the Contacts navigation
  tab only; no employee or contact values.
- `FYHBA-CON-002`: redacted DOM-derived transcription; values and labels that
  could identify a person are omitted. It is not a raw browser snapshot.
- Raw Playwright page snapshots remain local in the git-ignored
  `.playwright-mcp/` directory and must not be copied or committed.

See [evidence-register.md](../evidence/evidence-register.md) for capture
details and restrictions.
