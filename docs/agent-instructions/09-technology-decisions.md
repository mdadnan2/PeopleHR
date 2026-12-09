# Technology decisions

## Replacement HRMS

| Area | Status | Recorded direction |
|---|---|---|
| Frontend | PROPOSED | Next.js, React, TypeScript, Tailwind CSS |
| Backend | PROPOSED | NestJS REST API |
| Architecture | PROPOSED | Domain-oriented modular monolith |
| Database/ORM | PROPOSED | PostgreSQL with Prisma |
| Testing | PROPOSED | Jest and Playwright |

These are documented in the project overview and system architecture as
replacement choices. They are not confirmed original-system technologies or
an approved implementation baseline. No version numbers or decision rationale
beyond the existing documentation are verified.

## Repository tooling and original system

- Original application stack, runtime, hosting, identity provider, database,
  and integrations: **UNKNOWN**.
- The repository includes a Playwright example importing `@playwright/test`;
  this does not establish a pinned dependency or an approved test command.
- No package manifest or test-runner configuration was found in the inspected
  repository structure. Recheck before adding tooling.
- Mermaid is used in Markdown documentation. A validator is not an established
  project dependency.
- Alternatives, deployment platform, CI, migration tooling, and observability
  products: **UNKNOWN**.

Do not silently promote a proposed choice to confirmed. Record a decision's
status and rationale when stakeholders approve it.
