# Evidence Register

All captures are from the live FYHBA PeopleHR portal in an authenticated
Employee session. Capture date: **2026-12-09**. Personal data values are not
reproduced in shareable evidence.

| Evidence ID | Page / section | Capture type | File / location | What it demonstrates | Redaction status | Related documentation |
|---|---|---|---|---|---|---|
| `FYHBA-PER-001` | Me → Personal navigation | Screenshot | [FYHBA-PER-001.png](../screenshots/FYHBA-PER-001.png) | Cropped to the active Personal navigation link; evidence of the selected module without employee values. | Sanitized by capture scope; no employee data visible. | [Personal module](../modules/employee-personal.md), [discovery register](../01-discovery-register.md). |
| `FYHBA-PER-002` | Me → Personal content | DOM snapshot transcription | [FYHBA-PER-002-personal-dom.redacted.md](./FYHBA-PER-002-personal-dom.redacted.md) | Field labels, control types/states, navigation hierarchy, and evidence limitations. | Employee values and selected states omitted; derived from read-only accessibility/DOM inspection. | [Personal module](../modules/employee-personal.md), [requirements](../02-functional-requirements.md), [rules](../03-business-rules.md), [RBAC](../04-rbac-matrix.md). |
| `FYHBA-PER-003` | Me → Personal full page | Screenshot | Restricted local path: `.playwright-mcp/FYHBA-PER-003-private.png` | Private full-page visual record for the inspection; includes production employee information. | **Raw, not redacted.** Retained only in the git-ignored local Playwright directory; do not copy, commit, or distribute. | [Personal module](../modules/employee-personal.md), [screenshots README](../screenshots/README.md). |
| `FYHBA-CON-001` | Me → Contacts secondary navigation | Playwright element screenshot | [FYHBA-CON-001.png](../screenshots/FYHBA-CON-001.png) | Screenshot cropped to the Contacts navigation tab only; demonstrates the selected module without employee values. | Sanitized by capture scope; no contact details visible. | [Contacts module](../modules/employee-contacts.md), [discovery register](../01-discovery-register.md). |
| `FYHBA-CON-002` | Me → Contacts content | Sanitized Playwright DOM inspection/transcription | [FYHBA-CON-002-contacts-dom.redacted.md](./FYHBA-CON-002-contacts-dom.redacted.md) | Value-free transcription of visible structure, recognized labels, control metadata, and limitations. | Contact names, values, and label text that could identify a person are omitted; not a raw browser snapshot. | [Contacts module](../modules/employee-contacts.md), [requirements](../02-functional-requirements.md), [RBAC](../04-rbac-matrix.md). |
| `FYHBA-SKL-001` | Me → Skills navigation | Playwright element screenshot | [FYHBA-SKL-001.png](../screenshots/FYHBA-SKL-001.png) | Screenshot cropped to the active Skills secondary-navigation tab; no employee or skill values visible. | Sanitized by capture scope. | [Skills module](../modules/employee-skills.md), [discovery register](../01-discovery-register.md). |
| `FYHBA-SKL-002` | Me → Skills / Personal Skills | Sanitized Playwright DOM inspection/transcription | [FYHBA-SKL-002-skills-dom.redacted.md](./FYHBA-SKL-002-skills-dom.redacted.md) | Value-free structure, navigation, control metadata, and inspection limitations. | Employee identifiers and individual skill values omitted; not a raw browser snapshot. | [Skills module](../modules/employee-skills.md), [requirements](../02-functional-requirements.md), [RBAC](../04-rbac-matrix.md). |
| `FYHBA-SAL-001` | Me → Salary Details navigation | Playwright element screenshot | [FYHBA-SAL-001.png](../screenshots/FYHBA-SAL-001.png) | Screenshot cropped to the Salary Details navigation tab only. | Sanitized by capture scope; no financial or employee values visible. | [Salary Details module](../modules/employee-salary-details.md), [discovery register](../01-discovery-register.md). |
| `FYHBA-SAL-002` | Me → Salary Details content | Sanitized Playwright DOM inspection/transcription | [FYHBA-SAL-002-salary-details-dom.redacted.md](./FYHBA-SAL-002-salary-details-dom.redacted.md) | Value-free structure and control metadata; sensitive headings, values, and unapproved link labels omitted. | Sanitized transcription only; no raw DOM or financial values included. | [Salary Details module](../modules/employee-salary-details.md), [requirements](../02-functional-requirements.md), [RBAC](../04-rbac-matrix.md). |
| `FYHBA-MPL-001` | Me → Planner navigation | Playwright element screenshot | [FYHBA-MPL-001.png](../screenshots/FYHBA-MPL-001.png) | Screenshot cropped to the Me secondary-navigation Planner link only; excludes calendar content. | Sanitized by capture scope; no event or employee values visible. | [Planner module](../modules/employee-planner.md), [discovery register](../01-discovery-register.md). |
| `FYHBA-MPL-002` | Me → Planner content | Sanitized Playwright DOM inspection/transcription | [FYHBA-MPL-002-planner-dom.redacted.md](./FYHBA-MPL-002-planner-dom.redacted.md) | Value-free page, table, and control structure; calendar cell content and unsafe labels omitted. | Sanitized transcription only; no raw DOM or event values included. | [Planner module](../modules/employee-planner.md), [requirements](../02-functional-requirements.md), [RBAC](../04-rbac-matrix.md). |
| `FYHBA-MEX-001` | Me → Expenses navigation | Playwright element screenshot | [FYHBA-MEX-001.png](../screenshots/FYHBA-MEX-001.png) | Screenshot cropped to the active Me secondary-navigation Expenses link; no claim content visible. | Sanitized by capture scope. | [Expenses module](../modules/employee-expenses.md), [discovery register](../01-discovery-register.md). |
| `FYHBA-MEX-002` | Me → Expenses content | Sanitized DOM-derived structural transcription | [FYHBA-MEX-002-expenses-dom.redacted.md](./FYHBA-MEX-002-expenses-dom.redacted.md) | Value-free structure, navigation, and control metadata; no financial or personal content transcribed. | Sanitized transcription only; no raw DOM, table-cell content, or financial values included. | [Expenses module](../modules/employee-expenses.md), [requirements](../02-functional-requirements.md), [RBAC](../04-rbac-matrix.md). |
| `FYHBA-MDO-001` | Me → Documents navigation | Playwright element screenshot | [FYHBA-MDO-001.png](../screenshots/FYHBA-MDO-001.png) | Screenshot cropped to the active Me secondary-navigation Documents link; no employee document content visible. | Sanitized by capture scope. | [Documents module](../modules/employee-documents.md), [discovery register](../01-discovery-register.md). |
| `FYHBA-MDO-002` | Me → Documents content | Sanitized DOM-derived structural transcription | [FYHBA-MDO-002-documents-dom.redacted.md](./FYHBA-MDO-002-documents-dom.redacted.md) | Value-free structure and control metadata; document rows, labels, metadata, and contents were not inspected. | Sanitized transcription only; no raw DOM or employee document information included. | [Documents module](../modules/employee-documents.md), [requirements](../02-functional-requirements.md), [RBAC](../04-rbac-matrix.md). |
| `FYHBA-MTH-001` | Me → Thanks navigation | Playwright element screenshot | [FYHBA-MTH-001.png](../screenshots/FYHBA-MTH-001.png) | Cropped to the Me secondary-navigation Thanks link only; excludes appreciation content. | Sanitized by capture scope; no employee or appreciation content visible. | [Thanks module](../modules/employee-thanks.md), [discovery register](../01-discovery-register.md). |
| `FYHBA-MTH-002` | Me → Thanks view structure | Sanitized DOM-derived structural transcription | [FYHBA-MTH-002-thanks-dom.redacted.md](./FYHBA-MTH-002-thanks-dom.redacted.md) | Value-free structure and navigation metadata; no posts, comments, or personal content transcribed. | Sanitized transcription only; no raw DOM or appreciation content included. | [Thanks module](../modules/employee-thanks.md), [requirements](../02-functional-requirements.md), [RBAC](../04-rbac-matrix.md). |
| `FYHBA-TDS-001` | Me → TDS Declaration navigation | Playwright element screenshot | [FYHBA-TDS-001.png](../screenshots/FYHBA-TDS-001.png) | Cropped to the active Me secondary-navigation TDS Declaration link only; excludes declaration content. | Sanitized by capture scope; no tax, financial, or employee content visible. | [TDS Declaration module](../modules/employee-tds-declaration.md), [discovery register](../01-discovery-register.md). |
| `FYHBA-TDS-002` | Me → TDS Declaration view structure | Sanitized DOM-derived structural transcription | [FYHBA-TDS-002-tds-dom.redacted.md](./FYHBA-TDS-002-tds-dom.redacted.md) | Value-free structure and navigation metadata; no tax, financial, proof, or personal content transcribed. | Sanitized transcription only; no raw DOM or declaration content included. | [TDS Declaration module](../modules/employee-tds-declaration.md), [requirements](../02-functional-requirements.md), [RBAC](../04-rbac-matrix.md). |
| `FYHBA-SLOAN-001` | Me → Salary Loan navigation | Playwright element screenshot | [FYHBA-SLOAN-001.png](../screenshots/FYHBA-SLOAN-001.png) | Cropped to the active Me secondary-navigation Salary Loan link only; excludes loan content. | Sanitized by capture scope; no loan, financial, or employee content visible. | [Salary Loan module](../modules/employee-salary-loan.md), [discovery register](../01-discovery-register.md). |
| `FYHBA-SLOAN-002` | Me → Salary Loan view structure | Sanitized DOM-derived structural transcription | [FYHBA-SLOAN-002-salary-loan-dom.redacted.md](./FYHBA-SLOAN-002-salary-loan-dom.redacted.md) | Value-free structure and navigation metadata; no loan, financial, document, or personal content transcribed. | Sanitized transcription only; no raw DOM or loan content included. | [Salary Loan module](../modules/employee-salary-loan.md), [requirements](../02-functional-requirements.md), [RBAC](../04-rbac-matrix.md). |
| `FYHBA-TDOC-001` | Top-level Documents navigation | Playwright element screenshot | [FYHBA-TDOC-001.png](../screenshots/FYHBA-TDOC-001.png) | Cropped to the active top-level primary-navigation Documents link only; excludes document content. | Sanitized by capture scope; no document or personal content visible. | [Top-level Documents module](../modules/top-level-documents.md), [discovery register](../01-discovery-register.md). |
| `FYHBA-TDOC-002` | Top-level Documents view structure | Sanitized DOM-derived structural transcription | [FYHBA-TDOC-002-top-level-documents-dom.redacted.md](./FYHBA-TDOC-002-top-level-documents-dom.redacted.md) | Aggregate structure and navigation metadata only; no document rows, card text, metadata, or contents transcribed. | Sanitized transcription only; no raw DOM or document content included. | [Top-level Documents module](../modules/top-level-documents.md), [requirements](../02-functional-requirements.md), [RBAC](../04-rbac-matrix.md). |
| `FYHBA-TTHANK-001` | Top-level Thanks navigation | Playwright element screenshot | [FYHBA-TTHANK-001.png](../screenshots/FYHBA-TTHANK-001.png) | Cropped to the active top-level primary-navigation Thanks link only; excludes appreciation content. | Sanitized by capture scope; no appreciation or employee content visible. | [Top-level Thanks module](../modules/top-level-thanks.md), [discovery register](../01-discovery-register.md). |
| `FYHBA-TTHANK-002` | Top-level Thanks view structure | Sanitized DOM-derived structural transcription | [FYHBA-TTHANK-002-top-level-thanks-dom.redacted.md](./FYHBA-TTHANK-002-top-level-thanks-dom.redacted.md) | Aggregate structure and navigation metadata only; no posts, comments, or personal content transcribed. | Sanitized transcription only; no raw DOM or appreciation content included. | [Top-level Thanks module](../modules/top-level-thanks.md), [requirements](../02-functional-requirements.md), [RBAC](../04-rbac-matrix.md). |
| `FYHBA-TPLAN-001` | Top-level Planner navigation | Playwright element screenshot | [FYHBA-TPLAN-001.png](../screenshots/FYHBA-TPLAN-001.png) | Cropped to the active top-level primary-navigation Planner item only; excludes calendar content. | Sanitized by capture scope; no schedule or employee content visible. | [Top-level Planner module](../modules/top-level-planner.md), [discovery register](../01-discovery-register.md). |
| `FYHBA-TPLAN-002` | Top-level Planner view structure | Sanitized DOM-derived structural transcription | [FYHBA-TPLAN-002-top-level-planner-dom.redacted.md](./FYHBA-TPLAN-002-top-level-planner-dom.redacted.md) | Aggregate structure and navigation metadata only; no calendar cells or event/task content transcribed. | Sanitized transcription only; no raw DOM or personal schedule content included. | [Top-level Planner module](../modules/top-level-planner.md), [requirements](../02-functional-requirements.md), [RBAC](../04-rbac-matrix.md). |
| `FYHBA-TTASK-001` | Top-level Tasks navigation | Playwright element screenshot | [FYHBA-TTASK-001.png](../screenshots/FYHBA-TTASK-001.png) | Cropped to the active top-level primary-navigation Tasks item only; excludes task content. | Sanitized by capture scope; no task or employee content visible. | [Top-level Tasks module](../modules/top-level-tasks.md), [discovery register](../01-discovery-register.md). |
| `FYHBA-TTASK-002` | Top-level Tasks view structure | Sanitized DOM-derived structural transcription | [FYHBA-TTASK-002-top-level-tasks-dom.redacted.md](./FYHBA-TTASK-002-top-level-tasks-dom.redacted.md) | Aggregate structure and navigation metadata only; no task content transcribed. | Sanitized transcription only; no raw DOM or personal task content included. | [Top-level Tasks module](../modules/top-level-tasks.md), [requirements](../02-functional-requirements.md), [RBAC](../04-rbac-matrix.md). |
| `FYHBA-TTASK-003` | Top-level Tasks subnavigation and controls | Sanitized DOM-derived structural transcription | [FYHBA-TTASK-003-top-level-tasks-submodules.redacted.md](./FYHBA-TTASK-003-top-level-tasks-submodules.redacted.md) | Active-state verification and aggregate structure for seven visible submodules, generic parent-control metadata, and the navigation-panel scroll check. | Sanitized transcription only; no task values, control values, raw DOM, or personal content included. | [Top-level Tasks module](../modules/top-level-tasks.md), [discovery register](../01-discovery-register.md), [requirements](../02-functional-requirements.md). |
| `FYHBA-TAUTH-001` | Top-level Authorizations navigation | Reviewed navigation-only composite screenshot | [FYHBA-TAUTH-001.png](../screenshots/FYHBA-TAUTH-001.png) | Composite contains only the active primary Authorizations item and the five-item subnavigation panel. | Reviewed and sanitized by element-level capture; no record content is visible. | [Top-level Authorizations module](../modules/top-level-authorizations.md), [discovery register](../01-discovery-register.md). |
| `FYHBA-TAUTH-002` | Top-level Authorizations submodules and structure | Sanitized structural transcription | [FYHBA-TAUTH-002-top-level-authorizations-submodules.redacted.md](./FYHBA-TAUTH-002-top-level-authorizations-submodules.redacted.md) | Active-state verification, aggregate counts for five submodules, safe shared-control metadata, and sidebar bottom-scroll result. | Sanitized transcription only; no record values, personal data, raw DOM, or HTML snapshot included. | [Top-level Authorizations module](../modules/top-level-authorizations.md), [discovery register](../01-discovery-register.md), [requirements](../02-functional-requirements.md), [RBAC](../04-rbac-matrix.md). |
| `FYHBA-TNEWS-001` | Top-level News navigation | Playwright element screenshot | [FYHBA-TNEWS-001.png](../screenshots/FYHBA-TNEWS-001.png) | Cropped to the active primary-navigation News item only; excludes article and employee content. | Reviewed and sanitized by capture scope. | [Top-level News module](../modules/top-level-news.md), [discovery register](../01-discovery-register.md). |
| `FYHBA-TNEWS-002` | Top-level News view structure | Sanitized DOM-derived structural transcription | [FYHBA-TNEWS-002-top-level-news-dom.redacted.md](./FYHBA-TNEWS-002-top-level-news-dom.redacted.md) | Value-free aggregate structure and navigation metadata; no article/post text or identifying information transcribed. | Sanitized transcription only; no raw DOM or content included. | [Top-level News module](../modules/top-level-news.md), [requirements](../02-functional-requirements.md), [RBAC](../04-rbac-matrix.md). |
| `FYHBA-TREP-001` | Top-level Reports navigation | Playwright element screenshot | [FYHBA-TREP-001.png](../screenshots/FYHBA-TREP-001.png) | Cropped to the active primary-navigation Reports item only; excludes catalog content. | Reviewed and sanitized by capture scope. | [Top-level Reports module](../modules/top-level-reports.md), [discovery register](../01-discovery-register.md). |
| `FYHBA-TREP-002` | Top-level Reports view structure | Sanitized DOM-derived structural transcription | [FYHBA-TREP-002-top-level-reports-dom.redacted.md](./FYHBA-TREP-002-top-level-reports-dom.redacted.md) | Value-free aggregate structure, including article/list element counts; no report labels, results, or employee values transcribed. | Sanitized transcription only; no raw DOM or report content included. | [Top-level Reports module](../modules/top-level-reports.md), [requirements](../02-functional-requirements.md), [RBAC](../04-rbac-matrix.md). |
| `FYHBA-TNOTIF-001` | Top-level Notifications navigation | Playwright element screenshot | [FYHBA-TNOTIF-001.png](../screenshots/FYHBA-TNOTIF-001.png) | Cropped to the active primary-navigation Notifications item only; excludes message content. | Reviewed and sanitized by capture scope. | [Top-level Notifications module](../modules/top-level-notifications.md), [discovery register](../01-discovery-register.md). |
| `FYHBA-TNOTIF-002` | Top-level Notifications view structure | Sanitized DOM-derived structural transcription | [FYHBA-TNOTIF-002-top-level-notifications-dom.redacted.md](./FYHBA-TNOTIF-002-top-level-notifications-dom.redacted.md) | Aggregate structure and navigation metadata only; no notification text, dates, employee details, or record contents transcribed. | Sanitized transcription only; no raw DOM or message content included. | [Top-level Notifications module](../modules/top-level-notifications.md), [requirements](../02-functional-requirements.md), [RBAC](../04-rbac-matrix.md). |
| `FYHBA-TORG-001` | Top-level Org Chart navigation | Playwright element screenshot | [FYHBA-TORG-001.png](../screenshots/FYHBA-TORG-001.png) | Cropped to the active primary-navigation Org Chart item only; excludes chart and employee content. | Reviewed and sanitized by capture scope. | [Top-level Org Chart module](../modules/top-level-org-chart.md), [discovery register](../01-discovery-register.md). |
| `FYHBA-TORG-002` | Top-level Org Chart view structure | Sanitized DOM-derived structural transcription | [FYHBA-TORG-002-top-level-org-chart-dom.redacted.md](./FYHBA-TORG-002-top-level-org-chart-dom.redacted.md) | Value-free aggregate control and chart-region structure; no chart node or employee information transcribed. | Sanitized transcription only; no raw DOM or employee content included. | [Top-level Org Chart module](../modules/top-level-org-chart.md), [requirements](../02-functional-requirements.md), [RBAC](../04-rbac-matrix.md). |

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
- **Contacts capture:** `FYHBA-CON-001` is cropped to the navigation tab.
  Raw browser snapshots generated during inspection remain private under the
  git-ignored `.playwright-mcp/` directory; only the sanitized transcription
  `FYHBA-CON-002` is shareable.
