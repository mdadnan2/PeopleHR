# RBAC Matrix

## Status

Available evidence is insufficient to establish the original portal's role
permissions. The following entries are deliberately conservative.

| Capability | Employee | Manager | HR | Administrator | Evidence |
|---|---|---|---|---|---|
| View signed-in employee's Dashboard | OBSERVED for the authenticated session; role mapping UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | DASH-OBS-001, DASH-OBS-002 |
| View team leave / pending-approval summaries | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | DASH-OBS-005 |
| Trigger attendance controls | UNKNOWN; visible affordance only | UNKNOWN | UNKNOWN | UNKNOWN | DASH-OBS-003, DASH-UNK-004 |
| Request other events from Dashboard | UNKNOWN; visible affordance only | UNKNOWN | UNKNOWN | UNKNOWN | DASH-OBS-005, DASH-UNK-004 |
| Open Me → Personal in the inspected session | VERIFIED for the available Employee account; does not establish self-only data scope | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-PER-001`, `FYHBA-PER-002` |
| View each Personal field / national identifier | UNKNOWN beyond the current session rendering; field-level policy not tested | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-PER-002` |
| Edit or save Personal fields / upload photo | UNKNOWN; some fields look non-read-only and a file input is visible, but no action was attempted | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-PER-002` |

Do not treat the current authenticated session as proof of role-specific
authorization behavior.

## Me → Contacts

| Capability | Employee | Manager | HR | Administrator | Evidence |
|---|---|---|---|---|---|
| Open Me → Contacts in the inspected session | VERIFIED for the available Employee account; does not establish self-only data scope | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-CON-001`, `FYHBA-CON-002` |
| View the Contacts panel in the inspected session | OBSERVED; personal values intentionally omitted | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-CON-002` |
| Edit address/contact fields or activate Add New | UNKNOWN; visible affordances were not activated | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-CON-002` |

The visible Add New and edit-style controls do not establish permission or
successful behavior for any role.

## Me → Skills

| Capability | Employee | Manager | HR | Administrator | Evidence |
|---|---|---|---|---|---|
| Open Me → Skills in the inspected session | VERIFIED for the available Employee account | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-SKL-001`, `FYHBA-SKL-002` |
| View Personal Skills in the inspected session | OBSERVED; personal skill values intentionally omitted | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-SKL-002` |
| Open Team Skills or inspect team skill records | UNKNOWN; tab visible but not opened | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-SKL-002` |
| Add, edit, or delete skill data | UNKNOWN; no such action was tested | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-SKL-002` |

Visibility of the Team Skills tab does not establish access to other
employees' skill records or permissions for any role.

## Me → Salary Details

| Capability | Employee | Manager | HR | Administrator | Evidence |
|---|---|---|---|---|---|
| Open Me → Salary Details in the inspected session | VERIFIED for the available Employee account | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-SAL-001`, `FYHBA-SAL-002` |
| View particular salary, payroll, tax, or payment fields | UNKNOWN; content values and field labels were not transcribed | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-SAL-002` |
| Open or download payroll documents | UNKNOWN; link labels were withheld and no link was activated | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-SAL-002` |
| Edit or submit financial information | UNKNOWN; no control was activated | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-SAL-002` |

Page access in this Employee session does not establish field-level access or
authorization for any financial action.

## Me → Planner

| Capability | Employee | Manager | HR | Administrator | Evidence |
|---|---|---|---|---|---|
| Open Me → Planner in the inspected session | VERIFIED for the available Employee account | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-MPL-001`, `FYHBA-MPL-002` |
| View any particular event/task content or category | UNKNOWN; cell content was not read or recorded | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-MPL-002` |
| Create, edit, delete, or submit Planner data | UNKNOWN; no action was activated | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-MPL-002` |

The separate top-level Planner link and the Me → Planner link do not establish
permissions or data scope for either destination.

## Me → Expenses

| Capability | Employee | Manager | HR | Administrator | Evidence |
|---|---|---|---|---|---|
| Navigate to Me → Expenses in the inspected session | VERIFIED for the available Employee account; does not establish access to or scope of financial records | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-MEX-001`, `FYHBA-MEX-002` |
| View expense or reimbursement data | UNKNOWN; financial and personal content was not inspected | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-MEX-002` |
| Create, edit, submit, cancel, approve, or otherwise process an expense | UNKNOWN; no action was activated | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-MEX-002` |

