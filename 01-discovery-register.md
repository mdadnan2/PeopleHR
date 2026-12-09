# Discovery Register

| Module | Discovery status | Evidence / notes |
|---|---|---|
| Dashboard | Documented | `OBSERVED`; see [module notes](./modules/dashboard.md) and [redacted snapshot transcription](./evidence/dashboard.snapshot.redacted.md). |
| Top-level News | Documented | Employee-session inspection; see [module notes](./modules/top-level-news.md) and evidence IDs `FYHBA-TNEWS-001`–`FYHBA-TNEWS-002`. A broad empty/placeholder marker was observed but its purpose and the page's content state remain unknown. |
| Me — Planner | Documented | Employee-session inspection; see [module notes](./modules/employee-planner.md) and evidence IDs `FYHBA-MPL-001`–`FYHBA-MPL-002`. Calendar cell contents were not transcribed. |
| Me — Expenses | Documented | Employee-session inspection; see [module notes](./modules/employee-expenses.md) and evidence IDs `FYHBA-MEX-001`–`FYHBA-MEX-002`. Financial and personal content was not transcribed. |
| Me — Documents | Documented | Employee-session inspection; see [module notes](./modules/employee-documents.md) and evidence IDs `FYHBA-MDO-001`–`FYHBA-MDO-002`. Document labels and contents were not inspected. |
| Me — Personal | Documented | Employee-session inspection; see [module notes](./modules/employee-personal.md) and evidence IDs `FYHBA-PER-001`–`FYHBA-PER-003`. |
| Me — Salary Details | Documented | Employee-session inspection; see [module notes](./modules/employee-salary-details.md) and evidence IDs `FYHBA-SAL-001`–`FYHBA-SAL-002`. Detailed financial content intentionally not transcribed. |
| Me — Contacts | Documented | Employee-session inspection; see [module notes](./modules/employee-contacts.md) and evidence IDs `FYHBA-CON-001`–`FYHBA-CON-002`. |
| Me — Skills | Documented | Employee-session inspection; see [module notes](./modules/employee-skills.md) and evidence IDs `FYHBA-SKL-001`–`FYHBA-SKL-002`. |
| Me — Thanks | Documented | Employee-session inspection; see [module notes](./modules/employee-thanks.md) and evidence IDs `FYHBA-MTH-001`–`FYHBA-MTH-002`. Appreciation content was not inspected. The separate top-level Thanks module was not opened. |
| Me — TDS Declaration | Documented | Employee-session inspection; see [module notes](./modules/employee-tds-declaration.md) and evidence IDs `FYHBA-TDS-001`–`FYHBA-TDS-002`. Tax and declaration content was not inspected; unrelated top-level tax/payroll destinations were not opened. |
| Me — Salary Loan | Documented | Employee-session inspection; see [module notes](./modules/employee-salary-loan.md) and evidence IDs `FYHBA-SLOAN-001`–`FYHBA-SLOAN-002`. Loan and financial content was not inspected; unrelated top-level destinations were not opened. |
| Top-level Documents | Documented | Employee-session inspection; see [module notes](./modules/top-level-documents.md) and evidence IDs `FYHBA-TDOC-001`–`FYHBA-TDOC-002`. This primary-navigation destination is separate from Me → Documents. No document rows or cards were inspected and no empty state was established. |
| Top-level Thanks | Documented | Employee-session inspection; see [module notes](./modules/top-level-thanks.md) and evidence IDs `FYHBA-TTHANK-001`–`FYHBA-TTHANK-002`. This primary-navigation destination is separate from Me → Thanks; appreciation content was not inspected. |
| Top-level Planner | Documented | Employee-session inspection; see [module notes](./modules/top-level-planner.md) and evidence IDs `FYHBA-TPLAN-001`–`FYHBA-TPLAN-002`. This primary-navigation destination is separate from Me → Planner. Calendar cell and event/task content was not inspected. |
| Top-level Tasks | Documented | Employee-session inspection; see [module notes](./modules/top-level-tasks.md) and evidence IDs `FYHBA-TTASK-001`–`FYHBA-TTASK-002`. The prior register noted task categories and an empty list; these were not re-inspected or used as evidence here. This primary-navigation destination is distinct from task-related references in Planner, Me, and Authorizations. |
| Top-level Authorizations | Documented | Employee-session inspection; see [module notes](./modules/top-level-authorizations.md) and evidence IDs `FYHBA-TAUTH-001`–`FYHBA-TAUTH-002`. Includes five verified subnavigation children: Leave & Other Event, Timesheet, Timesheet - Week View, Logbook, and Expenses. Top-level Authorizations → Expenses is distinct from Me → Expenses. |
| Top-level Reports | Documented | Employee-session inspection; see [module notes](./modules/top-level-reports.md) and evidence IDs `FYHBA-TREP-001`–`FYHBA-TREP-002`. Catalog structure only; report labels, results, and actions were not inspected. |
| Top-level Notifications | Documented | Employee-session inspection; see [module notes](./modules/top-level-notifications.md) and evidence IDs `FYHBA-TNOTIF-001`–`FYHBA-TNOTIF-002`. Message and record content were not inspected. |
| Top-level Org Chart | Documented | Employee-session inspection; see [module notes](./modules/top-level-org-chart.md) and evidence IDs `FYHBA-TORG-001`–`FYHBA-TORG-002`. Chart nodes and employee information were not inspected. |

