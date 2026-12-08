# System Architecture

## Proposed replacement architecture

These are project assumptions, not observations about People HR.

- Next.js, React, TypeScript, and Tailwind CSS frontend.
- NestJS REST backend in a domain-oriented modular monolith.
- PostgreSQL with Prisma ORM.
- Centralized authentication and authorization, shared approval workflow
  engine, centralized audit logging, and secure document storage.
- Jest for unit/integration testing and Playwright for UI testing.

## Dashboard module boundary

**INFERRED / PROPOSED:** The dashboard should compose read-only summaries from
employee profile, attendance, leave/event, and planner domains. Domain services
remain authoritative for their data and calculations.

## Original application

Original frontend/backend architecture, hosting, identity provider, database,
and integration boundaries are **UNKNOWN**.
