# Me → Salary Loan

## 1. Inspection record

- **Application:** FYHBA PeopleHR production portal.
- **Account role:** Employee.
- **Capture date:** 2026-12-09.
- **Scope:** Me → Salary Loan secondary navigation only. No separate
  top-level loan, payroll, finance, or authorization destination was opened.
- **Safety:** Read-only navigation and value-free structural inspection.
  No loan or financial value, repayment detail, document metadata, or
  employee-specific information was read, recorded, or committed. No loan,
  financial, repayment, or document control was activated.
- **Evidence:** [Evidence register](../evidence/evidence-register.md);
  navigation-only screenshot
  [FYHBA-SLOAN-001](../screenshots/FYHBA-SLOAN-001.png) and sanitized
  structural transcription
  [FYHBA-SLOAN-002](../evidence/FYHBA-SLOAN-002-salary-loan-dom.redacted.md).

## 2. Application, role, and scope

The inspected application is the live FYHBA PeopleHR portal in an
authenticated Employee session. This record covers only the Salary Loan item
nested in the Me secondary navigation. It does not cover or infer any
separate top-level loan, payroll, finance, or authorization module.

## 3. Navigation and page identity

**Verified path:** Authenticated Employee session → Me → Salary Loan
secondary navigation. The Me primary-navigation item was active, and the
Salary Loan item within the Me secondary-navigation container became active
after selection.

The observed page title is **People**. The actual URL remained
`https://fyhba.peopleapps.in/Pages/LeftSegment/MyDetails.aspx`. No destination
URL was guessed or directly visited.

## 4. Safe structural observations

A value-free structural check found one visible section and three visible
heading elements. Heading text was not read. No visible native form, table,
button, input, select, or textarea was found. There were 27 visible links
across the page; only the Me and Salary Loan navigation labels needed to
verify the path were inspected. Other link labels and page content were not
read.

No visible element with any of the inspected ARIA roles (table, grid, row,
columnheader, gridcell, tab, tabpanel, form, alert, status, progressbar,
button, or textbox) was detected. No visible `aria-busy="true"` element or
`aria-live` region was found. These counts do not establish loading, empty,
or error behavior.

No loan record, repayment entry, or document was opened. Loan and financial
values, employee details, record text, document names, and non-navigation
link labels were not inspected or recorded.

## 5. Functional analysis and requirements

- **Observed purpose:** The Employee session can reach a Me subsection
  labelled Salary Loan. The page's specific loan functionality is
  **UNKNOWN**.
- **Navigation requirement:** `SLOAN-FR-001` records the verified Employee
  navigation path.
- **Business rules:** No loan-domain or validation rule was verified.
  Eligibility, loan types, terms, interest, repayments, deductions, required
  documents, and validation remain **UNKNOWN**. No `SLOAN-BR` entry is
  supported.

See [functional requirements](../02-functional-requirements.md) and
[business rules](../03-business-rules.md).

## 6. RBAC

Only navigation to Me → Salary Loan is **VERIFIED** for the available
Employee session. This does not establish permission to view, change, or
process loan or financial information. Manager, HR, and Administrator
permissions remain **UNKNOWN**. See the [RBAC matrix](../04-rbac-matrix.md).

## 7. Original data model and API

The original database schema, loan-data ownership, relationships, and
retention rules are **UNKNOWN**. No replacement entity or attributes are
proposed from the available evidence; see
[database design](../06-database-design.md).

No production API was called or inferred. Original API contracts,
integrations, and permissions remain **UNKNOWN**, and no replacement endpoint
is proposed; see [API specification](../07-api-specification.md).

## 8. Diagram and workflow

The [Salary Loan diagram](../diagrams/employee-salary-loan.md) and
[navigation record](../workflows/README.md) show only the verified Me
secondary-navigation path. No loan application, approval, disbursement,
repayment, deduction, or document workflow is inferred.

## 9. Open questions

See `SLOAN-UNK-001` through `SLOAN-UNK-008` in
[open questions](../08-open-questions.md). They cover safe page structure,
purpose, record layout, possible actions/documents, role/data scope, loan
rules, page states/accessibility, and original data/API design.

## 10. Evidence and privacy limitations

- `FYHBA-SLOAN-001` is cropped to the active Me secondary-navigation Salary
  Loan link only. It excludes loan content.
- `FYHBA-SLOAN-002` contains aggregate structural metadata and navigation
  evidence only; it is not a raw DOM snapshot.
- Loan amounts, balances, terms, rates, repayment details, salary deductions,
  employee identifiers, document names, and other financial or personal
  content were deliberately not inspected.
- No loan record, repayment entry, or document was opened. No application,
  approval, repayment, deduction, or document action was activated.
- Raw browser captures remain private in the git-ignored `.playwright-mcp/`
  directory and must not be copied into shareable documentation.
- No production data was modified.
