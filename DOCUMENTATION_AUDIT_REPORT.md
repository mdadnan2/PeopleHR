# People HRMS Documentation Audit Report

**Audit date:** 2026-12-08  
**Scope:** Static, read-only review of the complete `people-hr-analysis` folder and the two local snapshot files explicitly referenced by the Dashboard evidence register. No live application, production API, or database was accessed.

## 1. Executive Summary

The folder is a carefully labeled **early discovery baseline**, not a complete implementation specification. Its scope and safety statements generally distinguish `OBSERVED`, `INFERRED`, `UNKNOWN`, and `PROPOSED` information; proposed technology is not attributed to the original People HR system. All 15 files in the documentation folder are Markdown. The local Markdown links checked resolve, and all six functional-requirement IDs are unique.

Coverage is narrow: the discovery register contains 24 module/submodule entries, but only Dashboard has a dedicated module document. Six requirements, two business-rule rows, a four-row permission matrix, six conceptual database entities, four proposed endpoints, and one Dashboard navigation flowchart are present. Those artifacts are useful starting points, but the rules, permissions, data design, endpoint contracts, and workflows are not sufficiently complete to guide production implementation.

The two external raw snapshot files cited by the Dashboard evidence register exist. However, the dashboard panel and action labels used to substantiate the detailed transcription were not found in either snapshot during a privacy-safe text check. The detailed panel claims therefore remain **UNVERIFIABLE from the currently referenced captures**. This audit did not print or reproduce captured personal values.

**Overall readiness: 35/100 — not ready for implementation of the HRMS modules.** A carefully bounded Dashboard visual prototype may be possible, but production behavior, authorization, calculations, persistence, and workflows require additional evidence and decisions.

Issue summary: **0 Critical, 8 High, 5 Medium, 1 Low**.

## 2. Folder and File Inventory

### Actual structure

```text
people-hr-analysis/
├── README.md
├── 00-project-overview.md
├── 01-discovery-register.md
├── 02-functional-requirements.md
├── 03-business-rules.md
├── 04-rbac-matrix.md
├── 05-system-architecture.md
├── 06-database-design.md
├── 07-api-specification.md
├── 08-open-questions.md
├── diagrams/
│   └── README.md
├── evidence/
│   └── dashboard.snapshot.redacted.md
├── modules/
│   └── dashboard.md
├── screenshots/
│   └── README.md
└── workflows/
    └── README.md
```

### Files inspected

| # | File | Contents / audit note |
|---:|---|---|
| 1 | [README.md](./README.md) | Purpose, production-safety and evidence rules, progress, document links. |
| 2 | [00-project-overview.md](./00-project-overview.md) | Objective, evidence classifications, proposed stack, status. |
| 3 | [01-discovery-register.md](./01-discovery-register.md) | 24 module/submodule entries and Dashboard observation register. |
| 4 | [02-functional-requirements.md](./02-functional-requirements.md) | Six Dashboard requirements, `DASH-FR-001` through `DASH-FR-006`. |
| 5 | [03-business-rules.md](./03-business-rules.md) | Two Dashboard rule rows and explicitly stated calculation unknowns. |
| 6 | [04-rbac-matrix.md](./04-rbac-matrix.md) | Four capability rows across Employee, Manager, HR, Administrator. |
| 7 | [05-system-architecture.md](./05-system-architecture.md) | Proposed stack and high-level Dashboard boundary. |
| 8 | [06-database-design.md](./06-database-design.md) | Six proposed conceptual entities; original schema correctly marked unknown. |
| 9 | [07-api-specification.md](./07-api-specification.md) | Four proposed Dashboard GET endpoints with placeholder contracts. |
| 10 | [08-open-questions.md](./08-open-questions.md) | Nine Dashboard questions and evidence/privacy cautions. |
| 11 | [diagrams/README.md](./diagrams/README.md) | States that project-wide diagrams are deferred. |
| 12 | [evidence/dashboard.snapshot.redacted.md](./evidence/dashboard.snapshot.redacted.md) | Redacted Dashboard transcription and interaction boundary. |
| 13 | [modules/dashboard.md](./modules/dashboard.md) | Detailed Dashboard page/module notes and one embedded Mermaid flowchart. |
| 14 | [screenshots/README.md](./screenshots/README.md) | States that no Dashboard screenshot was captured. |
| 15 | [workflows/README.md](./workflows/README.md) | States that workflow diagrams will be added as modules are documented. |

There are no image, PDF, source-code, standalone Mermaid, or other non-Markdown files inside the audited documentation folder. The `diagrams`, `evidence`, `modules`, `screenshots`, and `workflows` folders each contain one Markdown file and no nested subfolders. The structure is consistent with the README’s linked document list; the additional folder README files accurately describe the current placeholders.

