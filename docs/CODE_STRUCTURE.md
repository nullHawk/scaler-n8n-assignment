# Code Structure Guide

This document is separate from the assignment deliverables. It explains how the repository is organized and how the workflow pieces connect.

## Repository Layout

```text
.
├── README.md
├── docs
│   ├── CODE_STRUCTURE.md
│   └── CONTRIBUTION_NOTE.md
├── samples
│   ├── sample-auto-routed-output.json
│   ├── sample-human-review-output.json
│   └── sample-ticket-input.json
├── screenshots
│   ├── routing-approval.svg
│   └── workflow-overview.svg
└── workflows
    └── campus-support-ticket-triage.json
```

## Important Files

`README.md` is the main assignment summary. It contains the problem statement, workflow explanation, AI versus deterministic breakdown, import instructions, and limitations.

`workflows/campus-support-ticket-triage.json` is the n8n export. Import this file into n8n to inspect or run the workflow.

`samples/` contains example request and response JSON files. These make it easier to test the webhook and explain expected output during a walkthrough.

`screenshots/` contains SVG diagrams that show the workflow structure and routing logic. They can be opened directly in a browser.

`docs/CONTRIBUTION_NOTE.md` is the individual contribution note required by the assignment.

## Workflow Node Groups

The n8n workflow is organized into five functional groups:

1. Intake and validation
2. AI classification and extraction
3. Deterministic routing
4. Human review or auto-routing
5. Logging and response delivery

## Data Flow

The webhook receives raw JSON and passes it to a normalization code node. The normalized shape is:

```json
{
  "ticket": {
    "id": "TCK-2026-042",
    "message": "Student issue text",
    "category_hint": "IT",
    "attachment_url": "",
    "created_at": "2026-06-04T09:30:00+05:30"
  },
  "student": {
    "name": "Asha Sharma",
    "email": "asha.sharma@example.edu"
  }
}
```

Validation adds:

```json
{
  "validation": {
    "is_valid": true,
    "missing": []
  }
}
```

The AI analyst adds:

```json
{
  "ai": {
    "summary": "Cannot access placement portal before deadline.",
    "category": "IT / placement systems",
    "urgency_score": 4,
    "risk_flags": [],
    "recommended_route": "IT Helpdesk",
    "missing_info": [],
    "draft_reply": "Thanks for reporting this..."
  }
}
```

The deterministic router adds:

```json
{
  "decision": {
    "category": "it / placement systems",
    "urgency_score": 4,
    "recommended_route": "IT Helpdesk",
    "human_review_required": true,
    "needs_more_info": false,
    "sla": "4 business hours",
    "status": "review_queue"
  }
}
```

## Configuration Points

The workflow expects these runtime settings in n8n:

- `OPENAI_API_KEY` for the OpenAI HTTP Request node
- Google Sheets credentials and spreadsheet ID for support logging
- SMTP credentials for the Email Send nodes
- reviewer email address in the `Notify Human Reviewer` node

## Review Checklist

- Import the workflow JSON into n8n.
- Confirm all node names match the explanation in the README.
- Add real credentials for OpenAI, Google Sheets, and email.
- Run the sample ticket payload through the webhook.
- Verify one branch for auto-routing and one branch for human review.
