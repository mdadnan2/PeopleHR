# Me → Salary Details

## Inspection record

- **Application:** FYHBA PeopleHR production portal.
- **Account role:** Employee.
- **Capture date:** 2026-12-09.
- **URL reached through normal navigation:** `https://fyhba.peopleapps.in/Pages/LeftSegment/MyDetails.aspx`.
- **Scope:** Me → Salary Details only.
- **Safety:** Read-only navigation and value-free structural inspection.
  No financial or employee values were read, recorded, or committed. No
  salary, payroll, document, tax, bank, or payment control was activated.
- **Evidence:** [Evidence register](../evidence/evidence-register.md);
  sanitized structural transcription
  [FYHBA-SAL-002](../evidence/FYHBA-SAL-002-salary-details-dom.redacted.md).

## A. Navigation and page structure

**Verified path:** Authenticated portal → Me → Salary Details. The Salary
Details navigation link had the current state and the page title was
**People**. The URL remained `MyDetails.aspx`; no Salary Details-specific
URL was observed.

Sensitive page text was not read or transcribed. A privacy-filtered DOM
inspection identified three visible heading elements, one form element, four
visible text inputs, and no native table rows. The headings and content
hierarchy could not be safely identified. The view's specific salary,
payroll-document, bank/payment, and tax sections therefore remain **UNKNOWN**.

No empty, loading, or error state was established. No full-page screenshot or
raw DOM snapshot was added to the repository.

## B. Safe labels and field metadata

The only content label recorded is the **Salary Details** navigation label.
No salary-specific field or section label was retained because safe
separation from financial or employee values could not be established.

Four visible text inputs were detected. Their values and associated content
were not read. Each was enabled, not read-only, and had `required=false` in
the DOM. None had an associated label, `aria-label`, `aria-labelledby`, or
`title` attribute. This metadata does not establish whether the fields are
editable or saveable.

## C. Controls and interactions

| Control | Safe observation | Tested |
|---|---|---|
| Me → Salary Details navigation | Visible link; it became current after normal navigation. | Yes; navigation only. |
| Other visible links | Twenty-six additional visible links were not safely named because labels could contain personal or financial data. | No. |
| Text inputs | Four visible text inputs; enabled, not read-only, not natively required, and no programmatic label detected. | No; values were not read. |
| Native buttons, selects, and textareas | None detected by the visible DOM probe. Link-based actions may still exist. | No. |

No link other than normal navigation was activated. No payslip or salary
document was opened, downloaded, exported, or printed. No financial
declaration, bank, tax, or compensation action was tested.

## D. Functional analysis

- **Observed purpose:** The Employee session can reach a navigation
  destination labelled Salary Details.
- **Information displayed:** Exact fields, financial values, documents,
  payroll periods, and calculations were not inspected or documented.
- **Employee-facing access:** Navigation is verified for this Employee
  session only. Access to any particular financial field or document is
  **UNKNOWN**.
- **Edit/update behavior:** Input DOM state alone does not establish
  editability. Update permissions, validation, approval, and persistence are
  **UNKNOWN**.
- **Dependencies:** Original data ownership, database, APIs, integrations,
  retention, and audit behavior were not established.

## E. Requirements, business rules, and RBAC

- Requirements: `SAL-FR-001` and `SAL-FR-002` in
  [02-functional-requirements.md](../02-functional-requirements.md).
- Business rules: none confirmed. Salary, payroll, tax, payment, calculation,
  requiredness, validation, and approval rules remain **UNKNOWN**; see
  [03-business-rules.md](../03-business-rules.md).
- RBAC: reachability is verified only for this Employee session. Field-level
  access, financial actions, and Manager/HR/Administrator permissions remain
  **UNKNOWN**. See [04-rbac-matrix.md](../04-rbac-matrix.md).

## F. Data and API boundaries

The original database schema and API contracts are **UNKNOWN**. No production
API or database was accessed. No replacement entity or endpoint is proposed
from the limited safe evidence; see
[06-database-design.md](../06-database-design.md) and
[07-api-specification.md](../07-api-specification.md).

## G. Diagrams and workflow

See [Salary Details diagrams](../diagrams/employee-salary-details.md) and
[workflows/README.md](../workflows/README.md). Only the verified, read-only
navigation path is shown. No salary calculation, payslip, edit, or approval
workflow is inferred.

## H. Open questions

See `SAL-UNK-001` through `SAL-UNK-008` in
[08-open-questions.md](../08-open-questions.md). The principal unknowns are
field/role visibility, safe field labels, document access, financial
permissions, payroll/tax workflows, data ownership, retention, and original
schema/API design.

## I. Evidence and privacy

- `FYHBA-SAL-001`: screenshot cropped to the Salary Details navigation tab
  only.
- `FYHBA-SAL-002`: value-free DOM-derived structural transcription; heading
  text and non-navigation link labels were omitted.
- Raw Playwright captures remain local in the git-ignored `.playwright-mcp/`
  directory and must not be copied or committed.

See [evidence-register.md](../evidence/evidence-register.md) for capture
details and restrictions.
