# FYHBA-PER-002 — Me → Personal DOM-derived transcription

- **Capture date:** 2026-12-09.
- **URL:** `https://fyhba.peopleapps.in/Pages/LeftSegment/MyDetails.aspx`.
- **Account role:** Employee.
- **Capture type:** Sanitized accessibility/DOM snapshot transcription.
- **Redaction:** Employee values, identifiers, dates, and selected states
  omitted. This is not a raw browser snapshot.
- **Related documentation:** [Personal module](../modules/employee-personal.md),
  [requirements](../02-functional-requirements.md),
  [evidence register](./evidence-register.md).

## Observable structure

```text
Portal
├── Header and primary navigation
├── Me employee-summary area
│   ├── Employee profile/photo area (values omitted)
│   └── Me secondary navigation
│       ├── Planner
│       ├── Expenses
│       ├── Documents
│       ├── Personal [active]
│       ├── Salary Details
│       ├── Contacts
│       ├── Skills
│       ├── Thanks
│       ├── TDS Declaration
│       └── Salary Loan
└── Personal content panel
    └── 29 labeled field blocks (labels transcribed below)
```

## Field labels and sanitized control metadata

| # | Label | DOM control summary |
|---:|---|---|
| 1 | Title | Select-one; block styled non-editable; not opened. |
| 2 | First Name * | Text; read-only. |
| 3 | Middle Name | Text; not read-only in DOM. |
| 4 | Last Name * | Text; read-only. |
| 5 | Known as | Text; not read-only in DOM. |
| 6 | Email | Text; read-only. |
| 7 | Gender | Two disabled radio controls; option labels Male and Female; selected state omitted. |
| 8 | Date of Birth | Text; read-only. |
| 9 | Marital Status | Select-one; five non-selected labels observed: Married, Widowed, Separated, Divorced, Single; selected option omitted. |
| 10 | Marriage Date | Text; not read-only in DOM. |
| 11 | Father/Husband Name | Text; not read-only in DOM. |
| 12 | Employee Photo | File input; not activated. |
| 13 | Start Date | Text; read-only. |
| 14 | Continuous Service Date | Text; read-only. |
| 15 | Reports to | Select-one and text controls; disabled. |
| 16 | Additional Reports To | Multi-select and text controls; disabled. |
| 17 | Job Role * | Select-one; block styled non-editable; required marker visible. |
| 18 | Grade | Select-one; block styled non-editable. |
| 19 | Company * | Select-one; block styled non-editable; required marker visible. |
| 20 | Location * | Select-one; block styled non-editable; required marker visible. |
| 21 | Department * | Select-one; block styled non-editable; required marker visible. |
| 22 | Employee ID | Text; read-only. |
| 23 | Aadhar Number | Text; read-only. |
| 24 | Name as per Aadhar | Text; not read-only in DOM. |
| 25 | PAN Number | Text; read-only. |
| 26 | Name as per PAN | Text; not read-only in DOM. |
| 27 | Nationality | Select-one; block styled non-editable. |
| 28 | Employment Type * | Select-one; block styled non-editable; required marker visible. |
| 29 | On Contract | Disabled checkbox in a non-editable-styled block; state omitted. |

## Interactive elements and limits

- The Personal secondary-navigation link is active and has `href="#"`.
- Icon-only links are adjacent to field blocks; their purpose is unknown.
- A photo-area edit icon and Employee Photo file input are present; neither was
  activated.
- No employee values, exact defaults, current selections, or validation
  messages are included.
- HTML required attributes were false on inspected native controls; the meaning
  of visible asterisks and any other validation are not established.
- The standard accessibility snapshot exposed the portal shell and Me
  navigation but not these fields. The reason is unknown.
- This transcription is based on read-only DOM metadata. It is not a claim
  about save behavior, server-side validation, database structure, or API
  contracts.
