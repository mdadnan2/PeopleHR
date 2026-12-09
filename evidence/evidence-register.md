# Evidence Register

All captures are from the live FYHBA PeopleHR portal in an authenticated
Employee session. Capture date: **2026-12-09**. Personal data values are not
reproduced in shareable evidence.

| Evidence ID | Page / section | Capture type | File / location | What it demonstrates | Redaction status | Related documentation |
|---|---|---|---|---|---|---|
| `FYHBA-PER-001` | Me → Personal navigation | Screenshot | [FYHBA-PER-001.png](../screenshots/FYHBA-PER-001.png) | Cropped to the active Personal navigation link; evidence of the selected module without employee values. | Sanitized by capture scope; no employee data visible. | [Personal module](../modules/employee-personal.md), [discovery register](../01-discovery-register.md). |
| `FYHBA-PER-002` | Me → Personal content | DOM snapshot transcription | [FYHBA-PER-002-personal-dom.redacted.md](./FYHBA-PER-002-personal-dom.redacted.md) | Field labels, control types/states, navigation hierarchy, and evidence limitations. | Employee values and selected states omitted; derived from read-only accessibility/DOM inspection. | [Personal module](../modules/employee-personal.md), [requirements](../02-functional-requirements.md), [rules](../03-business-rules.md), [RBAC](../04-rbac-matrix.md). |
| `FYHBA-PER-003` | Me → Personal full page | Screenshot | Restricted local path: `.playwright-mcp/FYHBA-PER-003-private.png` | Private full-page visual record for the inspection; includes production employee information. | **Raw, not redacted.** Retained only in the git-ignored local Playwright directory; do not copy, commit, or distribute. | [Personal module](../modules/employee-personal.md), [screenshots README](../screenshots/README.md). |

## Capture context

- **Application URL:** `https://fyhba.peopleapps.in/Pages/LeftSegment/MyDetails.aspx`
- **Account role:** Employee.
- **Environment:** Live production; read-only inspection.
- **Production writes:** None. No field was edited, form submitted, document
  uploaded, or action control activated.
- **Other evidence:** Playwright-generated raw page/console artifacts in
  `.playwright-mcp/` may contain employee data. The directory is git-ignored
  and restricted to the local workspace. No raw artifact is copied into this
  evidence folder.