The Dashboard module also references two files outside the documentation folder:

- `../.playwright-mcp/page-2026-12-07T18-57-14-215Z.yml`
- `../.playwright-mcp/page-2026-12-07T18-59-11-094Z.yml`

Both files exist. The Dashboard evidence register explicitly says there is no screenshot, consistent with `screenshots/README.md`.

**Link check:** 17 local Markdown links were checked; **0 were broken**. External URLs are informational references, not local file links.

## 3. Documentation Completeness Matrix

| Claimed/documented area | Status | Verification |
|---|---|---|
| Folder and document structure | **VERIFIED** | All 15 Markdown files listed above exist; folder READMEs describe their current contents. |
| All modules documented | **MISSING** | Only Dashboard has a module document; the register contains 23 additional entries marked pending. |
| Functional requirements | **PARTIALLY VERIFIED** | Six uniquely numbered Dashboard requirements exist; no requirements are documented for the remaining modules. |
| Business rules | **PARTIALLY VERIFIED** | Two Dashboard rules are recorded, but calculations, eligibility, accrual, and approval rules remain unknown. Evidence support is limited; see Section 13. |
| RBAC matrix | **PARTIALLY VERIFIED** | A real matrix exists, but most role/capability outcomes are explicitly unknown and there is no verified role mapping. |
| Database design | **PARTIALLY VERIFIED** | Six proposed entities and several example fields/relationships are listed; this is conceptual, not a complete relational design. |
| API specification | **PARTIALLY VERIFIED** | Four proposed endpoint names and purposes exist; request/response schemas and error/validation contracts are placeholders or absent. |
| Workflows | **PARTIALLY VERIFIED** | One read-only Dashboard navigation flow is represented. Operational workflows are not documented. |
| Architecture | **PARTIALLY VERIFIED** | Proposed stack and broad module concepts are described, but no architecture diagram or implementation-level module/security design exists. |
| ER diagram | **MISSING** | No ER diagram file or embedded ER diagram exists. |
| Sequence/API interaction diagrams | **MISSING** | No sequence or API interaction diagram exists. |
| Authentication/authorization and RBAC diagrams | **MISSING** | No such diagram exists. |
| Employee lifecycle, leave approval, attendance, expense, timesheet, document workflows | **MISSING** | No workflow diagrams or complete corresponding specifications exist. |
| Evidence register | **PARTIALLY VERIFIED** | A transcription exists and cited snapshot files exist, but the cited captures do not corroborate the detailed dashboard labels checked. |
| Open questions | **VERIFIED** | Nine Dashboard questions are recorded. They do not cover the still-undocumented domains. |
| Screenshots | **MISSING** | No screenshot file exists; the folder README accurately says none was captured. |
| Consistent evidence classifications | **PARTIALLY VERIFIED** | The four classification concepts are used responsibly overall. One `DASH-OBS-*` ID is classified `UNKNOWN`; see AUD-14. |

## 4. Module Documentation Audit

**Documented module count: 1 of 24 register entries.** This is a count of the register’s module/submodule rows, not a claim that the system has exactly 24 independent business domains. Some rows are nested navigation sections.

| Register entry | Module document? |
|---|---|
| Dashboard | Yes — `modules/dashboard.md`. |
| News | No. |
| Me — Planner | No. |
| Me — Expenses | No. |
| Me — Documents | No. |
| Me — Personal | No. |
| Me — Salary Details | No. |
| Me — Contacts | No. |
| Me — Skills | No. |
| Me — Thanks | No. |
| Me — TDS Declaration | No. |
| Me — Salary Loan | No. |
| Documents | No. |
| Thanks | No. |
| Planner | No. |
| Tasks | No. |
| Authorizations — Leave / Other Event Requests | No. |
| Authorizations — Timesheet | No. |
| Authorizations — Timesheet - Week View | No. |
| Authorizations — Logbook | No. |
| Authorizations — Expenses | No. |
| Reports | No. |
| Notifications | No. |
| Org Chart | No. |

The README and discovery register correctly state that other modules are pending. Thus the repository does not falsely claim full module coverage, but broad coverage remains a significant documentation gap.

Dashboard has a detailed page structure, visible labels/components, field and panel tables, a safe navigation flow, and evidence references. Its completeness is limited by the single-page scope and the evidence issue described in Section 13. Requirements, behavior, persistence, role access, and action workflows cannot be inferred merely from visible labels.

## 5. Functional Requirements Audit

