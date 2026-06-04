# Contribution Note

This is an individual submission.

I designed and built the Campus Support Ticket Triage Agent workflow. My contribution includes:

- framing the campus support ticket triage problem
- decomposing the workflow into intake, validation, AI extraction, deterministic routing, review, logging, and response steps
- designing the AI intake analyst prompt and required JSON output shape
- creating deterministic rules for required fields, urgency bounds, team routing, SLA assignment, and human-review gating
- adding fallback behavior for invalid input and unparseable AI output
- preparing sample input/output files and workflow screenshots/diagrams
- documenting how to import, configure, and explain the workflow

The main design decision was to keep AI responsible for language understanding and draft generation, while deterministic nodes control routing and approval decisions. This makes the workflow useful but still explainable for a campus operations context.
