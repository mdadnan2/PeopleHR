# Top-level News

## 1. Inspection record

- **Application:** FYHBA PeopleHR production portal.
- **Account role:** Employee.
- **Capture date:** 2026-12-09.
- **Scope:** Top-level News primary navigation and value-free page structure.
- **Safety:** No article, post, or employee content was opened or recorded.
  Only the visible primary-navigation item was selected.
- **Evidence:** [Evidence register](../evidence/evidence-register.md),
  reviewed navigation-only screenshot
  [FYHBA-TNEWS-001](../screenshots/FYHBA-TNEWS-001.png), and sanitized
  structural transcription
  [FYHBA-TNEWS-002](../evidence/FYHBA-TNEWS-002-top-level-news-dom.redacted.md).

## 2. Scope and distinction

**VERIFIED:** This record covers the **News** item in primary navigation.
No separate Me → News destination was established or inspected.

## 3. Navigation and page identity

- **VERIFIED:** Navigation path: Authenticated Employee session → primary
  navigation → News. The primary News item became active after selection.
- **VERIFIED:** Page title: **People**. Actual URL reached through the visible
  link: `https://fyhba.peopleapps.in/Pages/LeftSegment/NewsFeed.aspx`.
- **OBSERVED:** The route rendered its visible page structure in the
  authenticated session.

## 4. Parent page structure

**OBSERVED:** Aggregate visible counts were one heading, zero sections,
forms, buttons, tables, inputs, selects, and textareas; 12 links, one list
with two list items, and two images. Counts include the application
navigation. Heading text, article/post text, non-navigation link labels, and
image content were not inspected.

**OBSERVED:** One navigation landmark was present, with the primary
navigation active on News. No separate navigation landmark, tab, or tablist
was detected. No explicit ARIA roles were detected in the inspected role
set.

## 5. Submodule discovery and empty-state check

**OBSERVED:** The page contained one list outside the primary navigation
with two items and one additional link. Their labels and purpose were not
read; they may be content or navigation. No News category or secondary
destination was verified.

**OBSERVED:** One visible element matched broad empty/placeholder
class-or-ID terms, and no semantic `article` element was detected.
**UNKNOWN:** The element's content and purpose were not inspected. The
previously recorded empty-state observation is therefore **not confirmed**
as current; content presence and the meaning of this marker remain unknown.

## 6. Controls and page-state observations

**OBSERVED:** No native search/filter input, button, visible busy marker,
alert, status region, progressbar, or live region was detected. The
non-navigation link was not activated or interpreted. These structural
checks do not establish loading, empty, or error behavior.

## 7. Functional requirements

- **VERIFIED:** `TNEWS-FR-001` records the Employee session's ability to
  reach Top-level News through primary navigation.
- **UNKNOWN:** News categories, content, article navigation, and all
  content-level behavior remain unverified.

See [functional requirements](../02-functional-requirements.md).

## 8. Role and permission observations

**VERIFIED:** Top-level News navigation was available in the inspected
Employee session. Access to news content and Manager, HR, or Administrator
permissions remain **UNKNOWN**. Navigation visibility does not establish
content access.

See the [RBAC matrix](../04-rbac-matrix.md).

## 9. Business rules

No News-specific business, publication, moderation, or validation rule was
verified. These remain **UNKNOWN**; see [business rules](../03-business-rules.md).

## 10. Original data model

**UNKNOWN:** Original News data, ownership, retention, and relationships
were not established. No replacement entity is proposed; see
[database design](../06-database-design.md).

## 11. Original API

**UNKNOWN:** No production API was called or inferred from the page URL.
Original endpoints, contracts, and permissions remain unknown; no
replacement endpoint is proposed. See [API specification](../07-api-specification.md).

## 12. Diagram and evidence references

The [Top-level News diagram](../diagrams/top-level-news.md) shows only the
verified primary-navigation path. It does not represent news content,
categories, publication, or other workflows.

## 13. Open questions

See `TNEWS-UNK-001` through `TNEWS-UNK-007` in
[open questions](../08-open-questions.md). They cover the empty-state
observation, list/link purpose, categories, permissions, business rules,
page states, and original data/API design.

## 14. Privacy and inspection limitations

- **VERIFIED:** No article, post, comment, or employee record was opened.
- **VERIFIED:** No content-level link or action was activated.
- **OBSERVED:** `FYHBA-TNEWS-001` is cropped to the active primary News
  navigation item only and was visually reviewed.
- **OBSERVED:** `FYHBA-TNEWS-002` is a sanitized aggregate transcription,
  not raw DOM or an HTML snapshot.
- **UNKNOWN:** The page may contain company or employee information; no
  content text or image was inspected.
- Raw browser captures remain private in the git-ignored `.playwright-mcp/`
  directory and must not be copied into shareable documentation.