- **Count:** 6 requirements, all in the Dashboard namespace.
- **Uniqueness:** `DASH-FR-001` through `DASH-FR-006` are unique in the inspected corpus; no duplicates were found.
- **Traceability:** Each requirement cites one or more Dashboard observation/unknown IDs. The trace links are structurally consistent, but panel-specific evidence is not independently validated by the currently cited raw captures.
- **Classification:** The table distinguishes observed portal content from proposed replacement behavior. P1/P2 are explicitly proposed priorities, not original People HR priority settings.
- **Testability:** Most requirements say that a panel/summary “shall display” but do not define data contracts, calculation rules, empty/error/loading behavior, acceptable access scope, or measurable acceptance criteria. FR-006 correctly prevents implementing unverified production actions before their workflow and authorization are specified.
- **Coverage:** No requirements exist for the other 23 discovery-register entries or shared capabilities such as sign-in, approval delegation, audit history, documents, reports, and notifications.

**Assessment: PARTIALLY VERIFIED.** The Dashboard set is a useful starter list; it is not a completed functional-requirements baseline.

## 6. Business Rules Audit

`03-business-rules.md` records two visible distinctions: work versus break time, and leave/event category with booked/remaining concepts. It also labels calculations, accrual, and booking rules `UNKNOWN`, and does not invent assumptions as established business rules. This is good evidence discipline.

However, the rules are UI observations rather than enforceable business rules. There are no rules for time capture, breaks, corrections, attendance periods, leave eligibility/accrual, balance adjustment, approval routing, holidays, event categories, or edge cases. The module document echoes the same distinctions, not independent evidence. The current raw-capture references do not validate these detailed labels (Section 13).

**Assessment: PARTIALLY VERIFIED.** Treat the two rules as provisional transcription claims, not confirmed policy, until evidence is strengthened.

## 7. RBAC Audit

`04-rbac-matrix.md` contains a real matrix with four capabilities and Employee/Manager/HR/Administrator columns. It appropriately avoids treating one authenticated session as proof of role-specific access. Nearly all role mappings are unknown, including access to team summaries and whether visible controls are actionable. Proposed API permissions in the API document are not evidence of original permissions and are not yet mapped to a centralized replacement policy.

Missing for implementation: role and permission definitions; subject/resource/action scope; ownership and manager relationships; team-data aggregation/privacy limits; default-deny behavior; service-level enforcement; privileged/admin separation; approval authority; and negative/unauthorized test cases.

**Assessment: PARTIALLY VERIFIED.** The matrix format exists; effective permissions are unverified and not ready to implement.

## 8. Database Design Audit

The design names six conceptual proposed entities: `Employee`, `AttendanceEntry`, `WorkSummary`, `LeaveBalance`, `LeaveRequest`, and `Holiday`. Some example keys, fields, and foreign-key concepts are provided. The documents clearly state that these are replacement proposals, not the original People HR schema, and that no production database was queried.

There is no ER diagram or complete entity specification. Missing/undecided items include data types, nullability, unique/check constraints, indexes, retention, tenant/company/calendar scoping, history/versioning, relationships and cardinalities, cascading behavior, ownership, approval actors, status enums, time zones, precision, source-of-truth rules, and derivation of summaries. Several entities have no explicit domain responsibilities or authoritative source. Prisma models are explicitly deferred.

**Assessment: PARTIALLY VERIFIED.** Conceptual entity brainstorming exists; it is not a database design ready for migration or implementation.

## 9. API Specification Audit

Four replacement-only GET endpoints appear in `07-api-specification.md`, with method, path, purpose, a short request/response description, and proposed permission. They align at a high level with the Dashboard requirements and are clearly marked `PROPOSED`, not People HR endpoints.

The contracts are not implementable as written: response/request schemas, field definitions, examples, date/time semantics, pagination, sorting, validation, status/error envelopes, authentication mechanism, versioning policy, idempotency where applicable, rate limits, privacy filtering, and stable permission names are not specified. The file itself calls the schemas placeholders. Team-summary access and sensitive profile/balance field inclusion require decisions.

**Assessment: PARTIALLY VERIFIED.** Endpoint ideas exist; no complete API contract exists.

## 10. Workflow Documentation Audit

The only workflow diagram in `modules/dashboard.md` is a three-step, read-only flow: authenticated portal → open Dashboard → read profile and summary panels. It accurately limits itself to safe observations and explicitly says that Tap In, Tap Out, and Request Other Events were not activated.

There are no operational step definitions, actors, guards, state transitions, rejection/cancellation paths, notifications, timing rules, or exception handling for attendance, leave/other-event approval, expenses, timesheets, documents, employee lifecycle, or other listed modules. `workflows/README.md` correctly states that workflows are deferred.

