# Me → Expenses

## 1. Inspection record

- **Application:** FYHBA PeopleHR production portal.
- **Account role:** Employee.
- **Capture date:** 2026-12-09.
- **Scope:** Me → Expenses only. The separate Authorizations → Expenses
  destination was not opened.
- **Safety:** Read-only navigation and value-free structural inspection.
  No expense values, transaction content, or personal data was read, recorded,
  or committed. No transaction, document, filter, or data-changing control
  was activated.
- **Evidence:** [Evidence register](../evidence/evidence-register.md);
  cropped navigation screenshot [FYHBA-MEX-001](../screenshots/FYHBA-MEX-001.png)
  and sanitized structural transcription
  [FYHBA-MEX-002](../evidence/FYHBA-MEX-002-expenses-dom.redacted.md).

## 2. Navigation and page identity

**Verified path:** Authenticated portal → Me → Expenses secondary
navigation. Expenses became active. The page title is **People**, and the
actual URL remained
`https://fyhba.peopleapps.in/Pages/LeftSegment/MyDetails.aspx`.

The Expenses link was verified within the Me secondary-navigation container,
alongside other Me subsection links. The separate Authorizations area was
not opened. No Expenses-specific URL was guessed or directly visited.

## 3. Safe interface structure

The page contained one visible section and three visible heading elements.
Heading text and other content labels were not read because they could expose
financial or personal information. A value-free DOM check found no visible
native form or table, one enabled native button, and 36 visible links across
the page. Other link labels were not recorded.

The button's visible text and purpose were not inspected or tested. No
`aria-label` or `aria-labelledby` attribute was present on it; its accessible
name is therefore **UNKNOWN**. No input, select, or textarea was visible.
No visible ARIA table, grid, tab, alert, status, or progressbar role was
detected, and no element with `aria-busy="true"` was found. This does not
establish empty, loading, or error behavior.

No table cells, transaction rows, values, amounts, currencies, employee or
claimant names, merchant/vendor names, descriptions, receipt details, or
financial identifiers were read or recorded.

## 4. Functional analysis and requirements

- **Observed purpose:** The Employee session can reach a Me subsection
  labelled Expenses. The page's specific expense functions are **UNKNOWN**.
- **Navigation requirement:** `MEX-FR-001` records the verified Employee
  navigation path.
- **Replacement safeguard:** `MEX-FR-002` is **PROPOSED** only. It requires
  explicit approval of the replacement data inventory, privacy controls, and
  role authorization before expense information is exposed.
- **Business rules:** No Expenses rule was verified. Categories, claim
  lifecycle, approvals, reimbursement, currencies, limits, required fields,
  attachments, and validation remain **UNKNOWN**. No `MEX-BR` entry is
  supported.

See [functional requirements](../02-functional-requirements.md) and
[business rules](../03-business-rules.md).

## 5. RBAC

Only navigation to Me → Expenses is **VERIFIED** for the available Employee
session. This does not establish access to financial records or self-only
data scope. Employee data permissions and all Manager, HR, and Administrator
permissions remain **UNKNOWN**. See the
[RBAC matrix](../04-rbac-matrix.md).

## 6. Data model and API

The original database schema, data ownership, and relationships are
**UNKNOWN**. No replacement entity is proposed from the limited evidence;
see [database design](../06-database-design.md).

No production API was called or inferred. Original API contracts and
permissions remain **UNKNOWN**, and no replacement endpoint is proposed;
see [API specification](../07-api-specification.md).

## 7. Diagram and workflow

The [Expenses diagram](../diagrams/employee-expenses.md) shows only the
verified navigation path. No transaction, approval, reimbursement, or
document workflow is inferred.

## 8. Open questions

See `MEX-UNK-001` through `MEX-UNK-009` in
[open questions](../08-open-questions.md). These cover safe content labels,
data layout, control purposes, page states, roles, business rules,
accessibility, and original data/API design.

## 9. Evidence and privacy limitations

- `FYHBA-MEX-001` is cropped to the active Me secondary-navigation Expenses
  link; no claim content is visible.
- `FYHBA-MEX-002` contains structural metadata only. It is not a raw DOM
  snapshot.
- Expense values and transaction or personal content were deliberately not
  inspected. Heading and other content labels remain unknown.
- Raw browser captures remain private in the git-ignored `.playwright-mcp/`
  directory and must not be copied into shareable documentation.
- No production data was modified.
