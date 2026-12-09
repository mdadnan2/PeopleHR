# Top-level Notifications

## 1. Inspection record

- **Application:** FYHBA PeopleHR production portal.
- **Account role:** Employee.
- **Capture date:** 2026-12-09.
- **Scope:** Top-level Notifications navigation and value-free structure.
- **Safety:** Notification messages, dates, employee names, and linked
  records were not read or recorded. No notification was opened and no
  content-level action was activated.
- **Evidence:** [Evidence register](../evidence/evidence-register.md),
  reviewed navigation-only screenshot
  [FYHBA-TNOTIF-001](../screenshots/FYHBA-TNOTIF-001.png), and sanitized
  structural transcription
  [FYHBA-TNOTIF-002](../evidence/FYHBA-TNOTIF-002-top-level-notifications-dom.redacted.md).

## 2. Scope and distinction

**VERIFIED:** This record covers the **Notifications** item in primary
navigation. No separate notification submodule was established.

## 3. Navigation and page identity

- **VERIFIED:** Navigation path: Authenticated Employee session → primary
  navigation → Notifications. The primary Notifications item became active
  after selection.
- **VERIFIED:** Page title: **People**. Actual URL reached through the
  visible link:
  `https://fyhba.peopleapps.in/Pages/LeftSegment/Notification.aspx`.
- **OBSERVED:** The route rendered its visible page structure in the
  authenticated session.

## 4. Parent page structure

**OBSERVED:** Aggregate visible counts were one heading, zero sections
and forms, one button, 13 links, one table with two visible row elements,
one list with five items, zero inputs, selects, and textareas, and two
images. Counts include application navigation. The row/list contents and
image content were not inspected; element counts do not establish a
notification count.

**OBSERVED:** One navigation landmark was present, with Notifications
active. No separate navigation landmark, tab, or tablist was detected.
One explicit button role was detected.

## 5. Categories and submodule discovery

**OBSERVED:** No notification category or secondary destination was
identified in a navigation landmark or tab structure. The table, list, and
non-navigation links may represent notification content or controls; their
labels and purposes remain **UNKNOWN** because messages and record details
were not read.

## 6. Controls and page-state observations

**OBSERVED:** No native search input, searchbox role, filter input, or
pagination control with a safely identified generic label was detected.
One native button and two non-navigation links were present; their labels
and effects were not inspected. No control was activated.

**OBSERVED:** No visible busy/loading marker, empty-state marker, alert,
status region, progressbar, or live region was detected. This does not
establish loading, empty, error, or notification lifecycle behavior.

## 7. Functional requirements

- **VERIFIED:** `TNOTIF-FR-001` records the Employee session's ability to
  reach Top-level Notifications through primary navigation.
- **UNKNOWN:** Notification categories, content, read/unread state,
  dismissal, deletion, and all other behavior remain unverified.

See [functional requirements](../02-functional-requirements.md).

## 8. Role and permission observations

**VERIFIED:** Top-level Notifications navigation was available in the
inspected Employee session. Notification content access and Manager, HR, or
Administrator permissions remain **UNKNOWN**. Navigation visibility does
not establish content access or action authorization.

See the [RBAC matrix](../04-rbac-matrix.md).

## 9. Business rules

No notification delivery, ordering, retention, read/unread, dismissal, or
validation rule was verified. These remain **UNKNOWN**; see
[business rules](../03-business-rules.md).

## 10. Original data model

**UNKNOWN:** Original notification fields, ownership, relationships, and
retention were not established. No replacement entity is proposed; see
[database design](../06-database-design.md).

## 11. Original API

**UNKNOWN:** No production API was called or inferred from the page URL.
Original endpoints, contracts, and permissions remain unknown; no
replacement endpoint is proposed. See [API specification](../07-api-specification.md).

## 12. Diagram and evidence references

The [Top-level Notifications diagram](../diagrams/top-level-notifications.md)
shows only the verified primary-navigation path. It does not represent
notification messages or actions.

## 13. Open questions

See `TNOTIF-UNK-001` through `TNOTIF-UNK-008` in
[open questions](../08-open-questions.md). They cover list/table meaning,
categories, controls, permissions, lifecycle rules, page states, and
original data/API design.

## 14. Privacy and inspection limitations

- **VERIFIED:** No notification message, date, employee name, identifier,
  or linked record was read or recorded.
- **VERIFIED:** No notification was opened, marked read/unread, cleared, or
  deleted; no content-level action was activated.
- **OBSERVED:** `FYHBA-TNOTIF-001` is cropped to the active primary
  Notifications item only and was visually reviewed.
- **OBSERVED:** `FYHBA-TNOTIF-002` is a sanitized aggregate transcription,
  not raw DOM or an HTML snapshot.
- Raw browser captures remain private in the git-ignored `.playwright-mcp/`
  directory and must not be copied into shareable documentation.