## Dashboard findings

| Finding ID | Classification | Summary | Evidence |
|---|---|---|---|
| DASH-OBS-001 | OBSERVED | Dashboard is a top-level navigation destination at `/Pages/LeftSegment/PeopleNewDashboard.aspx`. | Dashboard page snapshot, referenced in `modules/dashboard.md`. |
| DASH-OBS-002 | OBSERVED | A signed-in employee summary and labeled profile attributes are displayed; personal values are intentionally omitted from documentation. | Same snapshot. |
| DASH-OBS-003 | OBSERVED | The page displays attendance totals, time-in/time-out affordances, and today's time entries. | Same snapshot. |
| DASH-OBS-004 | OBSERVED | The page includes working-hours and on-time-arrival summary panels. | Same snapshot. |
| DASH-OBS-005 | OBSERVED | The page includes team leave, pending leave approval, holiday, leave-balance, and other-event areas. | Same snapshot. |
| DASH-OBS-006 | UNKNOWN | Meaning/effect of unlabeled controls and the behavior of attendance and event-request affordances were not tested. | Read-only boundary. |

## Me → Personal findings

| Finding ID | Classification | Summary | Evidence |
|---|---|---|---|
| PER-OBS-001 | VERIFIED | An authenticated Employee session can navigate Me → Personal; the Personal secondary-navigation item becomes active while the page remains at `MyDetails.aspx`. | `FYHBA-PER-001`, `FYHBA-PER-002` |
| PER-OBS-002 | FYHBA-OBSERVED | The Personal panel contains 29 labeled field blocks spanning personal, employment/organization, and identity attributes. Values are intentionally omitted. | `FYHBA-PER-002` |
| PER-OBS-003 | FYHBA-OBSERVED | The rendered controls expose mixed read-only, disabled, visually non-editable, and non-read-only states; actual save/edit behavior was not tested. | `FYHBA-PER-002` |
| PER-OBS-004 | FYHBA-OBSERVED | Asterisk markers are visible on First Name, Last Name, Job Role, Company, Location, Department, and Employment Type. Their validation/policy meaning is not verified. | `FYHBA-PER-002` |
| PER-OBS-005 | FYHBA-OBSERVED | An Employee Photo file input and unlabeled icon links are present. Their effects are unknown and they were not activated. | `FYHBA-PER-002` |
| PER-OBS-006 | UNKNOWN | Whether fields that appear editable can be saved, which role may update them, and what validation applies are not established. | `FYHBA-PER-002`; see `PER-UNK-*` in [open questions](./08-open-questions.md). |

## Me → Contacts findings

