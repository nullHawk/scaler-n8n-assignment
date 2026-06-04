# Video Presentation Pointers

Use this as a speaking guide while presenting the Campus Support Ticket Triage Agent.

## 0:00-0:45 - Problem Introduction

- The problem is campus support ticket triage.
- Students submit issues with different wording, missing details, and different urgency levels.
- A human support desk has to read, classify, route, and respond to each ticket manually.
- The workflow helps by turning a raw student message into a structured ticket decision.

## 0:45-1:30 - Problem To Workflow Mapping

- The input is a student support request with name, email, message, category hint, and optional attachment.
- The workflow first normalizes the input into a consistent schema.
- It validates required fields before calling AI.
- AI is used only after the input is usable.
- The final output is a routed ticket, SLA, response message, and local log entry.

## 1:30-3:00 - Main Workflow Nodes

- `Ticket Intake Webhook` receives the ticket.
- `Normalize Ticket` standardizes fields such as student name, email, message, and ticket id.
- `Validate Required Fields` checks for missing name, invalid email, or too-short messages.
- `AI Intake Analyst` uses Gemini to summarize, classify, score urgency, detect risk flags, and draft a reply.
- `Parse AI Structured Output` parses the Gemini JSON and falls back safely if parsing fails.
- `Deterministic Router` applies rules for route, SLA, urgency bounds, and human review.

## 3:00-4:30 - Branching Logic

- If required fields are missing, the workflow returns a validation error without using AI.
- If AI finds missing contextual details, the workflow asks the student for more information.
- If urgency is high or a risk flag exists, the workflow goes to human review.
- If the ticket is complete and low-risk, it is auto-routed.
- This shows clear separation between AI reasoning and deterministic control.

## 4:30-5:45 - Agentic Practices

- The AI node has a defined role: intake analyst.
- The AI output is structured JSON, not free-form text.
- The workflow uses tools: webhook, Gemini API, local Excel-compatible log, and local email outbox.
- Human-in-the-loop review is used for urgent or sensitive tickets.
- Fallback handling exists for invalid input and failed AI parsing.

## 5:45-6:45 - Demo Output

- Show a sample ticket input from `samples/sample-ticket-input.json`.
- Show the workflow response after execution.
- Show `data/support-ticket-log.xls` to prove the ticket decision was logged.
- Show `data/email-outbox.html` to show the notification addressed to `surushakya@proton.me`.

## 6:45-7:30 - Design Decisions

- AI is used for language-heavy tasks like summarization, classification, urgency estimation, and response drafting.
- Rules are used for validation, routing, SLA assignment, and human-review gating.
- This makes the workflow explainable and safer than letting AI make every decision.
- Local Excel and local email outbox are used for the demo to avoid requiring Google Sheets or SMTP credentials.

## 7:30-8:00 - Limitations And Improvements

- Real production use should add webhook authentication.
- Email delivery should use SMTP or an email API credential.
- Human review could be upgraded into a real approval form.
- The ticket log could be moved to a database or Google Sheet.
- More evaluation cases could be added for edge cases and routing accuracy.

## Short Closing Line

This workflow demonstrates an agentic system because it combines an AI role, structured outputs, deterministic routing, tool use, human review, and fallback handling in one practical campus operations workflow.
