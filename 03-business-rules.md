# Business Rules

## Dashboard

### Confirmed observations

| Rule ID | Classification | Supported rule | Evidence |
|---|---|---|---|
| DASH-BR-001 | OBSERVED | The dashboard labels separate total work time, total break time, and individual time entries. | DASH-OBS-003 |
| DASH-BR-002 | OBSERVED | Leave/event summaries distinguish leave categories and display booked/remaining balance concepts. | DASH-OBS-005 |

### Calculations

- **OBSERVED:** Working-hours and on-time-arrival summaries are displayed.
- **UNKNOWN:** Their source data, formulas, date range, rounding, eligibility,
  and treatment of missing or corrected entries are not established.
- **UNKNOWN:** Leave and other-event balance accrual and booking rules are not
  established by the Dashboard view.

### Assumptions

No assumptions are recorded as business rules. Any replacement behavior must
be confirmed with stakeholders or documented from a safe test environment.
