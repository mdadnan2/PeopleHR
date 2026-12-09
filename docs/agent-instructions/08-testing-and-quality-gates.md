# Testing and quality gates

## Repository tooling status

The inspected repository has an example Playwright spec at
`test/example.spec.ts`, but no package manifest or test configuration was
found. Do not invent or report a project test command. Recheck configuration
before future implementation work.

**Do not run the existing example against production:** it navigates to the
live FYHBA dashboard and saves a full-page screenshot to `screenshots/`, which
may contain employee data. Any future test must use an authorized
non-production environment, synthetic data, and private output storage.
Do not modify or execute it as part of unrelated documentation work.

## Quality gates

| Change type | Minimum checks |
|---|---|
| Documentation | Check relative links, IDs, classifications, source/proposal separation, and privacy. |
| Mermaid | Parse/render changed diagrams with an available validator; report tool and result. |
| Backend/frontend | Use commands defined by the actual manifest and CI; add focused tests for changed behavior. |
| Database | Validate reviewed migrations and constraints against isolated synthetic data; never production. |
| API | Validate contract schemas, authorization, errors, and integration tests against a non-production service. |
| Authorization/security | Include allowed and denied cases and field-level access checks; never infer role grants. |
| End-to-end | Use a safe test target and non-sensitive fixtures. Do not point browser automation at production. |

Choose the smallest check that covers the change. If the required tool,
environment, or safe test data is missing, report the check as blocked or
pending; do not install unrelated tooling or fabricate a passing result.
