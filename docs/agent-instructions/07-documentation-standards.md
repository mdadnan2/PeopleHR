# Documentation standards

Use concise Markdown, relative links, consistent terms, and the classifications
in [functional analysis rules](./05-functional-analysis-rules.md). Preserve
existing files, IDs, evidence references, and decisions; extend documents
instead of duplicating their content.

## Artifact-specific rules

- **Requirements:** Unique stable IDs; description, evidence, classification,
  proposed priority with rationale, testable acceptance criteria, dependencies,
  and open questions. Do not present a replacement requirement as original
  system behavior.
- **Business rules:** Include only evidence-backed rules. If none are
  confirmed, state so; separate UI conventions from policy.
- **RBAC:** Mark uninspected roles and field scopes `UNKNOWN`. Do not infer
  permissions from visible links.
- **Database/API:** State that original schema/endpoints are unknown unless
  directly established. Mark every replacement model and endpoint `PROPOSED`.
- **Open questions:** Reuse existing question IDs and link the supporting
  findings; do not create duplicates.
- **Module notes:** Cover navigation, page structure, fields, actions,
  functional behavior, RBAC, data/API boundaries, workflows, evidence, and
  unanswered items. Omit private values.
- **Workflows/diagrams:** Draw only observed/verified steps or explicitly
  labelled replacement proposals. Explain scope and cite evidence. Do not
  invent transitions or ER relationships to fill a diagram.
- **Evidence register:** Maintain provenance, redaction status, and links to
  the material that uses each evidence ID.

Use Mermaid for supported diagrams and validate syntax when changing a
diagram. Keep historical audit reports as dated snapshots unless explicitly
asked to create a new audit.