**Assessment: PARTIALLY VERIFIED.** One safe observation path is documented; business workflows remain missing and must not be inferred from button labels.

## 11. Architecture Audit

The proposed technology stack matches the stated replacement direction: Next.js, React, TypeScript, Tailwind CSS; NestJS REST; PostgreSQL; Prisma; Jest; Playwright; modular monolith. The docs expressly do not attribute this stack to the original application. The original implementation stack, database, hosting, identity provider, and integrations are correctly marked unknown.

The architecture description is high-level only. Domain responsibilities are named for Dashboard, but module boundaries, dependency direction, shared approval design, authentication/session lifecycle, centralized authorization enforcement, audit-event model, background jobs/events, document storage, integration boundaries, deployment/runtime topology, secrets/configuration, observability, and failure handling are not specified. No architecture diagram is present.

**Assessment: PARTIALLY VERIFIED.** Technology choices and a broad direction are documented; architecture is not implementation-ready.

## 12. Diagram Inventory and Validation

| Diagram / artifact | Exists? | Syntax/meaning assessment | Cross-document consistency |
|---|---|---|---|
| Dashboard safe navigation flowchart (embedded in `modules/dashboard.md`) | Yes; only Mermaid block found. | **Valid.** The Mermaid `flowchart TD` syntax and three nodes/two edges are coherent. | Matches the module’s explicitly observed read-only scope. It is not an attendance/leave action workflow. |
| Overall system architecture | No | Missing. | Cannot compare to proposed stack. |
| Application module map | No | Missing. | Cannot compare with discovery register. |
| Database ER diagram | No | Missing. | No visual relationships to compare with conceptual entities. |
| Authentication/authorization flow | No | Missing. | Unknown roles and auth behavior remain unresolved. |
| RBAC architecture | No | Missing. | Matrix is not a permission-enforcement design. |
| Employee lifecycle workflow | No | Missing. | No employee lifecycle specification. |
| Leave request and approval workflow | No | Missing. | No state model or approval rules. |
| Attendance workflow | No | Missing. | Tap In/Out are unverified affordances. |
| Expense workflow | No | Missing. | Expense entries are only register-level discovery items. |
| Timesheet workflow | No | Missing. | Timesheet subsections are only register-level discovery items. |
| Document management workflow | No | Missing. | No process or storage rules. |
| API interaction / sequence diagram | No | Missing. | API contracts are placeholders. |

**Totals:** 1 actual diagram; **1 valid**; 0 invalid; 12 requested target categories absent. There are no standalone diagram files or diagrams claimed as already completed; the README files describe diagrams as deferred. The valid flowchart does not establish any unsupported business behavior.

## 13. Evidence Traceability Audit

The documentation contains a redacted transcription at `evidence/dashboard.snapshot.redacted.md`, an observation date, a page URL, and an evidence register in the Dashboard module. It records that no screenshot was captured and warns against distributing raw snapshots containing personal information. These safeguards are appropriate in principle.

The two referenced raw snapshot files exist outside the documentation folder. A privacy-safe check confirmed their existence and searched their text for Dashboard panel/action labels without printing any captured values. Neither contained the key panel/action labels listed in the transcription (for example attendance totals, Tap In/Tap Out, leave panels, or Request Other Events). They contain some broad navigation terms, but that is not sufficient to corroborate the detailed panel claims. File existence alone does not establish evidence content or provenance.

Accordingly:

- Dashboard navigation-level observations may have some support in the referenced captures.
- The detailed Dashboard panel, field, and action-affordance claims are **UNVERIFIABLE from the currently referenced captures**.
- The redacted transcription is present, but its source relationship to those captures is not established by the available contents.
- The files may contain personal information not detected by a limited keyword check. Do not treat that check as a privacy clearance.
- No personal employee values were reproduced in this report. Documentation fields name sensitive categories (such as personal contact and emergency-contact labels), but the inspected documentation records their values as omitted/redacted.

No live portal inspection was performed. Additional evidence should come only from an authorized, read-only capture or safe test environment, with source provenance and appropriate redaction/access controls.

## 14. Cross-Document Consistency Issues

**Consistent / verified**

- README progress, project overview status, discovery register, and the module inventory all agree that Dashboard is the first completed module and the remainder are pending.
- The screenshot README and module evidence register agree that no screenshot was captured.
- The diagrams/workflows folder READMEs accurately describe the diagram/workflow gaps.
- Local Markdown links resolve; no missing internal files were referenced.
- The six requirement IDs are unique; no duplicate requirement IDs were found.
- The original system’s stack/schema/API/RBAC are not represented as known facts. Replacement proposals are generally labeled as proposed.
- The Dashboard document, API summary, and requirements use compatible endpoint purposes at a conceptual level, while the documents explicitly reserve schemas and permissions for later confirmation.

