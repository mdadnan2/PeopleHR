# Implementation strategy

**Status:** No approved implementation plan or dependency graph is recorded.
The sequence below is a **PROPOSED** readiness framework, not a commitment to
build a specific module or release.

Keep observed original behavior, replacement proposals, and approved
implementation decisions separate; record approvals explicitly. Proposed
phases and technologies do not authorize implementation; follow the approval
gate in [AGENTS.md](../../AGENTS.md).

## Proposed phases

1. **Discovery and decisions:** Complete relevant module evidence; confirm
   requirements, data ownership, role scope, privacy, and business rules.
2. **Domain and contracts:** Agree proposed domain boundaries and data
   relationships; define API schemas, errors, and authorization before
   implementation.
3. **Security foundation:** Establish identity mapping, authentication,
   server-enforced authorization, audit requirements, and synthetic test
   environments before exposing sensitive employee data.
4. **Platform foundations:** Implement approved persistence, migration,
   observability, document-storage, and shared workflow needs only after their
   requirements are approved.
5. **Vertical slices:** Deliver one approved, testable requirement at a time
   across UI, API, and data. Choose module order from a reviewed dependency
   graph; current documentation does not establish that order.
6. **Integration and release readiness:** Validate authorization, data
   handling, end-to-end behavior, operational controls, and deployment in
   non-production before any release decision.

## Delivery choices

- **Frontend/backend:** Contract-first vertical slices are a **PROPOSED**
  approach; neither frontend-first nor backend-first is an approved decision.
  UI prototypes may use synthetic data while contracts are resolved.
- **API integration:** The documented REST endpoints are replacement
  proposals. Do not connect to or probe undocumented production APIs.
- **Database:** Design a replacement schema only after ownership,
  relationships, retention, and field-level privacy are agreed. Use reviewed
  migrations in isolated non-production environments.
- **Authentication and authorization:** Resolve identity and role/resource
  scope before implementing sensitive reads or any mutation. Enforce
  authorization server-side; UI visibility is not an access control.
- **Shared services:** Approval, audit, notification, and file services are
  proposed concepts only. Define them from verified workflows and requirements.
- **Module order:** The discovery register is not an implementation priority
  list. No feature sequence is approved.
- **Migration/deployment:** Source data, migration scope, hosting, rollout,
  rollback, and deployment process are **UNKNOWN**.

Revisit this proposal when requirements and dependency decisions are approved.
