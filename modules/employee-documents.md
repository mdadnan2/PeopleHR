# Me → Documents

## 1. Inspection record

- **Application:** FYHBA PeopleHR production portal.
- **Account role:** Employee.
- **Capture date:** 2026-12-09.
- **Scope:** Me → Documents only. The separate top-level Documents
  destination was not opened.
- **Safety:** Read-only navigation and value-free structural inspection.
  No document name, metadata, content, or employee-specific information was
  inspected, recorded, or committed. No document or content control was
  activated.
- **Evidence:** [Evidence register](../evidence/evidence-register.md);
  cropped navigation screenshot [FYHBA-MDO-001](../screenshots/FYHBA-MDO-001.png)
  and sanitized structural transcription
  [FYHBA-MDO-002](../evidence/FYHBA-MDO-002-documents-dom.redacted.md).

## 2. Navigation and page identity

**Verified path:** Authenticated portal → Me → Documents secondary
navigation. Documents became active. The page title is **People**, and the
actual URL remained
`https://fyhba.peopleapps.in/Pages/LeftSegment/MyDetails.aspx`.

The Me Documents link was confirmed inside the Me secondary-navigation
container. A separate top-level Documents link was visible in the primary
navigation and was not opened. No destination URL was guessed or directly
visited.

## 3. Safe interface structure

A value-free DOM check found three visible heading elements and one visible
section. Heading text and content labels were not inspected. No visible
native form, table, button, input, select, or textarea was detected. There
were 24 visible links across the page; their labels and destinations, other
than the verified navigation item, were not inspected.

No visible ARIA table, grid, row, column-header, grid-cell, tab, tabpanel,
form, alert, status, or progressbar role was detected. No visible element
with `aria-busy="true"` was found. This does not establish loading, empty, or
error behavior. Table dimensions and header cells do not apply because no
visible native table was found.

The link count does not establish which links, if any, refer to employee
documents. No document rows, filenames, descriptions, dates, categories,
reference numbers, document metadata, or contents were inspected.

## 4. Functional analysis and requirements

- **Observed purpose:** The Employee session can reach a Me subsection
  labelled Documents. What content or functionality it provides is
  **UNKNOWN**.
- **Navigation requirement:** `MDO-FR-001` records the verified Employee
  navigation path.
- **Replacement safeguard:** `MDO-FR-002` is **PROPOSED** only. It requires
  approved document-data and role-access policies before the replacement
  exposes document metadata or content.
- **Business rules:** No Documents-domain or validation rule was verified.
  Document types, categories, formats, requiredness, approval, access,
  retention, and deletion rules remain **UNKNOWN**. No `MDO-BR` entry is
  supported.

See [functional requirements](../02-functional-requirements.md) and
[business rules](../03-business-rules.md).

## 5. RBAC

Only navigation to Me → Documents is **VERIFIED** for the available Employee
session. This does not establish whether documents or metadata are visible
to the Employee, nor any self-only data scope. Manager, HR, and Administrator
permissions remain **UNKNOWN**. See the [RBAC matrix](../04-rbac-matrix.md).

## 6. Data model and API

The original database schema, document metadata, ownership, and relationships
are **UNKNOWN**. No replacement entity is proposed from the limited evidence;
see [database design](../06-database-design.md).

No production API was called or inferred. Original API contracts,
integrations, and permissions remain **UNKNOWN**, and no replacement endpoint
is proposed; see [API specification](../07-api-specification.md).

## 7. Diagram and workflow

The [Documents diagram](../diagrams/employee-documents.md) shows only the
verified navigation path. No document access, upload, download, preview,
approval, retention, or lifecycle workflow is inferred.

## 8. Open questions

See `MDO-UNK-001` through `MDO-UNK-010` in
[open questions](../08-open-questions.md). These cover safe content
structure, document existence and metadata, link purposes, roles, actions,
retention, states, accessibility, and original data/API design.

## 9. Evidence and privacy limitations

- `FYHBA-MDO-001` is cropped to the active Me secondary-navigation Documents
  link; no employee document content is visible.
- `FYHBA-MDO-002` contains structural metadata only. It is not a raw DOM
  snapshot.
- Document names, metadata, categories, dates, reference numbers, filenames,
  and contents were deliberately not inspected. The view's specific
  document-related functionality remains **UNKNOWN**.
- Raw browser captures remain private in the git-ignored `.playwright-mcp/`
  directory and must not be copied into shareable documentation.
- No production document was opened or downloaded, and no production data
  was modified.
