# FYHBA-SAL-002 — Me → Salary Details structural transcription

- **Capture date:** 2026-12-09.
- **URL:** `https://fyhba.peopleapps.in/Pages/LeftSegment/MyDetails.aspx`.
- **Account role:** Employee.
- **Capture type:** Sanitized DOM-derived structural metadata.
- **Redaction:** No salary, payroll, bank, payment, tax, employee, or other
  personal values are included. Heading text and unapproved link labels were
  withheld. This is not a raw DOM snapshot.
- **Related documentation:** [Salary Details module](../modules/employee-salary-details.md),
  [requirements](../02-functional-requirements.md),
  [evidence register](./evidence-register.md).

## Safe structural observations

```text
Portal
└── Me secondary navigation
    └── Salary Details [current]
        └── Page content (sensitive text not transcribed)
            ├── Three visible heading elements [text omitted]
            ├── One form element
            └── Four visible text inputs
```

The page title is **People** and the URL remained `MyDetails.aspx`. No native
table rows were found. The DOM contained twenty-seven visible links; only the
Salary Details navigation label was retained. No visible native button,
select, or textarea was detected. Link-based actions were not activated.

## Text-input metadata

| Input | Type | Disabled | Read-only | Required | Associated label | `aria-label` / `aria-labelledby` / title |
|---|---|---:|---:|---:|---|---|
| Visible input 1 | Text | No | No | No | None detected | None detected |
| Visible input 2 | Text | No | No | No | None detected | None detected |
| Visible input 3 | Text | No | No | No | None detected | None detected |
| Visible input 4 | Text | No | No | No | None detected | None detected |

Input values were not accessed. DOM state does not establish whether any input
is editable or saveable.

## Privacy and inspection limits

- Heading text, field labels, input values, link labels other than Salary
  Details, and selected states were not recorded because financial and
  employee values could not be safely separated from the view.
- No payslip, salary document, tax/bank/payment control, or content link was
  opened or activated.
- Salary-specific sections, empty/error states, calculations, permissions,
  and workflows remain **UNKNOWN**.
- Raw browser snapshots stay in the git-ignored `.playwright-mcp/` directory;
  this sanitized transcription must not be replaced with raw page content.