- **Skills capture:** `FYHBA-SKL-001` is cropped to the Skills navigation
  tab. Raw browser snapshots remain private under `.playwright-mcp/`; only
  the sanitized transcription `FYHBA-SKL-002` is shareable.
- **Salary Details capture:** `FYHBA-SAL-001` is cropped to the navigation
  tab. `FYHBA-SAL-002` records structural metadata only; headings and other
  link labels that could contain financial or personal data were omitted.
  Raw browser snapshots remain private under `.playwright-mcp/`.
- **Me → Planner capture:** `FYHBA-MPL-001` is cropped to the secondary
  navigation link. `FYHBA-MPL-002` records structural metadata only; event
  text, dates, and other personal calendar content were not transcribed.
  Raw browser snapshots remain private under `.playwright-mcp/`.
- **Me → Expenses capture:** `FYHBA-MEX-001` is cropped to the active
  secondary-navigation link. `FYHBA-MEX-002` records structural metadata
  only; expense values, transaction contents, heading text, and non-navigation
  link labels were not read or transcribed. Raw browser captures remain
  private under `.playwright-mcp/`.
- **Me → Documents capture:** `FYHBA-MDO-001` is cropped to the active
  secondary-navigation link. `FYHBA-MDO-002` records structural metadata
  only; document rows, filenames, labels, metadata, and contents were not
  inspected. Raw browser captures remain private under `.playwright-mcp/`.
