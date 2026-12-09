# Project Overview

## Objective

Document observable People HR functionality and use verified findings to
design an equivalent HRMS. Production inspection remains strictly read-only.

## Evidence policy

- `OBSERVED`: directly visible in the application or a captured page snapshot.
- `INFERRED`: a proposed interpretation based on observed evidence.
- `UNKNOWN`: not established through safe inspection.

The original application's internal database, API, implementation stack,
validation rules, and authorization policy are not assumed. The proposed
replacement stack is Next.js, React, TypeScript, Tailwind CSS, NestJS,
PostgreSQL, Prisma, Jest, and Playwright, using a modular monolith architecture.

## Current status

- Dashboard: documented from the existing signed-in page snapshot.
- Me → Personal: inspected read-only in an authenticated Employee session;
  personal values are omitted from shareable evidence.
- Other modules: previously identified; detailed documentation pending.
- Screenshots: none captured for Dashboard to avoid retaining unnecessary
  personal information. Existing page snapshots are referenced in the module
  evidence register and must remain local.
