# Top-level Reports

## 1. Inspection record

- **Application:** FYHBA PeopleHR production portal.
- **Account role:** Employee.
- **Capture date:** 2026-12-09.
- **Scope:** Top-level Reports navigation and safe report-catalog structure.
- **Safety:** No report was opened, previewed, generated, downloaded,
  printed, exported, or executed. Report labels and results were not
  transcribed.
- **Evidence:** [Evidence register](../evidence/evidence-register.md),
  reviewed navigation-only screenshot
  [FYHBA-TREP-001](../screenshots/FYHBA-TREP-001.png), and sanitized
  structural transcription
  [FYHBA-TREP-002](../evidence/FYHBA-TREP-002-top-level-reports-dom.redacted.md).

## 2. Scope and distinction

**VERIFIED:** This record covers the **Reports** item in primary
navigation. The report catalog is not treated as a collection of verified
submodules or tested report functions.

## 3. Navigation and page identity

- **VERIFIED:** Navigation path: Authenticated Employee session → primary
  navigation → Reports. The primary Reports item became active after
  selection.
- **VERIFIED:** Page title: **People**. Actual URL reached through the
  visible link: `https://fyhba.peopleapps.in/Pages/LeftSegment/Report.aspx`.
- **OBSERVED:** The route rendered its visible page structure in the
  authenticated session.

## 4. Report-catalog structure

**OBSERVED:** Aggregate visible counts were one heading, one section,
zero forms, buttons, tables, inputs, selects, and textareas; 30 links, one
list with two list items, and 17 images. Counts include primary navigation.
No report labels, values, or image content were inspected.

**OBSERVED:** Nine visible semantic `article` elements and a list outside
the primary navigation were detected. The list had two linked items; their
labels were not confirmed as generic category names. One item also had a
non-visible nested list. The individual article/link purposes remain
**UNKNOWN**.

**UNKNOWN:** The catalog's category hierarchy and whether any list item is
an actual navigation destination were not established. The list links were
not activated because their purpose could not be distinguished safely from
report access. No report submodule was verified.

## 5. Controls and page-state observations

**OBSERVED:** No native search/filter/date input, select, or button was
detected. No tab, tablist, tree, or menu role was detected. Nineteen visible
links were outside the primary navigation; their labels and destinations
were not inspected or activated.

**OBSERVED:** No visible busy/loading marker, empty-state marker, alert,
status region, progressbar, or live region was detected. These checks do
not establish report generation, results, errors, or accessibility
behavior.

## 6. Functional requirements

- **VERIFIED:** `TREP-FR-001` records the Employee session's ability to
  reach Top-level Reports through primary navigation.
- **UNKNOWN:** Report categories, report meanings, result access, filters,
  execution, and all report behavior remain unverified.

See [functional requirements](../02-functional-requirements.md).

## 7. Role and permission observations

**VERIFIED:** Top-level Reports navigation was available in the inspected
Employee session. Catalog access, report-result access, and Manager, HR, or
Administrator permissions remain **UNKNOWN**. Navigation visibility does
not establish authorization to view or execute reports.

See the [RBAC matrix](../04-rbac-matrix.md).

## 8. Business rules

No report eligibility, calculation, filtering, generation, or
authorization rule was verified. These remain **UNKNOWN**; see
[business rules](../03-business-rules.md).

## 9. Original data model

**UNKNOWN:** Original report definitions, data sources, schema, ownership,
and relationships were not established. No replacement entity is proposed;
see [database design](../06-database-design.md).

## 10. Original API

**UNKNOWN:** No production API was called or inferred from the page URL.
Original report endpoints, contracts, and permissions remain unknown; no
replacement endpoint is proposed. See [API specification](../07-api-specification.md).

## 11. Diagram and evidence references

The [Top-level Reports diagram](../diagrams/top-level-reports.md) shows
only the verified primary-navigation path. It does not represent report
categories, report execution, results, or workflows.

## 12. Open questions

See `TREP-UNK-001` through `TREP-UNK-008` in
[open questions](../08-open-questions.md). They cover catalog structure,
possible categories, report meaning, controls, permissions, rules,
page states, and original data/API design.

## 13. Privacy and inspection limitations

- **VERIFIED:** No report was opened, previewed, generated, downloaded,
  printed, exported, or executed.
- **VERIFIED:** No report result, employee-level value, or non-navigation
  report label was read or recorded.
- **OBSERVED:** `FYHBA-TREP-001` is cropped to the active primary Reports
  navigation item only and was visually reviewed.
- **OBSERVED:** `FYHBA-TREP-002` is a sanitized aggregate transcription,
  not raw DOM or an HTML snapshot.
- Raw browser captures remain private in the git-ignored `.playwright-mcp/`
  directory and must not be copied into shareable documentation.
