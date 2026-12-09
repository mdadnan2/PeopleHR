# Me → TDS Declaration

## 1. Inspection record

- **Application:** FYHBA PeopleHR production portal.
- **Account role:** Employee.
- **Capture date:** 2026-12-09.
- **Scope:** Me → TDS Declaration secondary navigation only. No separate
  top-level tax, payroll, or declaration destination was opened.
- **Safety:** Read-only navigation and value-free structural inspection.
  No tax or financial value, declaration option, proof/document metadata,
  or employee-specific information was read, recorded, or committed. No
  declaration, financial-year selector, tax option, proof, or document
  control was activated.
- **Evidence:** [Evidence register](../evidence/evidence-register.md);
  navigation-only screenshot [FYHBA-TDS-001](../screenshots/FYHBA-TDS-001.png)
  and sanitized structural transcription
  [FYHBA-TDS-002](../evidence/FYHBA-TDS-002-tds-dom.redacted.md).

## 2. Application, role, and scope

The inspected application is the live FYHBA PeopleHR portal in an
authenticated Employee session. This record covers only the TDS Declaration
item nested in the Me secondary navigation. It does not cover or infer any
separate top-level tax, payroll, or declaration module.

## 3. Navigation and page identity

**Verified path:** Authenticated Employee session → Me → TDS Declaration
secondary navigation. The Me primary-navigation item was active, and the
TDS Declaration item within the Me secondary-navigation container became
active after selection.

The observed page title is **People**. The actual URL remained
`https://fyhba.peopleapps.in/Pages/LeftSegment/MyDetails.aspx`. No destination
URL was guessed or directly visited.

## 4. Safe structural observations

A value-free structural check found one visible section and three visible
heading elements. Heading text was not read. No visible native form, table,
button, input, or textarea was found. One visible native `select` and 23
visible links were detected. Only the Me and TDS Declaration navigation
labels needed to verify the path were inspected; other link labels and
content were not read.

The visible select was not disabled in the DOM. Its purpose, option labels,
selected value, and effect were not inspected. This DOM state does not
establish that it is safe to use or that any action is permitted.

No visible element with any of the inspected ARIA roles (table, grid, row,
columnheader, gridcell, tab, tabpanel, form, alert, status, progressbar,
button, or textbox) was detected. No visible `aria-busy="true"` element or
`aria-live` region was found. These counts do not establish loading, empty,
or error behavior.

No tax declaration, proof, or individual record was opened. No input values,
option text, table-cell text, financial labels, tax information, document
names, or employee identifiers were inspected or recorded.

## 5. Functional analysis and requirements

- **Observed purpose:** The Employee session can reach a Me subsection
  labelled TDS Declaration. The page's specific tax or declaration
  functionality is **UNKNOWN**.
- **Navigation requirement:** `TDS-FR-001` records the verified Employee
  navigation path.
- **Business rules:** No tax-domain or validation rule was verified.
  Calculations, declaration requirements, proof rules, financial-year
  behavior, and validation remain **UNKNOWN**. No `TDS-BR` entry is
  supported.

See [functional requirements](../02-functional-requirements.md) and
[business rules](../03-business-rules.md).

## 6. RBAC

Only navigation to Me → TDS Declaration is **VERIFIED** for the available
Employee session. This does not establish permission to view, change, or
submit any tax or financial information. Manager, HR, and Administrator
permissions remain **UNKNOWN**. See the [RBAC matrix](../04-rbac-matrix.md).

## 7. Original data model and API

The original database schema, tax-data ownership, proof relationships, and
retention rules are **UNKNOWN**. No replacement entity or attributes are
proposed from the available evidence; see
[database design](../06-database-design.md).

No production API was called or inferred. Original API contracts,
integrations, and permissions remain **UNKNOWN**, and no replacement endpoint
is proposed; see [API specification](../07-api-specification.md).

## 8. Diagram and workflow

The [TDS Declaration diagram](../diagrams/employee-tds-declaration.md) and
[navigation record](../workflows/README.md) show only the verified Me
secondary-navigation path. No tax calculation, declaration, proof, submit,
verify, or approval workflow is inferred.

## 9. Open questions

See `TDS-UNK-001` through `TDS-UNK-008` in
[open questions](../08-open-questions.md). They cover safe page structure,
purpose, the select control, possible actions, role/data scope, tax rules,
page states/accessibility, and original data/API design.

## 10. Evidence and privacy limitations

- `FYHBA-TDS-001` is cropped to the active Me secondary-navigation TDS
  Declaration link only. It excludes declaration content.
- `FYHBA-TDS-002` contains aggregate structural metadata and navigation
  evidence only; it is not a raw DOM snapshot.
- Tax and financial values, selected options, declaration content, proof
  details, document names, employee identifiers, and non-navigation link
  labels were deliberately not inspected.
- No tax declaration or proof was opened, submitted, downloaded, or otherwise
  acted upon.
- Raw browser captures remain private in the git-ignored `.playwright-mcp/`
  directory and must not be copied into shareable documentation.
- No production data was modified.
