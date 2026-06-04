# Campus Support Ticket Triage Agent

This repository contains an n8n workflow submission for the Agentic Workflow Design assignment. The Loom/video demo is intentionally skipped.

## Problem Statement

Campus support teams receive student requests through email, forms, and walk-ins. Many tickets are missing details, use unclear categories, or contain urgent issues that should not wait in a general queue. The target user is a campus support desk that needs a consistent way to intake student tickets, classify them, route them, and prepare a useful response.

The workflow goal is to turn a raw student support request into a structured ticket decision:

- validate required fields before AI is called
- classify the request with an AI intake analyst
- apply deterministic routing, urgency, and review rules
- ask for missing information when needed
- send high-risk tickets to human review
- log every ticket decision for tracking
- send a student-facing update

## Deliverables

- n8n workflow export: [workflows/campus-support-ticket-triage.json](/home/suru/Documents/SST/workflow_assignment/workflows/campus-support-ticket-triage.json)
- Workflow screenshots/diagrams:
  - [screenshots/workflow-overview.svg](/home/suru/Documents/SST/workflow_assignment/screenshots/workflow-overview.svg)
  - [screenshots/routing-approval.svg](/home/suru/Documents/SST/workflow_assignment/screenshots/routing-approval.svg)
- Sample input/output:
  - [samples/sample-ticket-input.json](/home/suru/Documents/SST/workflow_assignment/samples/sample-ticket-input.json)
  - [samples/sample-auto-routed-output.json](/home/suru/Documents/SST/workflow_assignment/samples/sample-auto-routed-output.json)
  - [samples/sample-human-review-output.json](/home/suru/Documents/SST/workflow_assignment/samples/sample-human-review-output.json)
- Contribution note: [docs/CONTRIBUTION_NOTE.md](/home/suru/Documents/SST/workflow_assignment/docs/CONTRIBUTION_NOTE.md)
- Separate code-structure guide: [docs/CODE_STRUCTURE.md](/home/suru/Documents/SST/workflow_assignment/docs/CODE_STRUCTURE.md)
- Video presentation pointers: [docs/VIDEO_PRESENTATION_POINTERS.md](/home/suru/Documents/SST/workflow_assignment/docs/VIDEO_PRESENTATION_POINTERS.md)
- Local Excel-compatible log: [data/support-ticket-log.xls](/home/suru/Documents/SST/workflow_assignment/data/support-ticket-log.xls)
- Local email outbox: [data/email-outbox.html](/home/suru/Documents/SST/workflow_assignment/data/email-outbox.html)

## Workflow Summary

The workflow starts with a webhook that accepts a student ticket. A deterministic normalization step converts different input field names into one schema. A validation step checks that the student name, student email, and ticket message are usable before any AI call is made.

If validation passes, the AI intake analyst extracts a structured JSON decision containing summary, category, urgency score, risk flags, recommended route, missing information, and a draft reply. A deterministic router then clamps the urgency score, maps categories to campus teams, sets an SLA, and decides whether the ticket can be auto-routed or must go to human review.

The workflow has three major output branches:

- Missing required input: return a clear validation error.
- Missing ticket details: ask the student for the exact missing information.
- Complete ticket: either queue the ticket for human review or send an auto-routed update.

## AI vs Deterministic Steps

AI is used for language-heavy work:

- summarize the student's issue
- infer the ticket category
- estimate urgency
- identify risk flags
- draft a student-facing response
- detect missing contextual details

Deterministic logic is used for workflow control:

- required field validation
- email format validation
- urgency clamping
- route mapping
- SLA assignment
- human-review gating
- fallback behavior if AI output cannot be parsed

This separation keeps the workflow explainable: AI handles ambiguity, while rules control high-impact decisions.

## Agentic Practices Demonstrated

- Role definition: the AI node is explicitly framed as an intake analyst.
- Structured output: the AI response is required to be JSON.
- Tool use: the workflow uses a webhook, Gemini HTTP request, local Excel-compatible logging, and local email-outbox notification nodes.
- Routing: tickets branch based on validation, missing information, urgency, and risk.
- Human-in-the-loop: urgent or sensitive tickets are queued for staff review.
- Validation and fallback: invalid inputs and failed AI parsing are handled without breaking the workflow.

## How to Import and Run

1. Open n8n and import [workflows/campus-support-ticket-triage.json](/home/suru/Documents/SST/workflow_assignment/workflows/campus-support-ticket-triage.json).
2. Set `GEMINI_API_KEY` in the n8n environment.
3. Mount this project folder into the n8n container at `/assignment`.
4. Allow the n8n Code node to use the Node.js `fs` module by setting `NODE_FUNCTION_ALLOW_BUILTIN=fs`.
5. Review generated email notifications in [data/email-outbox.html](/home/suru/Documents/SST/workflow_assignment/data/email-outbox.html). They are addressed to `surushakya@proton.me`.
6. Activate the workflow.
7. Send the sample payload from [samples/sample-ticket-input.json](/home/suru/Documents/SST/workflow_assignment/samples/sample-ticket-input.json) to the webhook path `/campus-support-ticket`.

## Limitations and Improvements

The Gemini call uses the `gemini-2.5-flash` model and reads the API key from `GEMINI_API_KEY`. Ticket decisions are appended to [data/support-ticket-log.xls](/home/suru/Documents/SST/workflow_assignment/data/support-ticket-log.xls), which can be opened in Excel or LibreOffice. Email notifications are written to [data/email-outbox.html](/home/suru/Documents/SST/workflow_assignment/data/email-outbox.html) for the local demo because real email delivery requires SMTP or an email API credential. A production version should add authentication on the webhook, store reviewer approvals in a database, and use a dedicated service-level escalation schedule.
