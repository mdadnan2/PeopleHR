# Agent instructions

This is a discovery/documentation workspace for live FYHBA PeopleHR, not its
source code. Keep replacement HRMS design labelled `PROPOSED`.
Do not implement features unless explicitly requested. Require explicit user
approval before substantial application implementation; a `PROPOSED`
architecture or technology does not supply that approval.

## Start here

Read this file and [Copilot instructions](.github/copilot-instructions.md),
then the [operating guide](docs/agent-instructions/00-agent-operating-guide.md).
Load only task-relevant instruction modules.

## Operating contract

- Source order: user request; repository code/config; verified evidence;
  current documentation; approved decisions; then proposals/inferences.
- Treat dated audits as historical. Preserve IDs and user changes; surface
  conflicts.
- Production is read-only. Never write records, bypass access, or expose
  employee data. Cite findings; keep raw captures private and commit only
  sanitized evidence.
- Make the smallest relevant change, validate with discovered tooling, and ask
  when scope, safety, or a material decision is unclear.
