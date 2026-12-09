# FYHBA-MPL-002 — Me → Planner structural transcription

- **Capture date:** 2026-12-09.
- **URL:** `https://fyhba.peopleapps.in/Pages/LeftSegment/MyDetails.aspx`.
- **Account role:** Employee.
- **Capture type:** Sanitized DOM-derived structural metadata.
- **Redaction:** Calendar cell text, event/task labels, dates, employee
  details, and other private content were not recorded. This is not a raw
  DOM snapshot.
- **Related documentation:** [Planner module](../modules/employee-planner.md),
  [requirements](../02-functional-requirements.md),
  [evidence register](./evidence-register.md).

## Safe structure

```text
Portal
├── Primary navigation
│   └── Planner [separate top-level link; not opened]
└── Me secondary navigation
    └── Planner [current]
        └── Page content (cell text and headings omitted)
            ├── Three visible heading elements [text omitted]
            ├── Seventeen visible section elements
            └── Two visible HTML tables
```

The page title is **People** and the URL remained `MyDetails.aspx`. The
secondary Me → Planner link was identified by its navigation container and
current state, separately from the top-level Planner link.

## Table and control metadata

| Structure | Safe DOM observation |
|---|---|
| Visible table 1 | Nine rows; one cell per row; no header cells. |
| Visible table 2 | Nine rows; thirty-one cells per row; no header cells. |
| Semantic calendar roles | No visible ARIA grid, row, column-header, or grid-cell roles detected. |
| Weekday headers | None safely identified among semantic table headers. |
| Visible links | Thirty-four total, including the two Planner navigation links. Other link text was not transcribed. |
| Native buttons / forms / inputs / selects / textareas | None detected by the value-free visible DOM check. |
| Loading/error markers | No visible ARIA alert, progress bar, or `aria-busy` state detected. Other states remain unknown. |

No table-cell text, cell values, dates, heading text, or event/task
descriptions were accessed or included. Table structure alone does not
establish a calendar view, category, event, task, or business rule.