**Issue requiring correction**

- Evidence references exist, but the cited raw captures do not corroborate detailed Dashboard content. See AUD-02. This affects the reliability of repeated `OBSERVED` claims in the discovery register, requirements, rules, RBAC, evidence transcription, and module document.
- `DASH-OBS-006` is labeled `UNKNOWN` in the discovery register, which conflicts with the meaning implied by its `OBS` identifier. See AUD-14.

No other direct contradictory workflow statuses, duplicate requirement IDs, broken file references, or claim that the proposed stack is the original People HR stack was found.

## 15. Security and Privacy Findings

### Positive controls

- The README establishes a read-only production-inspection boundary and forbids record-changing actions.
- Unknown workflows and authorization behavior are not treated as verified.
- The documentation says not to record names, contact details, salary values, or other personal information.
- The raw evidence is described as local-only, and the shareable transcription says values were omitted.
- The replacement stack is clearly distinguished from the original application.

### Gaps / exposure risks

- Raw snapshot existence is confirmed, but actual access restrictions, retention, approved storage, and redaction status are **UNVERIFIABLE** from this folder.
- The source captures may contain personal information; a limited scan cannot clear them for sharing. Keep them access-restricted and do not include raw copies in source control or reports.
- Dashboard fields include sensitive categories; field-level data minimization, role restrictions, auditability, retention, and masking rules are unspecified.
- Authentication, centralized authorization enforcement, session security, audit logging, secure document storage, transport/storage encryption, secrets management, and security testing are not sufficiently designed.
- No production interaction was performed during this audit.

## 16. Missing Documentation

Important absent or incomplete artifacts:

1. Dedicated module documentation for the 23 pending discovery-register entries.
2. Requirements and acceptance criteria for modules beyond Dashboard, plus testable acceptance criteria for the existing Dashboard requirements.
3. Verified business rules and calculation/state definitions for attendance, leave, approvals, expenses, timesheets, documents, and other listed domains.
4. A verified role/permission model and enforcement design.
5. A relational database schema with types, constraints, cardinalities, lifecycle/history, indexes, and an ER diagram.
6. API request/response schemas, validation/error contracts, and a consistent permission mapping.
7. Workflow/state diagrams and exception paths for employee lifecycle, leave/other events, attendance, expenses, timesheets, and documents.
8. Architecture/module diagram and implementation-level module responsibilities/dependencies.
9. Authentication/authorization and RBAC architecture diagrams; API sequence diagrams.
10. Testing strategy beyond naming Jest and Playwright; security, integration, and authorization test cases.
11. Operational/security requirements for audit logging, document storage, retention, error handling, observability, and privacy.
12. Stronger evidence provenance connecting each Dashboard claim to a specific, content-bearing, safely redacted source.

## 17. Recommended Corrections

Recommendations are for a later documentation phase; this audit has not modified source documents.

1. **Repair evidence traceability first.** For each observation, record a stable evidence ID and the exact redacted source supporting it. Verify the source is the intended page and contains the relevant content. Do not distribute raw snapshots; retain them only under approved access/retention controls.
2. **Preserve the current 24-entry discovery register.** Document modules incrementally, distinguishing top-level modules from nested navigation sections and retaining existing IDs.
3. **Expand requirements by module.** Give each requirement a unique stable ID, source classification/evidence ID, priority rationale, acceptance criteria, validation/error states, and explicit `UNKNOWN` dependencies.
4. **Separate observed UI facts from policy rules.** Keep visible labels as observations. Add business rules only when confirmed by authoritative, safe evidence or stakeholders; identify whether they are observed, inferred, unknown, or proposed.
5. **Resolve authorization before implementation.** Define roles/permissions, data scope, approval authority, deny-by-default behavior, and server-side enforcement. Validate with authorized role-specific evidence or stakeholder decisions.
6. **Create a normalized proposed data design.** Define entity purposes, types, nullability, constraints, relationships/cardinality, history, privacy/retention, and ownership. Mark every replacement-only choice `PROPOSED`; add an ER diagram only after relationships are confirmed.
7. **Turn API stubs into contracts.** Define schemas, field sensitivity, date/time semantics, validation, pagination, error shapes, permission mapping, and examples; test contracts against requirements and workflows.
8. **Document workflows before action endpoints.** Specify actors, states, transitions, guards, approvals, rejection/cancellation, audit events, notifications, and failure paths. Do not infer production behavior from visible controls.
9. **Complete architecture and readiness criteria.** Describe module boundaries, dependency direction, identity/authN/authZ, shared approvals, audit logging, secure document storage, observability, error handling, and testing. Add architecture/sequence diagrams only when supported by the corresponding design.
10. **Resolve classification naming.** Rename or reclassify `DASH-OBS-006` so its identifier and status agree; preserve traceability when changing it.
11. **Maintain a redaction and retention checklist.** Confirm raw evidence permissions and retention with the data owner; keep personal values out of the documentation and future audit outputs.