| Finding ID | Classification | Summary | Evidence |
|---|---|---|---|
| CON-OBS-001 | VERIFIED | An authenticated Employee session can navigate Me → Contacts; Contacts becomes the active secondary-navigation item while the URL remains `MyDetails.aspx`. | `FYHBA-CON-001`, `FYHBA-CON-002` |
| CON-OBS-002 | OBSERVED | The Contacts panel visibly groups current/permanent address and phone/email fields, followed by a Family / Emergency Contacts section. Values are omitted. | `FYHBA-CON-002` |
| CON-OBS-003 | OBSERVED | Thirteen visible form controls were inspected: nine text inputs and four textareas. Two address textareas are read-only in the DOM; all other visible controls are enabled and not read-only in the DOM. | `FYHBA-CON-002` |
| CON-OBS-004 | OBSERVED | The page exposes two address-edit-style icon links, thirteen unlabeled `icntime` icon links, and an Add New link. No action was activated. | `FYHBA-CON-002` |
| CON-OBS-005 | OBSERVED | No visible control had a programmatically associated label or an `aria-label`/`aria-labelledby` name in the inspected DOM. Keyboard and assistive-technology behavior were not tested. | `FYHBA-CON-002` |
| CON-OBS-006 | UNKNOWN | The text of six additional field labels and the exact behavior of visible edit/add affordances were not established safely. | `FYHBA-CON-002`; see `CON-UNK-*` in [open questions](./08-open-questions.md). |

## Me → Skills findings

| Finding ID | Classification | Summary | Evidence |
|---|---|---|---|
| SKL-OBS-001 | VERIFIED | An authenticated Employee session can navigate Me → Skills; Skills becomes active while the URL remains `MyDetails.aspx`. | `FYHBA-SKL-001`, `FYHBA-SKL-002` |
| SKL-OBS-002 | OBSERVED | Personal Skills is the active subsection; a separate Team Skills tab is visible but was not opened. | `FYHBA-SKL-002` |
| SKL-OBS-003 | OBSERVED | The page contains one form and three visible text inputs; no native table or select was observed. Skill-specific labels and values were not safely transcribed. | `FYHBA-SKL-002` |
| SKL-OBS-004 | OBSERVED | A Select link and two unlabeled icon links are visible. No control was activated. | `FYHBA-SKL-002` |
| SKL-OBS-005 | OBSERVED | The three visible text inputs have no associated labels or `aria-label`/`aria-labelledby` names in the inspected DOM. | `FYHBA-SKL-002` |
| SKL-OBS-006 | UNKNOWN | Skill categories, proficiency/rating labels, record layout, and control purposes were not established without inspecting individual skill values or activating controls. | `FYHBA-SKL-002`; see `SKL-UNK-*` in [open questions](./08-open-questions.md). |

## Me → Salary Details findings

| Finding ID | Classification | Summary | Evidence |
|---|---|---|---|
| SAL-OBS-001 | VERIFIED | An authenticated Employee session can navigate Me → Salary Details; the navigation item becomes current while the URL remains `MyDetails.aspx`. | `FYHBA-SAL-001`, `FYHBA-SAL-002` |
| SAL-OBS-002 | OBSERVED | The page title is People. A value-filtered structural inspection found three visible headings, one form, four visible text inputs, and no native table rows; heading text and input values were not read or recorded. | `FYHBA-SAL-002` |
| SAL-OBS-003 | OBSERVED | Four visible text inputs were enabled, not read-only, and not natively required; none had an associated label, `aria-label`, `aria-labelledby`, or title. | `FYHBA-SAL-002` |
| SAL-OBS-004 | OBSERVED | Twenty-seven visible links and no visible native buttons, selects, or textareas were counted. Only the Salary Details navigation label was transcribed; other link labels were withheld and no action was activated. | `FYHBA-SAL-002` |
| SAL-OBS-005 | UNKNOWN | Salary-specific sections, field labels, payroll documents, payment/tax details, and any calculations were not established safely. | `FYHBA-SAL-002`; see `SAL-UNK-*` in [open questions](./08-open-questions.md). |

## Me → Planner findings