- **Me → Thanks capture:** `FYHBA-MTH-001` is cropped to the Me
  secondary-navigation Thanks link only. `FYHBA-MTH-002` records aggregate
  structure and the verified navigation state; appreciation content,
  employee details, and non-navigation link labels were not inspected. The
  separate top-level Thanks destination was not opened. Raw browser captures
  remain private under `.playwright-mcp/`.
- **Me → TDS Declaration capture:** Captured 2026-12-09 from
  `https://fyhba.peopleapps.in/Pages/LeftSegment/MyDetails.aspx` in the
  authenticated Employee session. `FYHBA-TDS-001` is cropped to the active
  Me secondary-navigation link only. `FYHBA-TDS-002` records aggregate
  structure and the verified navigation state; tax values, option labels,
  declarations, proofs, and non-navigation link labels were not inspected.
  Raw browser captures remain private under `.playwright-mcp/`.
- **Me → Salary Loan capture:** Captured 2026-12-09 from
  `https://fyhba.peopleapps.in/Pages/LeftSegment/MyDetails.aspx` in the
  authenticated Employee session. `FYHBA-SLOAN-001` is cropped to the active
  Me secondary-navigation link only. `FYHBA-SLOAN-002` records aggregate
  structure and the verified navigation state; loan records, financial
  values, repayment details, documents, and non-navigation link labels were
  not inspected. Raw browser captures remain private under `.playwright-mcp/`.
