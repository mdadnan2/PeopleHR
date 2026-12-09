# Architecture principles

## Original application

The original FYHBA portal's frontend/backend boundaries, modules, identity
provider, database, API contracts, hosting, and integrations are **UNKNOWN**.
Do not attribute the proposed replacement architecture to it.

## Replacement direction

The project overview records a **PROPOSED** Next.js/React/TypeScript/Tailwind
frontend, NestJS REST backend, PostgreSQL/Prisma persistence, and
domain-oriented modular monolith. These are not approved implementation
decisions.

Keep three categories distinct: verified/observed original behavior;
**PROPOSED** replacement design; and explicitly approved implementation
decisions. Use [AGENTS.md](../../AGENTS.md) for the implementation approval
gate; a proposed design is not an approval.

Apply these principles only as proposed design guidance:

- Keep UI, API, domain policy, and persistence responsibilities explicit.
- Organize backend behavior by approved domain ownership; do not make the
  Dashboard or UI the source of truth for other domains.
- Define typed, documented API contracts before coupling UI and services.
- Centralize identity and server-side authorization; scope each sensitive
  field and action explicitly.
- Model approvals and audit events only from confirmed workflows and
  retention requirements.
- Treat employee documents and uploads as sensitive; storage, access,
  retention, and scanning decisions remain open.
- Make integration boundaries, error handling, retries, and observability
  explicit when requirements exist; do not invent external systems.
- Keep original-system observations separate from replacement entities,
  endpoints, and technology.

No production architecture or database design may be inferred from page
layout, URL patterns, or UI controls.