| Finding ID | Classification | Summary | Evidence |
|---|---|---|---|
| MPL-OBS-001 | VERIFIED | An authenticated Employee session can navigate Me → Planner; the Me secondary-navigation Planner link becomes current while the URL remains `MyDetails.aspx`. | `FYHBA-MPL-001`, `FYHBA-MPL-002` |
| MPL-OBS-002 | OBSERVED | The page title is People. The value-free structural check found three visible headings, seventeen visible section elements, and two visible tables without header cells; table contents were not read. | `FYHBA-MPL-002` |
| MPL-OBS-003 | OBSERVED | The two tables contain nine rows each; the first has one cell per row and the second has thirty-one cells per row. No ARIA grid roles or safe weekday headers were identified. | `FYHBA-MPL-002` |
| MPL-OBS-004 | OBSERVED | Thirty-four visible links and no visible native buttons, forms, inputs, selects, or textareas were detected. Only the two distinct Planner navigation labels were retained; other link text was not transcribed. | `FYHBA-MPL-002` |
| MPL-OBS-005 | UNKNOWN | Calendar view type, period navigation, weekday/date organization, categories, legends, event/task meanings, and empty/error states were not safely established. | `FYHBA-MPL-002`; see `MPL-UNK-*` in [open questions](./08-open-questions.md). |

## Me → Expenses findings

| Finding ID | Classification | Summary | Evidence |
|---|---|---|---|
| MEX-OBS-001 | VERIFIED | An authenticated Employee session can navigate to the Expenses item within Me; it becomes active and the URL remains `MyDetails.aspx`. | `FYHBA-MEX-001`, `FYHBA-MEX-002` |
| MEX-OBS-002 | OBSERVED | The view has one visible section and three heading elements; no visible native form or table was found. One enabled native button and 36 visible links occur on the page; content labels and transaction text were not read. | `FYHBA-MEX-002` |

## Me → Documents findings

| Finding ID | Classification | Summary | Evidence |
|---|---|---|---|
| MDO-OBS-001 | VERIFIED | An authenticated Employee session can navigate to the Documents item within Me; it becomes active and the URL remains `MyDetails.aspx`. | `FYHBA-MDO-001`, `FYHBA-MDO-002` |
| MDO-OBS-002 | OBSERVED | The view has three visible heading elements and one section; no visible native form, table, button, input, select, or textarea was found. There are 24 visible links across the page; labels and document metadata were not inspected. | `FYHBA-MDO-002` |

## Me → Thanks findings

| Finding ID | Classification | Summary | Evidence |
|---|---|---|---|
| MTH-OBS-001 | VERIFIED | An authenticated Employee session can navigate to Thanks within the Me secondary navigation; it becomes active and the URL remains `MyDetails.aspx`. The separate top-level Thanks link was not opened. | `FYHBA-MTH-001`, `FYHBA-MTH-002` |
| MTH-OBS-002 | OBSERVED | The view has one visible section and three heading elements; no visible native form, table, button, or input control was found. There are 23 visible links across the page. Content text and non-navigation link labels were not inspected. | `FYHBA-MTH-002` |

## Me → TDS Declaration findings

| Finding ID | Classification | Summary | Evidence |
|---|---|---|---|
| TDS-OBS-001 | VERIFIED | An authenticated Employee session can navigate to TDS Declaration within the Me secondary navigation; it becomes active and the URL remains `MyDetails.aspx`. | `FYHBA-TDS-001`, `FYHBA-TDS-002` |
| TDS-OBS-002 | OBSERVED | The view has one visible section and three heading elements; no visible native form, table, button, input, or textarea was found. One native select and 23 visible links were detected. No control values or labels beyond navigation were inspected. | `FYHBA-TDS-002` |

## Me → Salary Loan findings

| Finding ID | Classification | Summary | Evidence |
|---|---|---|---|
| SLOAN-OBS-001 | VERIFIED | An authenticated Employee session can navigate to Salary Loan within the Me secondary navigation; it becomes active and the URL remains `MyDetails.aspx`. | `FYHBA-SLOAN-001`, `FYHBA-SLOAN-002` |
| SLOAN-OBS-002 | OBSERVED | The view has one visible section and three heading elements; no visible native form, table, button, input, select, or textarea was found. There are 27 visible links. Heading text and non-navigation link labels were not inspected. | `FYHBA-SLOAN-002` |

