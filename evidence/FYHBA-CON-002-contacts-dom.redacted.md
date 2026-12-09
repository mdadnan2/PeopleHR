# FYHBA-CON-002 — Me → Contacts DOM-derived transcription

- **Capture date:** 2026-12-09.
- **URL:** `https://fyhba.peopleapps.in/Pages/LeftSegment/MyDetails.aspx`.
- **Account role:** Employee.
- **Capture type:** Sanitized Playwright DOM inspection/transcription.
- **Redaction:** Contact values, personal identifiers, relationship values,
  and label text that could identify an individual are omitted. This is not a
  raw browser snapshot.
- **Related documentation:** [Contacts module](../modules/employee-contacts.md),
  [requirements](../02-functional-requirements.md),
  [evidence register](./evidence-register.md).

## Observable structure

```text
Portal
├── Header and primary navigation
├── Employee summary/profile area (values omitted)
├── Me secondary navigation
│   └── Contacts [active]
└── Contacts content
    ├── Current Address textarea
    ├── Permanent Address textarea
    ├── Work Phone text input
    ├── Mobile text input
    ├── Personal Mobile Number text input
    ├── Personal Email text input
    ├── Six additional controls with labels withheld
    ├── Address textarea
    └── Family / Emergency Contacts section
        └── Add New link
```

## Sanitized field metadata

| Visible label | Control | Read-only | Disabled | Native required | Placeholder |
|---|---|---:|---:|---:|---|
| Current Address | Textarea | Yes | No | No | None observed |
| Permanent Address | Textarea | Yes | No | No | None observed |
| Work Phone | Text input; international-phone wrapper | No | No | No | None observed |
| Mobile | Text input; international-phone wrapper | No | No | No | None observed |
| Personal Mobile Number | Text input; international-phone wrapper | No | No | No | None observed |
| Personal Email | Text input | No | No | No | None observed |
| Additional field 1 — label withheld | Text input | No | No | No | None observed |
| Additional field 2 — label withheld | Text input | No | No | No | None observed |
| Additional field 3 — label withheld | Text input | No | No | No | None observed |
| Additional field 4 — label withheld | Text input | No | No | No | None observed |
| Additional field 5 — label withheld | Textarea | No | No | No | None observed |
| Additional field 6 — label withheld | Text input | No | No | No | None observed |
| Address | Textarea | No | No | No | None observed |

The six withheld labels were not copied because their text could not be
reliably separated from private contact information. Their purpose and
grouping are **UNKNOWN**. The DOM contained no `select` element among the
visible form controls.

## Interactive elements and limits

- The Contacts secondary-navigation link has `href="#"` and is active.
- One Add New link, two address-edit-style icon links, and thirteen
  `icntime` icon links were visible. No icon link had an accessible name or
  title in the inspected DOM.
- The thirteen visible form controls had no programmatically associated
  labels, `aria-label`, `aria-labelledby`, or title-based names.
- No field values, exact defaults, contact names, phone numbers, email
  addresses, addresses, or relationship values are included.
- Two address textareas were read-only in the DOM. All other visible
  controls were enabled and not read-only in the DOM; this does not establish
  saveability.
- No action was activated. Add/edit, validation, persistence, and
  authorization behavior remain unknown.