- **Top-level Documents capture:** Captured 2026-12-09 from
  `https://fyhba.peopleapps.in/Pages/LeftSegment/Document.aspx` in the
  authenticated Employee session. `FYHBA-TDOC-001` is cropped to the active
  primary-navigation Documents link only. `FYHBA-TDOC-002` records aggregate
  structure and the verified navigation state; document rows, cards, names,
  metadata, and contents were not inspected. Me → Documents is a separate
  secondary-navigation destination. Raw browser captures remain private
  under `.playwright-mcp/`.
- **Top-level Thanks capture:** Captured 2026-12-09 from
  `https://fyhba.peopleapps.in/Pages/LeftSegment/Thanks.aspx` in the
  authenticated Employee session. `FYHBA-TTHANK-001` is cropped to the
  active primary-navigation Thanks link only. `FYHBA-TTHANK-002` records
  aggregate structure and the verified navigation state; posts, comments,
  employee details, and image content were not inspected. Me → Thanks is a
  separate secondary-navigation destination. Raw browser captures remain
  private under `.playwright-mcp/`.
- **Top-level Planner capture:** Captured 2026-12-09 from
  `https://fyhba.peopleapps.in/Pages/LeftSegment/CompanyPlanner.aspx` in the
  authenticated Employee session. `FYHBA-TPLAN-001` is cropped to the active
  primary-navigation Planner item only. `FYHBA-TPLAN-002` records aggregate
  structure and the verified navigation state; calendar cell text, event/task
  details, dates, employee information, and image content were not inspected.
  Me → Planner is a separate secondary-navigation destination. Raw browser
  captures remain private under `.playwright-mcp/`.