## Top-level Documents findings

| Finding ID | Classification | Summary | Evidence |
|---|---|---|---|
| TDOC-OBS-001 | VERIFIED | An authenticated Employee session can navigate to top-level Documents; the primary-navigation item becomes active. This destination is separate from Me → Documents. | `FYHBA-TDOC-001`, `FYHBA-TDOC-002` |
| TDOC-OBS-002 | OBSERVED | The view has one visible heading element and no visible section elements; one form, one native button, and 17 links were detected. No visible native table, input, select, or textarea was found. Heading text and all document content/metadata were not inspected. | `FYHBA-TDOC-002` |

## Top-level Thanks findings

| Finding ID | Classification | Summary | Evidence |
|---|---|---|---|
| TTHANK-OBS-001 | VERIFIED | An authenticated Employee session can navigate to top-level Thanks; the primary-navigation item becomes active. This destination is separate from Me → Thanks. | `FYHBA-TTHANK-001`, `FYHBA-TTHANK-002` |
| TTHANK-OBS-002 | OBSERVED | The view has one visible heading and one section; one form, one native table, 19 links, two native list elements, and seven image elements were detected. No visible native button, input, select, or textarea was found. No post, comment, or image content was inspected. | `FYHBA-TTHANK-002` |

## Top-level Planner findings

| Finding ID | Classification | Summary | Evidence |
|---|---|---|---|
| TPLAN-OBS-001 | VERIFIED | An authenticated Employee session can navigate to top-level Planner; the primary-navigation item becomes active. This destination is separate from Me → Planner. | `FYHBA-TPLAN-001`, `FYHBA-TPLAN-002` |
| TPLAN-OBS-002 | OBSERVED | The view has one visible heading, 13 sections, one form, 21 links, 12 native tables, five native lists, one checkbox input, and two image elements. Twenty-five visible elements have a class or ID containing `calendar`; no calendar content was inspected. | `FYHBA-TPLAN-002` |

## Top-level Tasks findings

