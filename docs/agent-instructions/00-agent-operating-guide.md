# Agent operating guide

## Context-loading policy

1. Read root [AGENTS.md](../../AGENTS.md) and, when using Copilot,
   [Copilot instructions](../../.github/copilot-instructions.md).
2. Read this guide and only the relevant project-context and task-specific
   instruction modules.
3. Inspect files directly related to the task.
4. Expand context only when a dependency or missing fact requires it.
5. Do not reread unchanged documents or load every instruction file by
   default.
6. Avoid broad repository searches unless a concrete question requires one.

## Task execution

Understand → Load relevant instructions → Inspect relevant files → Plan →
Implement → Validate → Report.

- Load only task-relevant context; avoid repeated or repository-wide
  exploration.
- Check the repository root and worktree before editing. Preserve user changes,
  IDs, and historical decisions.
- For substantial changes, state a concise plan before editing. Follow the
  application-implementation approval gate in [AGENTS.md](../../AGENTS.md).
- Make the smallest complete change and run the smallest relevant validation
  supported by repository configuration. Report exactly what ran.
- Keep original behavior, replacement proposals, and approved implementation
  decisions distinct. Ask when scope, safety, or a material decision is unclear.

| Task | Read these modules |
|---|---|
| Application inspection or safety | `04-production-safety-and-security`, `05-functional-analysis-rules`, `06-evidence-and-verification` |
| Documentation or requirements | `05-functional-analysis-rules`, `07-documentation-standards` |
| Architecture, data, or API design | `01-project-context`, `02-implementation-strategy`, `03-architecture-principles`, `09-technology-decisions`, `10-unknowns-and-assumptions` |
| Code or test work | `02-implementation-strategy`, `03-architecture-principles`, `04-production-safety-and-security`, `08-testing-and-quality-gates`, plus relevant functional/evidence modules |
| Diagram changes | `07-documentation-standards` and `.github/instructions/diagrams.instructions.md` |
| Evidence changes | `04-production-safety-and-security`, `06-evidence-and-verification`, `.github/instructions/evidence.instructions.md` |

## Ask before proceeding

Stop and ask when scope is ambiguous, two authoritative sources conflict,
missing facts would force a material design choice, a requested production
action is not explicitly authorized for the exact operation, or safe
validation cannot be established. Do not fill the gap with a guess.
