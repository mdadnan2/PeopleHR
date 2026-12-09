# FYHBA-SKL-002 — Me → Skills DOM-derived transcription

- **Capture date:** 2026-12-09.
- **URL:** `https://fyhba.peopleapps.in/Pages/LeftSegment/MyDetails.aspx`.
- **Account role:** Employee.
- **Capture type:** Sanitized Playwright DOM inspection/transcription.
- **Redaction:** Employee identifiers and individual skill names/values,
  proficiency values, and other personal data are omitted. This is not a raw
  browser snapshot.
- **Related documentation:** [Skills module](../modules/employee-skills.md),
  [requirements](../02-functional-requirements.md),
  [evidence register](./evidence-register.md).

## Observable structure

```text
Portal
├── Header and primary navigation
├── Employee summary area (values omitted)
├── Me secondary navigation
│   └── Skills [active]
└── Skills view
    ├── Personal Skills [active]
    ├── Team Skills [visible; not opened]
    └── Skills content
        ├── One form
        ├── Three visible text inputs
        ├── Select link
        └── Two icon-only links
```

Three heading elements were present; their text is omitted. The page title is
**People**. No native table, select, or button was found in the visible Skills
controls. List elements were present, but their relationship to skill records
was not established without transcribing potentially identifying values.

## Sanitized control metadata

| Control | Type | Associated label / accessible name | Disabled | Read-only | Required | Placeholder |
|---|---|---|---:|---:|---:|---|
| Visible input 1 | Text input | None found | No | No | No | None observed |
| Visible input 2 | Text input | None found | No | No | No | None observed |
| Visible input 3 | Text input | None found | No | No | No | None observed |

The first two text inputs are contained by elements with search-related class
names; this does not verify their purpose. No control value or selected state
is included.

## Interactive elements and limits

- The Skills secondary-navigation link has `href="#"` and is active.
- Personal Skills is active; Team Skills is visible but was not opened.
- A Select link with `href="javascript:void(0)"` and two `icntime` icon links
  with `href="#"` were visible. The icon links had no accessible name or
  title in the inspected DOM.
- No Add, Edit, Delete, Save, or Submit action was activated.
- No skill values, categories, proficiency ratings, experience values,
  employee identifiers, or names are included.
- Loading indicators and visible alert/validation messages were not found.
  Empty/data state and all uninspected behavior remain **UNKNOWN**.