| Finding ID | Classification | Summary | Evidence |
|---|---|---|---|
| TTASK-OBS-001 | VERIFIED | An authenticated Employee session can navigate to the top-level Tasks destination; the primary-navigation item becomes active. This inspection is separate from task-related references in Planner, Me, and Authorizations. | `FYHBA-TTASK-001`, `FYHBA-TTASK-002` |
| TTASK-OBS-002 | OBSERVED | The view has one visible heading, one button/button-role element, 54 links, three list elements, seven list items, and two images. Eighteen visible elements have class or ID values matching task/todo terms. No task content was inspected. | `FYHBA-TTASK-002` |
| TTASK-OBS-003 | VERIFIED | My Tasks was selected in the Tasks subnavigation and became active; the page title and route remained People and `Task.aspx`. | `FYHBA-TTASK-003` |
| TTASK-OBS-004 | OBSERVED | My Tasks has 1 heading, 0 sections/forms, 1 button, 54 links, 0 tables, 3 lists/7 list items, 0 inputs/selects/textareas, and 2 images. Five task/todo class or ID markers were counted in the main area; record presence remains UNKNOWN. | `FYHBA-TTASK-003` |
| TTASK-OBS-005 | VERIFIED | Overdue was selected in the Tasks subnavigation and became active; the page title and route remained People and `Task.aspx`. | `FYHBA-TTASK-003` |
| TTASK-OBS-006 | OBSERVED | Overdue has 1 heading, 0 sections/forms, 1 button, 53 links, 0 tables, 3 lists/6 list items, 0 inputs/selects/textareas, and 2 images. Two task/todo class or ID markers were counted in the main area; record presence remains UNKNOWN. | `FYHBA-TTASK-003` |
| TTASK-OBS-007 | VERIFIED | New was selected in the Tasks subnavigation and became active; the page title and route remained People and `Task.aspx`. | `FYHBA-TTASK-003` |
| TTASK-OBS-008 | OBSERVED | New has 1 heading, 0 sections/forms, 1 button, 53 links, 0 tables, 3 lists/6 list items, 0 inputs/selects/textareas, and 2 images. Two task/todo class or ID markers were counted in the main area; record presence remains UNKNOWN. | `FYHBA-TTASK-003` |
| TTASK-OBS-009 | VERIFIED | Due Today was selected in the Tasks subnavigation and became active; the page title and route remained People and `Task.aspx`. | `FYHBA-TTASK-003` |
| TTASK-OBS-010 | OBSERVED | Due Today has 1 heading, 0 sections/forms, 0 buttons, 53 links, 0 tables, 3 lists/5 list items, 0 inputs/selects/textareas, and 2 images. Two task/todo class or ID markers were counted in the main area; record presence remains UNKNOWN. | `FYHBA-TTASK-003` |
| TTASK-OBS-011 | VERIFIED | Upcoming was selected in the Tasks subnavigation and became active; the page title and route remained People and `Task.aspx`. | `FYHBA-TTASK-003` |
| TTASK-OBS-012 | OBSERVED | Upcoming has 1 heading, 0 sections/forms, 1 button, 53 links, 0 tables, 3 lists/6 list items, 0 inputs/selects/textareas, and 2 images. Two task/todo class or ID markers were counted in the main area; record presence remains UNKNOWN. | `FYHBA-TTASK-003` |
| TTASK-OBS-013 | VERIFIED | Completed was selected in the Tasks subnavigation and became active; the page title and route remained People and `Task.aspx`. | `FYHBA-TTASK-003` |
| TTASK-OBS-014 | OBSERVED | Completed has 1 heading, 0 sections/forms, 1 button, 53 links, 0 tables, 3 lists/6 list items, 0 inputs/selects/textareas, and 2 images. Two task/todo class or ID markers were counted in the main area; record presence remains UNKNOWN. | `FYHBA-TTASK-003` |
| TTASK-OBS-015 | VERIFIED | All Tasks was selected in the Tasks subnavigation and became active; the page title and route remained People and `Task.aspx`. | `FYHBA-TTASK-003` |
| TTASK-OBS-016 | OBSERVED | All Tasks has 1 heading, 0 sections/forms, 1 button, 53 links, 0 tables, 3 lists/6 list items, 0 inputs/selects/textareas, and 2 images. Two task/todo class or ID markers were counted in the main area; record presence remains UNKNOWN. | `FYHBA-TTASK-003` |
| TTASK-OBS-017 | OBSERVED | The left subnavigation panel was scrolled to its bottom; no labels beyond the seven recorded submodules were found in this Employee session. Other roles or states were not checked. | `FYHBA-TTASK-003` |
| TTASK-OBS-018 | OBSERVED | The supplied parent view shows plus, search, date-range, and Category controls. Structural inspection found link-shaped plus/search/Category controls and an enabled date-range button. No control was activated; safe names and effects remain unknown except for the generic Category label. | `FYHBA-TTASK-003` |

## Top-level Authorizations findings

