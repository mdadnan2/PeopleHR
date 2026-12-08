# RBAC Matrix

## Status

Dashboard-only initial evidence is insufficient to establish the original
portal's role permissions. The following entries are deliberately conservative.

| Capability | Employee | Manager | HR | Administrator | Evidence |
|---|---|---|---|---|---|
| View signed-in employee's Dashboard | OBSERVED for the authenticated session; role mapping UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | DASH-OBS-001, DASH-OBS-002 |
| View team leave / pending-approval summaries | UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN | DASH-OBS-005 |
| Trigger attendance controls | UNKNOWN; visible affordance only | UNKNOWN | UNKNOWN | UNKNOWN | DASH-OBS-003, DASH-UNK-004 |
| Request other events from Dashboard | UNKNOWN; visible affordance only | UNKNOWN | UNKNOWN | UNKNOWN | DASH-OBS-005, DASH-UNK-004 |

Do not treat the current authenticated session as proof of role-specific
authorization behavior.
