# Evidence and verification

## Capture

Use the authenticated browser session and normal authorized UI navigation.
Capture only what is needed for the task; never trigger a production write to
test behavior.

Each evidence-register entry should record:

- Unique evidence ID, page/section, source URL, and capture date.
- Account role (never credentials or session identifiers).
- Capture type and path.
- What the capture demonstrates and related finding/requirement IDs.
- Redaction/restriction status.

Preserve existing conventions, including current `FYHBA-PER-*` IDs. Do not
reuse IDs or create evidence references without an actual capture.

## Privacy

- Sanitize screenshots, DOM snapshots, traces, and logs before adding them to
  shareable `evidence/` or `screenshots/`.
- Raw production captures that contain or may contain personal data stay
  local, access-restricted, and git-ignored. Do not copy raw files into the
  repository's evidence folders.
- If reliable redaction is unavailable, retain the original privately and
  document its restricted location without duplicating sensitive contents.
- Do not use employee values in documentation, tests, diagrams, issue text, or
  command output.

## Traceability and verification

Link each material observation to the evidence that supports it. A sanitized
transcription must be labelled as a transcription, not a raw snapshot.
Distinguish source evidence from interpretation and replacement proposals.
Check paths, IDs, capture metadata, privacy status, and diagram syntax before
reporting completion. Never fabricate a capture or claim a check passed if it
was not performed.