## 18. Final Documentation Readiness Assessment

### Readiness score: **35/100**

The score measures implementation readiness, not the quality of the discovery effort. Each category is scored only for usable, sufficiently specified content; explicit placeholders and unknowns receive limited credit.

| Category | Weight | Awarded | Basis |
|---|---:|---:|---|
| Folder inventory and link integrity | 10 | 10 | Complete 15-file inventory; all 17 checked local links resolve. |
| Module coverage | 15 | 1 | One documented module out of 24 discovery-register entries. |
| Functional requirements | 10 | 3 | Six unique Dashboard IDs, but no broader coverage and limited acceptance criteria. |
| Business rules | 10 | 5 | Evidence classifications and unknowns are explicit; only two narrow UI rules exist. |
| RBAC | 10 | 2 | Matrix exists, but effective permissions and enforcement are mostly unknown. |
| Database design | 10 | 3 | Six conceptual entities; constraints, detailed relationships, and ER model are absent. |
| API specification | 10 | 3 | Four endpoint outlines; schemas and operational contracts are placeholders or missing. |
| Workflows and diagrams | 10 | 2 | One valid read-only flowchart; operational workflows and 12 target diagram types are absent. |
| Architecture, security, and testing | 10 | 3 | Proposed stack is stated; boundaries and security/testing design are incomplete. |
| Evidence and privacy | 5 | 3 | Redacted transcription and two local references exist; content traceability and access controls are unverified. |
| **Total** | **100** | **35** | **Not implementation-ready.** |

### Completion checklist

- **Complete**
  - [x] Folder/file inventory for the inspected documentation tree.
  - [x] Internal Markdown links checked; no broken local links found.
  - [x] Functional requirement IDs checked for duplicates; none found.
  - [x] Current unknowns and read-only safety boundary are documented.
  - [x] One safe Dashboard navigation flow is represented and syntactically valid.

- **Partially complete**
  - [ ] Module documentation: Dashboard only (1/24 register entries).
  - [ ] Functional requirements: six Dashboard-only requirements.
  - [ ] Business rules: two narrow UI observations, not a complete policy set.
  - [ ] RBAC: matrix exists, role mappings remain unknown.
  - [ ] Database: conceptual proposal only.
  - [ ] API: endpoint outlines only; contracts incomplete.
  - [ ] Architecture: proposed stack and high-level direction only.
  - [ ] Evidence register: references exist, but detailed claims are not independently supported by cited capture content.

- **Missing**
  - [ ] Module write-ups for 23 remaining discovery-register entries.
  - [ ] ER, architecture, module map, authentication/authorization, RBAC, and API sequence diagrams.
  - [ ] Employee lifecycle, leave approval, attendance, expense, timesheet, and document workflows.
  - [ ] Complete database schema and implementable API contracts.
  - [ ] End-to-end test strategy and detailed security/privacy requirements.

- **Require additional portal inspection or authoritative stakeholder confirmation**
  - [ ] Detailed Dashboard panels, calculations, data scope, table behavior, and error/loading states.
  - [ ] Whether attendance and event-request affordances are actionable and what their workflows are.
  - [ ] Role-specific access, approval authority, and team-summary visibility.
  - [ ] Remaining module behavior and evidence for the 23 pending register entries.
  - [ ] Original-system facts not available in safe page evidence (internal stack, schema, APIs, and authorization policy).
  - [ ] Any rule that would affect attendance, leave balances, payroll, approvals, or sensitive employee data.

- **Ready for implementation**
  - [ ] **No HRMS production module is fully ready.** A non-production Dashboard layout prototype using clearly labeled assumptions may be scoped separately, but production behavior and data access are not specified.

## Audit Issues

Each issue includes severity, affected locations, impact, and a recommended correction.

### AUD-01 — Module coverage is incomplete

- **Severity:** High
- **Affected file/section:** [01-discovery-register.md](./01-discovery-register.md), module table; `modules/` folder.
- **What is wrong or missing:** Only Dashboard has a module-specific document; 23 other registered module/submodule entries remain pending.
- **Why it matters:** Requirements, permissions, data, and workflows for most of the intended system cannot be implemented or tested from the current documentation.
- **Recommended correction:** Document the remaining entries incrementally, preserving the existing register and distinguishing nested navigation sections from standalone domains.

