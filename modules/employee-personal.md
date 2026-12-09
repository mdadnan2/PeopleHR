# Me → Personal

## Inspection record

- **Application:** FYHBA PeopleHR production portal.
- **Account role:** Employee.
- **Capture date:** 2026-12-09.
- **URL:** `https://fyhba.peopleapps.in/Pages/LeftSegment/MyDetails.aspx`
- **Scope:** Me → Personal only. No other Me subsection was opened.
- **Safety:** Read-only navigation and inspection. No field was changed; no
  button, icon, dropdown, photo input, or submit action was activated.
- **Evidence:** [Evidence register](../evidence/evidence-register.md);
  sanitized DOM transcription [FYHBA-PER-002](../evidence/FYHBA-PER-002-personal-dom.redacted.md).

## A. Navigation and page structure

**Verified path:** Authenticated portal → **Me** (`MyDetails.aspx`) →
**Personal** secondary navigation. Selecting Personal made that item active;
the URL remained `MyDetails.aspx`.

The browser title is **People**. No breadcrumb or distinct Personal page
heading was exposed in the accessibility snapshot. The observed layout has:

1. Portal header and primary navigation.
2. Employee summary/profile area.
3. Me secondary navigation: Planner, Expenses, Documents, Personal, Salary
   Details, Contacts, Skills, Thanks, TDS Declaration, and Salary Loan.
4. A Personal content panel with block-based fields.

The Personal area contains 29 labeled field blocks in the observed DOM. The
accessibility snapshot exposed the shell and Me navigation but not those field
controls; a value-free DOM inspection supplied their labels and control
metadata. The reason for that difference is **UNKNOWN**. No loading, empty, or
in-page error message was observed; failure states are **NOT VERIFIED**.

### Navigation inventory

| Item | Visible destination/state | Tested |
|---|---|---|
| Me | `MyDetails.aspx` | Yes; opened through the primary navigation. |
| Personal | `#`; active secondary-navigation item | Yes; selected and verified active. |
| Planner, Expenses, Documents, Salary Details, Contacts, Skills, Thanks, TDS Declaration, Salary Loan | `#`; other Me subsections | No; out of scope and not opened. |
| Other primary navigation links | Dashboard, News, Documents, Thanks, Planner, Tasks, Authorizations, Reports, Notifications, Org Chart | No; not opened during this module. |

## B. Personal fields and controls

Values, current selections, placeholders, and employee-specific defaults are
intentionally not recorded. “Not read-only” describes only the rendered DOM
property; it does not prove that the control can be changed or saved. The
`*` is a visible marker only; validation behavior was not tested.

| Visible field label | Component / DOM type | Required marker | Observed state |
|---|---|---:|---|
| Title | Select-one control in non-editable-styled block | No | The block has a `non-editable` class; options and interaction not tested. |
| First Name | Text input | Yes | `readOnly`; value omitted. |
| Middle Name | Text input | No | Not read-only in DOM; saveability unknown. |
| Last Name | Text input | Yes | `readOnly`; value omitted. |
| Known as | Text input | No | Not read-only in DOM; saveability unknown. |
| Email | Text input | No | `readOnly`; value omitted. |
| Gender | Two radio inputs (Male / Female) | No | Both disabled; selected choice omitted. |
| Date of Birth | Text input | No | `readOnly`; value omitted. |
| Marital Status | Select-one | No | Five non-selected option labels observed: Married, Widowed, Separated, Divorced, Single. The selected option and complete option set are not recorded. |
| Marriage Date | Text input | No | Not read-only in DOM; saveability unknown. |
| Father/Husband Name | Text input | No | Not read-only in DOM; saveability unknown. |
| Employee Photo | File input | No | Present; not used. Upload behavior unknown. |
| Start Date | Text input | No | `readOnly`; value omitted. |
| Continuous Service Date | Text input | No | `readOnly`; value omitted. |
| Reports to | Select-one and text control | No | Controls disabled; displayed value omitted. |
| Additional Reports To | Multi-select and text control | No | Controls disabled; displayed values omitted. |
| Job Role | Select-one | Yes | Block styled `non-editable`; native disabled state alone does not establish behavior. |
| Grade | Select-one | No | Block styled `non-editable`; options not opened. |
| Company | Select-one | Yes | Block styled `non-editable`; options not opened. |
| Location | Select-one | Yes | Block styled `non-editable`; options not opened. |
| Department | Select-one | Yes | Block styled `non-editable`; options not opened. |
| Employee ID | Text input | No | `readOnly`; value omitted. |
| Aadhar Number | Text input | No | `readOnly`; value omitted. |
| Name as per Aadhar | Text input | No | Not read-only in DOM; saveability unknown. |
| PAN Number | Text input | No | `readOnly`; value omitted. |
| Name as per PAN | Text input | No | Not read-only in DOM; saveability unknown. |
| Nationality | Select-one | No | Block styled `non-editable`; options not opened. |
| Employment Type | Select-one | Yes | Block styled `non-editable`; options not opened. |
| On Contract | Checkbox | No | Disabled and in a non-editable-styled block; current state omitted. |