Navigation and visible controls do not establish permission to view or change
financial records.

## Me → Documents

| Capability | Employee | Manager | HR | Administrator | Evidence |
|---|---|---|---|---|---|
| Navigate to Me → Documents in the inspected session | VERIFIED for the available Employee account | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-MDO-001`, `FYHBA-MDO-002` |
| View employee documents or their metadata | UNKNOWN; document labels, rows, and contents were not inspected | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-MDO-002` |
| Upload, download, preview, print, edit, delete, or share documents | UNKNOWN; no document action was attempted | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-MDO-002` |

Navigation visibility does not establish access to documents or authorization
for document actions.

## Me → Thanks

| Capability | Employee | Manager | HR | Administrator | Evidence |
|---|---|---|---|---|---|
| Navigate to Me → Thanks in the inspected session | VERIFIED for the available Employee account | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-MTH-001`, `FYHBA-MTH-002` |
| View appreciation or employee-specific content | UNKNOWN; content was not inspected | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-MTH-002` |
| Post, comment, react, or otherwise interact with content | UNKNOWN; no content-level action was activated | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-MTH-002` |

Navigation visibility does not establish content access, data scope, or
authorization for any action.

## Me → TDS Declaration

| Capability | Employee | Manager | HR | Administrator | Evidence |
|---|---|---|---|---|---|
| Navigate to Me → TDS Declaration in the inspected session | VERIFIED for the available Employee account | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TDS-001`, `FYHBA-TDS-002` |
| View tax declaration or financial information | UNKNOWN; content was not inspected | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TDS-002` |
| Create, edit, submit, confirm, or verify declaration information | UNKNOWN; no declaration control was activated | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TDS-002` |

Navigation visibility does not establish access to tax information, data
scope, or authorization for any declaration or proof action.

## Me → Salary Loan

| Capability | Employee | Manager | HR | Administrator | Evidence |
|---|---|---|---|---|---|
| Navigate to Me → Salary Loan in the inspected session | VERIFIED for the available Employee account | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-SLOAN-001`, `FYHBA-SLOAN-002` |
| View loan or financial information | UNKNOWN; content was not inspected | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-SLOAN-002` |
| Apply for, edit, submit, approve, or process a loan | UNKNOWN; no loan-related action was activated | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-SLOAN-002` |

Navigation visibility does not establish access to loan information, data
scope, or authorization for any financial or document action.

## Top-level Documents

| Capability | Employee | Manager | HR | Administrator | Evidence |
|---|---|---|---|---|---|
| Navigate to top-level Documents in the inspected session | VERIFIED for the available Employee account | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TDOC-001`, `FYHBA-TDOC-002` |
| View documents or document metadata | UNKNOWN; no document rows, cards, or metadata were inspected | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TDOC-002` |
| Upload, download, preview, print, export, or share documents | UNKNOWN; no document action was attempted | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TDOC-002` |

Top-level navigation visibility does not establish document access, data
scope, or authorization for any document action. Me → Documents is a separate
navigation destination.

## Top-level Thanks

| Capability | Employee | Manager | HR | Administrator | Evidence |
|---|---|---|---|---|---|
| Navigate to top-level Thanks in the inspected session | VERIFIED for the available Employee account | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TTHANK-001`, `FYHBA-TTHANK-002` |
| View appreciation or employee-specific content | UNKNOWN; content was not inspected | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TTHANK-002` |
| Post, comment, react, share, or otherwise interact with content | UNKNOWN; no content-level action was activated | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TTHANK-002` |

Primary-navigation visibility does not establish access to content, data
scope, or authorization for any action. Me → Thanks is a separate
navigation destination.

## Top-level Planner

