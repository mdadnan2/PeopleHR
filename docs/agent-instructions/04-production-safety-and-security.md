# Production safety and security

## Default: read-only

FYHBA PeopleHR is live production and the inspected account is Employee-level.
Do not treat broad permission to inspect or test as permission for a
particular write.

Never:

- Change, create, delete, submit, approve, reject, or bulk-modify genuine
  employee or business records.
- Trigger attendance, leave, expense, payroll, salary, tax, bank, approval,
  notification, profile, photo, role, permission, or global-configuration
  actions.
- Upload or delete documents, or activate unclear controls.
- Bypass access controls, guess restricted URLs, impersonate users, or use
  another role's session.
- Manipulate cookies, tokens, sessions, local storage, or authentication to
  gain access.
- Use direct database access or undocumented write APIs against production.
- Copy or commit personal data, credentials, session material, or raw
  production evidence.

Use normal authorized navigation for read-only observation. If an action's
effect is unclear, do not activate it.

## Write authorization gate

Any proposed write, even in a test environment, requires all of:

1. Explicit authorization for that exact operation.
2. A documented risk assessment.
3. Verified synthetic data in an isolated environment.
4. Assessment of notifications, approvals, payroll, integrations, and other
   downstream effects.
5. A clear rollback or cleanup plan.

If any condition is missing or uncertain, stop and ask. These requirements
never authorize a production write by themselves.

## Evidence and security

Minimize sensitive data during capture. Keep raw production screenshots,
traces, logs, and DOM snapshots local, access-restricted, and git-ignored;
commit only reliably sanitized evidence. Verify destination paths before
capture. Do not disclose values in terminal output, reports, examples, or
test fixtures.

Replacement designs must treat employee data as sensitive and make
authentication, authorization, audit, retention, and secure storage explicit
design requirements; do not claim those controls exist in the original portal.
