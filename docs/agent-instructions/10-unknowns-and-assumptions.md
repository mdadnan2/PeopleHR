# Unknowns and assumptions

Use existing question IDs as the source of record. Add a new question only
when it is genuinely distinct; do not duplicate or silently resolve an open
question.

| Area | Current status / references |
|---|---|
| Dashboard behavior and calculations | See `DASH-UNK-001`–`DASH-UNK-009` in [08-open-questions.md](../../08-open-questions.md). |
| Me → Personal access, edit/save, validation, options, and field ownership | See `PER-UNK-001`–`PER-UNK-010` in [08-open-questions.md](../../08-open-questions.md). |
| Other modules | Detailed discovery remains pending for the remaining entries in [01-discovery-register.md](../../01-discovery-register.md). |
| Original database, APIs, architecture, identity, and integrations | UNKNOWN; no production API/database or source implementation was inspected. |
| Role and field permissions | UNKNOWN outside the inspected Employee session; see [04-rbac-matrix.md](../../04-rbac-matrix.md). |
| Replacement domain ownership and schema relationships | Proposed concepts only; see [06-database-design.md](../../06-database-design.md). |
| Replacement API contracts and permission names | Proposed placeholders only; see [07-api-specification.md](../../07-api-specification.md). |
| Implementation order, migration, hosting, and release process | No approved decisions; proposals must remain labelled `PROPOSED`. |

The proposed technology stack is recorded in [09-technology-decisions.md](./09-technology-decisions.md).
Do not treat assumptions as facts. If an unknown affects a task's design,
safety, or acceptance criteria, stop and ask rather than filling the gap.