- **Top-level Tasks capture:** Captured 2026-12-09 from
  `https://fyhba.peopleapps.in/Pages/LeftSegment/Task.aspx` in the
  authenticated Employee session. `FYHBA-TTASK-001` is cropped to the active
  primary-navigation Tasks item only. `FYHBA-TTASK-002` records aggregate
  structure and the verified navigation state; task titles, descriptions,
  assignees, dates, and other task content were not inspected. Task-related
  references in Planner, Me, and Authorizations remain separate. Raw browser
  captures remain private under `.playwright-mcp/`.
- **Top-level Tasks submodule capture:** Captured 2026-12-09 from the same
  Tasks route in the authenticated Employee session. `FYHBA-TTASK-003` records
  only the seven visible subnavigation labels, active states, aggregate
  structure, generic shared-control metadata, and the result of scrolling the
  subnavigation panel to its bottom. No task records, dates, employee values,
  filter options, or control effects were inspected. Raw browser captures
  remain private under `.playwright-mcp/`.
- **Top-level Authorizations capture:** Captured 2026-12-09 from
  `https://fyhba.peopleapps.in/Pages/LeftSegment/Authorization.aspx` in the
  authenticated Employee session. `FYHBA-TAUTH-001` is a reviewed composite
  of two element-level navigation captures only. `FYHBA-TAUTH-002` records
  five active submodules and value-free aggregate structure. No request,
  attendance, timesheet, logbook, expense, or employee content was inspected.
  Raw browser captures remain private under `.playwright-mcp/`.