| Finding ID | Classification | Summary | Evidence |
|---|---|---|---|
| TAUTH-OBS-001 | VERIFIED | An authenticated Employee session can navigate to top-level Authorizations; the primary item became active. The title is People and the actual URL is `Authorization.aspx`. | `FYHBA-TAUTH-001`, `FYHBA-TAUTH-002` |
| TAUTH-OBS-002 | OBSERVED | Leave & Other Event rendered with one heading, one button/button-role element, 26 links, three lists/eight list items, and two images. No table, form, or input was detected; four generic content-area class/ID markers were counted. Record presence is UNKNOWN. | `FYHBA-TAUTH-002` |
| TAUTH-OBS-003 | OBSERVED | Timesheet rendered with one heading, one button/button-role element, 26 links, three lists/eight list items, and two images. No table, form, or input was detected; four generic content-area class/ID markers were counted. Record presence is UNKNOWN. | `FYHBA-TAUTH-002` |
| TAUTH-OBS-004 | OBSERVED | Timesheet - Week View rendered with one heading, 18 links, two lists/three list items, and two images. No button, table, form, or input was detected; two generic content-area class/ID markers were counted. Record presence is UNKNOWN. | `FYHBA-TAUTH-002` |
| TAUTH-OBS-005 | OBSERVED | Logbook rendered with one heading, 23 links, three lists/five list items, and two images. No button, table, form, or input was detected; three generic content-area class/ID markers were counted. Record presence is UNKNOWN. | `FYHBA-TAUTH-002` |
| TAUTH-OBS-006 | OBSERVED | Expenses rendered with one heading, 23 links, three lists/five list items, one checkbox input, and two images. No button, table, or form was detected; four generic content-area class/ID markers were counted. Record presence is UNKNOWN. | `FYHBA-TAUTH-002` |
| TAUTH-OBS-007 | VERIFIED | Each of the five visible subnavigation labels became active when selected. The left panel was scrolled to its bottom; no additional label appeared in this Employee session. | `FYHBA-TAUTH-002` |
| TAUTH-OBS-008 | OBSERVED | Live structural checks found Leave Type and Quick Filters as link-shaped controls in Leave & Other Event; Quick Filters also appeared in Timesheet, Logbook, and Expenses. An enabled unnamed button was present in Leave & Other Event and Timesheet; an enabled unnamed checkbox was present in Expenses. No control was activated. | `FYHBA-TAUTH-002` |
| TAUTH-OBS-009 | OBSERVED | No visible loading/spinner marker, busy element, alert, status region, or progressbar was detected in the five inspected views. | `FYHBA-TAUTH-002` |
| TAUTH-OBS-010 | OBSERVED | `FYHBA-TAUTH-001` is a reviewed navigation-only composite of the active Authorizations primary item and the subnavigation panel; no record content is visible. | `FYHBA-TAUTH-001` |

## Top-level News findings

| Finding ID | Classification | Summary | Evidence |
|---|---|---|---|
| TNEWS-OBS-001 | VERIFIED | An authenticated Employee session can navigate to Top-level News; the primary-navigation item becomes active. The page title is People and the route is `NewsFeed.aspx`. | `FYHBA-TNEWS-001`, `FYHBA-TNEWS-002` |
| TNEWS-OBS-002 | OBSERVED | The view has one heading, 12 links, one list with two items, and two images. No section, form, button, table, input, select, or textarea was detected. A broad empty/placeholder marker was present, but its meaning and content state remain unknown. | `FYHBA-TNEWS-002` |

## Top-level Reports findings

| Finding ID | Classification | Summary | Evidence |
|---|---|---|---|
| TREP-OBS-001 | VERIFIED | An authenticated Employee session can navigate to Top-level Reports; the primary-navigation item becomes active. The page title is People and the route is `Report.aspx`. | `FYHBA-TREP-001`, `FYHBA-TREP-002` |
| TREP-OBS-002 | OBSERVED | The view has one heading, one section, 30 links, one list with two items, 17 images, and nine visible semantic article elements. Report labels, article content, and link destinations were not inspected. | `FYHBA-TREP-002` |

## Top-level Notifications findings

| Finding ID | Classification | Summary | Evidence |
|---|---|---|---|
| TNOTIF-OBS-001 | VERIFIED | An authenticated Employee session can navigate to Top-level Notifications; the primary-navigation item becomes active. The page title is People and the route is `Notification.aspx`. | `FYHBA-TNOTIF-001`, `FYHBA-TNOTIF-002` |
| TNOTIF-OBS-002 | OBSERVED | The view has one heading, one button, 13 links, one table with two visible row elements, one list with five items, and two images. Message and row/list contents were not inspected; these structural counts do not establish a notification count. | `FYHBA-TNOTIF-002` |

## Top-level Org Chart findings

| Finding ID | Classification | Summary | Evidence |
|---|---|---|---|
| TORG-OBS-001 | VERIFIED | An authenticated Employee session can navigate to Top-level Org Chart; the primary-navigation item becomes active. The page title is People and the route is `OrganisationChart.aspx`. | `FYHBA-TORG-001`, `FYHBA-TORG-002` |
| TORG-OBS-002 | OBSERVED | A generic Organisation Chart heading, a chart-like region, and a related scrollable container were detected without inspecting chart contents. The safe control panel has one text input, three selects, one checkbox, five input-type buttons, and two native buttons. | `FYHBA-TORG-002` |