| Capability | Employee | Manager | HR | Administrator | Evidence |
|---|---|---|---|---|---|
| Navigate to top-level Planner in the inspected session | VERIFIED for the available Employee account | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TPLAN-001`, `FYHBA-TPLAN-002` |
| View calendar, event, task, or personal schedule content | UNKNOWN; content was not inspected | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TPLAN-002` |
| Create, edit, delete, respond to, or otherwise process Planner content | UNKNOWN; no content-level action was activated | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TPLAN-002` |

Primary-navigation visibility does not establish access to calendar content,
data scope, or authorization for any action. Me → Planner is a separate
navigation destination.

## Top-level Tasks

| Capability | Employee | Manager | HR | Administrator | Evidence |
|---|---|---|---|---|---|
| Navigate to top-level Tasks in the inspected session | VERIFIED for the available Employee account | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TTASK-001`, `FYHBA-TTASK-002` |
| Navigate among the seven visible Tasks submodules in the inspected session | VERIFIED for the available Employee account | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TTASK-003` |
| View task content or data scope | UNKNOWN; content was not inspected | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TTASK-002` |
| Create, assign, edit, complete, close, or otherwise process task content | UNKNOWN; no task-level action was activated | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TTASK-002` |

Primary-navigation visibility does not establish access to task content, data
scope, or authorization for any action. Task-related references in Planner,
Me, and Authorizations are outside this inspection.

Navigation among submodule labels does not establish task-data access or
scope. Manager, HR, and Administrator permissions remain **UNKNOWN**.

## Top-level Authorizations

| Capability | Employee | Manager | HR | Administrator | Evidence |
|---|---|---|---|---|---|
| Navigate to Top-level Authorizations in the inspected session | VERIFIED for the available Employee account | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TAUTH-001`, `FYHBA-TAUTH-002` |
| Navigate among the five visible submodules | VERIFIED for the available Employee account | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TAUTH-002` |
| View request, attendance, timesheet, logbook, or expense records | UNKNOWN; record content was not inspected | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TAUTH-002` |
| Approve, reject, create, edit, submit, or otherwise process a record | UNKNOWN; no record-level action was activated | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TAUTH-002` |

Navigation visibility does not establish record access, data scope, or
authorization for any action. Top-level Authorizations → Expenses is a
separate destination from Me → Expenses.

## Top-level News

| Capability | Employee | Manager | HR | Administrator | Evidence |
|---|---|---|---|---|---|
| Navigate to Top-level News in the inspected session | VERIFIED for the available Employee account | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TNEWS-001`, `FYHBA-TNEWS-002` |
| View News content or data scope | UNKNOWN; content was not inspected | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TNEWS-002` |
| Publish, edit, moderate, or otherwise interact with content | UNKNOWN; no content-level action was activated | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TNEWS-002` |

Navigation visibility does not establish News content access, data scope, or
authorization for any action.

## Top-level Reports

| Capability | Employee | Manager | HR | Administrator | Evidence |
|---|---|---|---|---|---|
| Navigate to Top-level Reports in the inspected session | VERIFIED for the available Employee account | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TREP-001`, `FYHBA-TREP-002` |
| View catalog entries, report results, or data scope | UNKNOWN; labels and results were not inspected | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TREP-002` |
| Execute, export, or otherwise process reports | UNKNOWN; no report was opened or executed | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TREP-002` |

Navigation visibility does not establish report or result access, data scope,
or authorization for any action.

## Top-level Notifications

| Capability | Employee | Manager | HR | Administrator | Evidence |
|---|---|---|---|---|---|
| Navigate to Top-level Notifications in the inspected session | VERIFIED for the available Employee account | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TNOTIF-001`, `FYHBA-TNOTIF-002` |
| View notification messages or linked records | UNKNOWN; content was not inspected | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TNOTIF-002` |
| Mark read/unread, dismiss, delete, or otherwise process notifications | UNKNOWN; no content-level action was activated | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TNOTIF-002` |

Navigation visibility does not establish notification access, data scope, or
authorization for any action.

## Top-level Org Chart

| Capability | Employee | Manager | HR | Administrator | Evidence |
|---|---|---|---|---|---|
| Navigate to Top-level Org Chart in the inspected session | VERIFIED for the available Employee account | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TORG-001`, `FYHBA-TORG-002` |
| View employee information or organization hierarchy | UNKNOWN; chart content was not inspected | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TORG-002` |
| Search, filter, download, preview, or otherwise act on chart data | UNKNOWN; no chart control was activated | UNKNOWN | UNKNOWN | UNKNOWN | `FYHBA-TORG-002` |

Navigation visibility does not establish employee-data access, chart scope,
or authorization for any action.