### AUD-02 — Referenced captures do not substantiate detailed Dashboard claims

- **Severity:** High
- **Affected file/section:** [modules/dashboard.md](./modules/dashboard.md), Evidence Register; [evidence/dashboard.snapshot.redacted.md](./evidence/dashboard.snapshot.redacted.md); [01-discovery-register.md](./01-discovery-register.md), Dashboard findings.
- **What is wrong or missing:** The two referenced raw snapshot files exist, but checked Dashboard panel/action labels are absent from both. The redacted transcription’s detailed panel claims cannot be verified against those references.
- **Why it matters:** `OBSERVED` claims are the basis for requirements, rules, and proposed data/API decisions. Weak evidence traceability can turn a transcription or assumption into an implementation fact.
- **Recommended correction:** Re-establish claim-to-source traceability using an authorized, read-only, content-bearing capture or reliable transcription. Record evidence IDs and do not upgrade claims to verified until supported.

### AUD-03 — Functional requirements cover only Dashboard and are weakly testable

- **Severity:** High
- **Affected file/section:** [02-functional-requirements.md](./02-functional-requirements.md), requirements table.
- **What is wrong or missing:** Six unique requirements cover only Dashboard. Most lack measurable acceptance criteria and depend on unknown calculations, access scope, or UI states.
- **Why it matters:** Teams cannot derive complete, repeatable tests or confirm expected behavior for the system as a whole.
- **Recommended correction:** Expand requirements by module and add testable acceptance criteria, error/empty/loading cases, evidence links, and explicit unresolved dependencies.

### AUD-04 — Business-rule coverage is too narrow for domain behavior

- **Severity:** Medium
- **Affected file/section:** [03-business-rules.md](./03-business-rules.md), Dashboard; [modules/dashboard.md](./modules/dashboard.md), Business Rules.
- **What is wrong or missing:** The two recorded rules describe visible UI distinctions. Calculation, accrual, eligibility, attendance correction, and booking policies remain unknown.
- **Why it matters:** A UI label does not define business behavior; implementing guessed formulas or rules could produce incorrect attendance, leave, or balance results.
- **Recommended correction:** Keep unconfirmed details `UNKNOWN`; document authoritative rules with source/evidence and edge cases before implementing calculation or policy logic.

### AUD-05 — RBAC matrix does not define enforceable permissions

- **Severity:** High
- **Affected file/section:** [04-rbac-matrix.md](./04-rbac-matrix.md); [07-api-specification.md](./07-api-specification.md), proposed permissions.
- **What is wrong or missing:** The matrix is mostly unknown and does not define permission scope, role mapping, approval authority, or enforcement. API permission names are only proposed.
- **Why it matters:** Sensitive employee and team data could be exposed or actions authorized incorrectly if the placeholder matrix is treated as implementation policy.
- **Recommended correction:** Establish a verified/proposed permission model with resource scope, default-deny server-side checks, role mapping, and positive/negative authorization tests.

### AUD-06 — Database model is conceptual, not migration-ready

- **Severity:** High
- **Affected file/section:** [06-database-design.md](./06-database-design.md); [modules/dashboard.md](./modules/dashboard.md), Database Design.
- **What is wrong or missing:** Six proposed entities are listed without complete types, cardinalities, constraints, indexes, lifecycle/history, privacy, or validated relationships; the ER diagram and Prisma models are absent.
- **Why it matters:** Schema choices affect integrity, security, data retention, and API behavior; incomplete relations can create costly rework or inconsistent records.
- **Recommended correction:** Define entity ownership, types, constraints, history, access/retention, and relationships; draw an ER diagram only after relationships are agreed.

### AUD-07 — API specifications are placeholders

- **Severity:** High
- **Affected file/section:** [07-api-specification.md](./07-api-specification.md); [modules/dashboard.md](./modules/dashboard.md), API Blueprint.
- **What is wrong or missing:** Four proposed GET endpoints have descriptive summaries but no concrete request/response schemas, validation, errors, pagination, or confirmed permission mapping.
- **Why it matters:** Frontend/backend integration and contract testing cannot be implemented reliably from endpoint names and prose summaries.
- **Recommended correction:** Define typed schemas, examples, date semantics, validation and error shapes, privacy constraints, and permission requirements before implementation.

### AUD-08 — Operational workflows and state transitions are absent

