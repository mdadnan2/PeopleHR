# Top-level Documents

## 1. Inspection record

- **Application:** FYHBA PeopleHR production portal.
- **Account role:** Employee.
- **Capture date:** 2026-12-09.
- **Scope:** Top-level primary-navigation Documents only.
- **Safety:** Read-only navigation and value-free structural inspection.
  No document, attachment, or employee record was opened. Document names,
  metadata, contents, and personal information were not read or recorded.
  No document-related action was activated.
- **Evidence:** [Evidence register](../evidence/evidence-register.md);
  cropped top-level navigation screenshot
  [FYHBA-TDOC-001](../screenshots/FYHBA-TDOC-001.png) and sanitized
  structural transcription
  [FYHBA-TDOC-002](../evidence/FYHBA-TDOC-002-top-level-documents-dom.redacted.md).

## 2. Application, role, and scope distinction

The inspected application is the live FYHBA PeopleHR portal in an
authenticated Employee session. This record covers the **top-level
Documents** primary-navigation destination, not the separate **Me →
Documents** subsection. Both navigation entries were identified in distinct
navigation containers before selecting only the top-level entry.

## 3. Navigation and page identity

**Verified path:** Authenticated Employee session → Top-level primary
navigation → Documents. The top-level Documents item became active after
selection.

The observed page title is **People**. The actual URL is
`https://fyhba.peopleapps.in/Pages/LeftSegment/Document.aspx`. The Me →
Documents item was observed separately in the Me secondary-navigation
container; it was not selected during this inspection. No URL was guessed.

## 4. Safe structural observations

A value-free structural check found one visible heading element and no
visible section elements. Heading text was not read. There was one visible
form, one native button, and 17 visible links. No visible native table,
input, select, or textarea was detected. Control labels, link labels other
than the navigation path, form values, and document content were not read.

Among the inspected ARIA roles, one button role was present; no table, grid,
row, columnheader, gridcell, tab, tabpanel, form, alert, status, progressbar,
or textbox role was detected. No visible `aria-busy="true"` element or
`aria-live` region was found. These observations do not establish loading,
empty, or error behavior.

No document rows or cards were inspected. The absence of a visible native
table does not establish that the destination contains no documents.

## 5. Functional analysis and requirements

- **Observed purpose:** The Employee session can reach a top-level
  destination labelled Documents. Its document-related functionality is
  **UNKNOWN**.
- **Navigation requirement:** `TDOC-FR-001` records the verified Employee
  navigation path.
- **Business rules:** No document-domain or validation rule was verified.
  Document types, categories, file formats, access, sharing, approval,
  retention, and deletion rules remain **UNKNOWN**. No `TDOC-BR` entry is
  supported.

See [functional requirements](../02-functional-requirements.md) and
[business rules](../03-business-rules.md).

## 6. RBAC

Only navigation to top-level Documents is **VERIFIED** for the available
Employee session. This does not establish access to any document or metadata.
Manager, HR, and Administrator permissions remain **UNKNOWN**. See the
[RBAC matrix](../04-rbac-matrix.md).

## 7. Original data model and API

The original database schema, document metadata, ownership, and relationships
are **UNKNOWN**. No replacement entity or attributes are proposed from the
available evidence; see [database design](../06-database-design.md).

No production API was called or inferred. Original API contracts,
integrations, and permissions remain **UNKNOWN**, and no replacement endpoint
is proposed; see [API specification](../07-api-specification.md).

## 8. Diagram and workflow

The [top-level Documents diagram](../diagrams/top-level-documents.md) and
[navigation record](../workflows/README.md) show only the verified primary
navigation path. No document access, upload, download, preview, print,
export, sharing, approval, retention, or storage workflow is inferred.

## 9. Open questions

See `TDOC-UNK-001` through `TDOC-UNK-008` in
[open questions](../08-open-questions.md). They cover safe page structure,
document content and layout, role/data scope, actions, rules, page states,
accessibility, and original data/API design.

## 10. Evidence and privacy limitations

- `FYHBA-TDOC-001` is cropped to the active top-level primary-navigation
  Documents link only.
- `FYHBA-TDOC-002` contains aggregate structural metadata and navigation
  evidence only; it is not a raw DOM snapshot.
- Document names, descriptions, categories, dates, references, file
  metadata, attachment identifiers, and contents were deliberately not
  inspected or recorded.
- No document or attachment was opened. No upload, download, preview, print,
  export, or sharing action was activated.
- Raw browser captures remain private in the git-ignored `.playwright-mcp/`
  directory and must not be copied into shareable documentation.
- No production data was modified.
