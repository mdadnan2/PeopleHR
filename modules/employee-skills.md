# Me → Skills

## Inspection record

- **Application:** FYHBA PeopleHR production portal.
- **Account role:** Employee.
- **Capture date:** 2026-12-09.
- **URL reached through normal navigation:** `https://fyhba.peopleapps.in/Pages/LeftSegment/MyDetails.aspx`.
- **Scope:** Me → Skills; the active Personal Skills subsection only.
- **Safety:** Read-only navigation and inspection. No skill, level, rating,
  or employee data was changed. No control that could modify data was
  activated.
- **Evidence:** [Evidence register](../evidence/evidence-register.md);
  sanitized DOM-derived transcription
  [FYHBA-SKL-002](../evidence/FYHBA-SKL-002-skills-dom.redacted.md).

## A. Navigation and page structure

**Verified path:** Authenticated portal → Me → Skills. Skills became the
active Me secondary-navigation item. The URL remained `MyDetails.aspx`; no
Skills-specific URL was observed. The browser title is **People**.

Within Skills, **Personal Skills** was active. A separate **Team Skills** tab
was visible but was not opened to avoid inspecting other employees' records.
Three visible heading elements were present; their text is omitted because
the view may include employee or skill-specific values. No breadcrumb was
observed.

The value-filtered DOM inspection found two visible section elements and one
form. It found no native table, select, or button. List elements exist in the
rendered page, but their relationship to skill records could not be safely
established. No safely identifiable empty-state message, loading indicator,
or visible alert/validation message was observed; the data/empty state remains
**UNKNOWN**.

## B. Skills information and fields

No employee names, individual skill names, proficiency values, ratings,
experience values, or other identifying information are reproduced.

The only safe skill grouping labels established were **Personal Skills** and
**Team Skills** as separate navigation tabs. No skill category, proficiency,
rating, experience, status, or description label could be safely established.
The Team Skills view and individual skill records were not inspected.

Three visible text inputs were present. None had a programmatically
associated label, placeholder, `aria-label`, or `aria-labelledby` value. All
three were enabled, not read-only, and had `required=false` in the DOM. Two
were inside elements with search-related CSS class names; their actual
purpose is **UNKNOWN**. No input values or selected states were read or
recorded.

## C. Controls and interactions

| Control | Visible state / purpose indicated by UI | Tested |
|---|---|---|
| Me → Skills navigation | Link with `href="#"`; Skills is active. | Yes; navigation only. |
| Personal Skills | Active subsection link with `href="#"`. | Yes; active state inspected. |
| Team Skills | Inactive subsection link with `href="#"`; may expose other employees' data. | No; deliberately not opened. |
| Select | Link with `href="javascript:void(0)"`; purpose and effect unknown. | No. |
| Two `icntime` icon links | Icon-only links with `href="#"`; no accessible name or title found. | No. |
| Three text inputs | Enabled and not read-only in the DOM; labels and purpose not safely established. | No. |

No visible native Add, Edit, Delete, Save, or Submit button was established.
Visible controls do not prove permission or successful behavior. No dropdown,
tab other than normal Skills navigation, or data-changing action was
activated.

## D. Functional analysis

- **Observed purpose:** Provide a Personal Skills subsection and a distinct
  Team Skills navigation option.
- **Information displayed:** Skill-specific values are intentionally not
  transcribed. Categories, proficiency/experience indicators, ratings, and
  record status are **UNKNOWN**.
- **Employee-facing access:** The available Employee session can open Skills
  and view the Personal Skills subsection. This does not establish self-only
  data scope or access to Team Skills.
- **Edit/add behavior:** The visible Select link, icon links, and inputs were
  not activated. Their functions, permissions, validation, and persistence
  are **UNKNOWN**.
- **Dependencies:** No original data model, API, database, ownership, or
  integration behavior was established.

## E. Requirements, business rules, and RBAC

- Requirements: `SKL-FR-001` through `SKL-FR-003` in
  [02-functional-requirements.md](../02-functional-requirements.md).
- Business rules: no Skills-domain or validation business rule was
  confirmed. See [03-business-rules.md](../03-business-rules.md).
- RBAC: access is verified only for this Employee session. Team Skills,
  self-only scope, other roles, and update permissions remain **UNKNOWN**.
  See [04-rbac-matrix.md](../04-rbac-matrix.md).

## F. Data and API boundaries

The original database and APIs are **UNKNOWN**; no production API or database
was accessed. A separately labelled `EmployeeSkill` replacement concept is
recorded in [06-database-design.md](../06-database-design.md). The
[API specification](../07-api-specification.md) contains only a proposed
read endpoint; no write endpoint is specified.

## G. Diagrams and workflow

See [Skills diagrams](../diagrams/employee-skills.md) and
[workflows/README.md](../workflows/README.md). Only the observed read-only
navigation path is shown as a workflow. No add/edit/save workflow or data
relationship is inferred.

## H. Open questions

See `SKL-UNK-001` through `SKL-UNK-008` in
[08-open-questions.md](../08-open-questions.md). Key unknowns include field
labels, skill categories and indicators, control purposes, data scope,
validation, accessibility, and original data/API design.

## I. Evidence and privacy

- `FYHBA-SKL-001`: sanitized screenshot cropped to the active Skills
  secondary-navigation tab only.
- `FYHBA-SKL-002`: redacted DOM-derived transcription; employee identifiers
  and individual skill values are omitted. It is not a raw browser snapshot.
- Raw Playwright page snapshots remain local in the git-ignored
  `.playwright-mcp/` directory and must not be copied or committed.

See [evidence-register.md](../evidence/evidence-register.md) for capture
details and restrictions.