- **Severity:** High
- **Affected file/section:** [workflows/README.md](./workflows/README.md); [modules/dashboard.md](./modules/dashboard.md), Workflow Documentation; [08-open-questions.md](./08-open-questions.md).
- **What is wrong or missing:** Only a safe Dashboard-read flow exists. Attendance, leave/event approval, expense, timesheet, document, and employee lifecycle workflows have no defined states or exception paths.
- **Why it matters:** Implementing controls without approved transitions, actors, authorization, and failure handling risks incorrect or unsafe state changes.
- **Recommended correction:** Specify actors, state transitions, guards, approvals, rejection/cancellation, notifications, audit events, and error paths before adding action APIs.

### AUD-09 — Architecture is not detailed enough to guide implementation

- **Severity:** Medium
- **Affected file/section:** [05-system-architecture.md](./05-system-architecture.md); [00-project-overview.md](./00-project-overview.md).
- **What is wrong or missing:** The proposed stack and modular-monolith direction are stated, but module boundaries, dependency direction, integration, deployment, identity, and operational concerns are not.
- **Why it matters:** Developers may make incompatible architectural decisions while the document appears to be an architecture specification.
- **Recommended correction:** Define domain/module ownership and cross-cutting designs; retain explicit `PROPOSED` labels and add a diagram when the architecture is agreed.

### AUD-10 — Requested diagrams are absent

- **Severity:** Medium
- **Affected file/section:** [diagrams/README.md](./diagrams/README.md); [workflows/README.md](./workflows/README.md); [modules/dashboard.md](./modules/dashboard.md), Workflow Documentation.
- **What is wrong or missing:** One valid Dashboard navigation diagram exists, but none of the 12 requested architecture, module, ER, authentication/RBAC, business-workflow, or API-sequence diagram categories exists.
- **Why it matters:** Important relationships and transitions remain difficult to review and cannot be visually cross-checked against the proposed designs.
- **Recommended correction:** Create only diagrams supported by approved evidence/design. Keep unsupported targets recorded as gaps rather than filling them with assumptions.

### AUD-11 — Security, privacy, and testing design is insufficient

- **Severity:** High
- **Affected file/section:** [05-system-architecture.md](./05-system-architecture.md); [04-rbac-matrix.md](./04-rbac-matrix.md); [00-project-overview.md](./00-project-overview.md), Evidence policy.
- **What is wrong or missing:** Authentication/session design, authorization enforcement, audit event details, document storage protections, data retention, error handling, and a test strategy are not specified. Naming Jest and Playwright alone is not a strategy.
- **Why it matters:** HRMS data is sensitive; implementation needs explicit controls and tests to prevent unauthorized access, unsafe mutations, or untraceable changes.
- **Recommended correction:** Define security/privacy requirements and threat boundaries, access and audit controls, evidence handling, retention, and unit/integration/UI/security test coverage.

### AUD-12 — Raw evidence governance is not verifiable

- **Severity:** Medium
- **Affected file/section:** [README.md](./README.md), Safety and evidence rules; [08-open-questions.md](./08-open-questions.md), Evidence/privacy; [modules/dashboard.md](./modules/dashboard.md), Evidence Register.
- **What is wrong or missing:** The docs warn that raw captures may contain personal data and should remain local, but actual permissions, retention, and redaction state are not documented or verifiable from this folder.
- **Why it matters:** A local file can still be exposed, retained longer than permitted, or inadvertently copied into shared artifacts.
- **Recommended correction:** Confirm approved storage, access, retention, and deletion rules with the data owner; never rely on a keyword scan as proof of redaction.

### AUD-13 — Conceptual cross-domain entities lack confirmed ownership

- **Severity:** Medium
- **Affected file/section:** [06-database-design.md](./06-database-design.md), Dashboard conceptual entities; [05-system-architecture.md](./05-system-architecture.md), Dashboard module boundary.
- **What is wrong or missing:** AttendanceEntry, WorkSummary, LeaveBalance, LeaveRequest, and Holiday are proposed, but their authoritative domain ownership and calculation/source-of-truth relationships are not established.
- **Why it matters:** Duplicate or derived data may be persisted incorrectly, and cross-domain services may disagree about authoritative values.
- **Recommended correction:** Assign each entity and calculation to an owning domain; specify whether dashboard summaries are computed, cached, or stored only after stakeholder/domain review.

### AUD-14 — Evidence identifier prefix conflicts with classification

- **Severity:** Low
- **Affected file/section:** [01-discovery-register.md](./01-discovery-register.md), Dashboard findings, `DASH-OBS-006`.
- **What is wrong or missing:** The ID uses the `DASH-OBS` prefix while its classification is `UNKNOWN`.
- **Why it matters:** Readers and traceability tooling may misread an unknown as a confirmed observation.
- **Recommended correction:** Rename the ID to match the established unknown-ID convention or classify it consistently, updating references without losing traceability.
