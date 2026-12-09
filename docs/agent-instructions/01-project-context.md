# Project context

## Purpose and boundary

The `mdadnan2/PeopleHR` repository workspace documents observable functionality
of the authenticated FYHBA PeopleHR portal and informs a separately proposed
HRMS. The portal is live production; the inspected account has Employee-level
access. This repository is a discovery/documentation workspace, not the portal
source code.

## Evidence status

- **Original application:** UI observations are limited to captured,
  authorized sessions. Its implementation stack, database, APIs, integrations,
  validation rules, and complete permission model are unknown.
- **Documented modules:** Dashboard and Me → Personal have module notes.
  Other entries remain pending in the discovery register.
- **Replacement design:** Next.js, React, TypeScript, Tailwind CSS, NestJS,
  PostgreSQL, Prisma, Jest, Playwright, and a modular monolith are documented
  as proposed choices, not confirmed implementation decisions.
- **Historical audit:** `DOCUMENTATION_AUDIT_REPORT.md` is dated
  2026-12-08 and predates the Personal inspection. Treat it as a historical
  snapshot; do not overwrite it or assume its counts describe current status.

## Repository map

| Path | Purpose |
|---|---|
| `AGENTS.md`, `.github/` | Root agent contract, Copilot-wide instructions, path-specific rules |
| `docs/agent-instructions/` | Modular operating, safety, architecture, and quality guidance |
| `README.md`, `00-project-overview.md` | Scope, safety, project status |
| `01-discovery-register.md` | Module inventory and finding references |
| `02-functional-requirements.md`–`08-open-questions.md` | Requirements, rules, RBAC, architecture, data/API proposals, unknowns |
| `modules/` | Module-specific inspection notes |
| `evidence/`, `screenshots/` | Sanitized evidence and evidence guidance |
| `diagrams/`, `workflows/` | Mermaid diagrams and workflow documentation |
| `.playwright-mcp/` | Local raw Playwright artifacts; may contain personal data and is git-ignored |
| `test/example.spec.ts` | Existing Playwright example; it navigates to production and saves a full-page screenshot. Do not run against production. |

No application source, package manifest, or project test configuration was
found in the inspected repository structure. Check again before relying on
this statement for a later task.

## Constraints and sources

The README and production-safety document govern inspection. Existing evidence
registers and module documents govern claims about observed UI. Requirements,
business rules, RBAC, data/API files, and architecture notes distinguish
observations from proposals. Preserve their IDs and wording history; use
[unknowns and assumptions](./10-unknowns-and-assumptions.md) for unresolved
facts rather than inventing answers.
