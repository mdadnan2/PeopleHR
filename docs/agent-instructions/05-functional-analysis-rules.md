# Functional analysis rules

## Classifications

| Label | Meaning |
|---|---|
| `VERIFIED` | Confirmed through authorized interaction or authoritative evidence. |
| `OBSERVED` | Directly visible in the target UI; behavior may remain untested. |
| `FYHBA-OBSERVED` | Existing FYHBA finding label for an observed UI fact; preserve it where already used. |
| `INFERRED` | Reasoned interpretation, not a confirmed system fact. |
| `UNKNOWN` | Not established by available safe evidence. |
| `PROPOSED` | Replacement-HRMS recommendation, not original-system behavior. |

Keep classifications attached to the claim they qualify. `PROPOSED` may
coexist with the evidence status that motivated a replacement requirement.

## Analysis constraints

- Separate visible labels and rendered control states from tested behavior.
- Do not claim a control works, saves, validates, or is authorized because it
  is visible or resembles an input.
- Do not invent business rules, calculations, workflow steps, schemas, API
  endpoints, technologies, or data relationships.
- Do not infer Manager, HR, or Administrator permissions from the Employee
  session.
- Keep current values, personal identifiers, and employee-specific defaults
  out of shareable documentation.
- Preserve unanswered questions and cite evidence for every material finding.
- Use stable IDs and existing naming conventions; never renumber or silently
  reclassify historical requirements, findings, or evidence.
- Treat visible markers (such as `*`) as presentation observations unless
  validation behavior is independently verified.

When evidence conflicts, record both sources, identify the conflict, and ask
if it affects implementation.