The DOM inspection found 29 labeled blocks; several select controls are
custom-rendered and were not exposed as visible native controls by the
visibility check. No field value or current dropdown/radio/checkbox selection
is reproduced here. HTML `required` attributes were false on inspected native
controls, even where a visible asterisk was present; client/server validation
remains **UNKNOWN**.

No placeholder attribute was observed on inspected native controls; custom
select placeholder/default content is **UNKNOWN**. No help text, tooltip, or
validation message was observed. Current default values and selected states
are omitted for privacy.

## C. Buttons, links, icons, and actions

| Control | Visible state / purpose supported by evidence | Tested |
|---|---|---|
| Me → Personal navigation | Link; opened this read-only page and set Personal active. | Yes. |
| 27 unlabeled `spritesheet icntime` links | One icon-only anchor is adjacent to each of: Title, First Name, Middle Name, Last Name, Known as, Email, Gender, Date of Birth, Marital Status, Marriage Date, Father/Husband Name, Start Date, Continuous Service Date, Reports to, Job Role, Grade, Company, Location, Department, Employee ID, Aadhar Number, Name as per Aadhar, PAN Number, Name as per PAN, Nationality, Employment Type, and On Contract. Each has `href="#"` and no disabled property; exact effect is unknown. | No. |
| Reports to selector link | `href="javascript:void(0)"` inside a disabled custom selector; label is Reports to. | No. |
| Employee-photo edit icon/link | Icon-only affordance associated with the employee photo area; exact effect unknown. | No. |
| Employee Photo file input | File chooser input is present; upload/change would be a write and was not attempted. | No. |
| Save/submit/update | No labeled save/submit button was found inside the inspected Personal form. Whether a save action exists elsewhere or is conditionally shown is unknown. | No. |

No action that could change employee data was activated. The visible controls
do not establish permission to update those fields.

## D. Functional analysis

- **Observed purpose:** Display employee personal, demographic, employment,
  reporting, organization, national-identity, and photo-related attributes.
- **Relationships:** The UI shows one employee context and fields labeled
  Reports to and Additional Reports To. Their underlying data relationships
  and cardinalities are **UNKNOWN**.
- **Employee-facing capability:** The current Employee account can open and
  view the Personal panel. Whether the employee may edit any field is
  **UNKNOWN**.
- **Dependencies:** Other Me subsections are visible in navigation but were
  not opened. The UI does not establish original backend, API, database, data
  ownership, or integrations.
- **Assumptions:** No inferred behavior is presented as an original-system
  fact. Replacement-only proposals are marked in the relevant design files.

## E. Requirements, rules, and RBAC

- Requirements: `PER-FR-001` through `PER-FR-004` in
  [02-functional-requirements.md](../02-functional-requirements.md).
- Business rules: one observed presentation convention only; no Personal
  validation or domain policy was confirmed. See
  [03-business-rules.md](../03-business-rules.md).
- RBAC: only access in the current Employee session is verified. Manager,
  HR, Administrator, self-only scope, and field-level permissions are
  **UNKNOWN**. See [04-rbac-matrix.md](../04-rbac-matrix.md).

## F. Data and API boundaries

The original database and APIs are **UNKNOWN**; no production API or database
was accessed. The UI concepts and separate replacement-only data/API proposals
are recorded in [06-database-design.md](../06-database-design.md) and
[07-api-specification.md](../07-api-specification.md). No write endpoint is
proposed until the field ownership, authorization, validation, and save
workflow are established.

## G. Diagrams and workflow

See [Personal diagrams](../diagrams/employee-personal.md) and
[workflows/README.md](../workflows/README.md). Only the observed, verified
read-only navigation path is shown as a workflow. No edit, save, or upload
workflow was inferred.

## H. Open questions

See `PER-UNK-001` through `PER-UNK-010` in
[08-open-questions.md](../08-open-questions.md). The principal gaps are
field-level access, save/update and photo-upload behavior, requiredness,
dropdown values, icon effects, accessible naming, and error states.

## I. Evidence and privacy

- `FYHBA-PER-001`: sanitized screenshot cropped to the Personal navigation
  link; no employee values.
- `FYHBA-PER-002`: redacted DOM-derived field/control transcription; values
  and selected states omitted.
- `FYHBA-PER-003`: raw full-page screenshot retained only in the local,
  git-ignored `.playwright-mcp/` directory. It contains employee information
  and is not included in shareable documentation.

See [evidence-register.md](../evidence/evidence-register.md) for capture
details and restrictions.
