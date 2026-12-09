# FlowAgent — internal request orchestration

An educational, AI-assisted portfolio project demonstrating a controlled workflow: intake → classification → routing → human approval when required → local draft → audit trail.

## Run
From the repository root, `python -m http.server 8000`, then open `http://localhost:8000/demos/flow-agent/index.html`. Use fictional example requests. The browser demo uses deterministic rules, not a live LLM. No real emails, purchases, tickets or permissions are executed; drafts and decisions remain in memory until reset or reload.

## Architecture and controls
- `engine.js` validates input, classifies, applies a deterministic approval policy and enforces allowed state transitions.
- Access, purchases, ambiguous requests and disagreements with a model suggestion require approval. Approvals create simulated drafts only; rejection cannot execute. This is a conservative teaching policy, not production authorisation.
- Audit events show the path taken. In a real deployment, enforce identity and permissions on a backend and use durable, append-only audit storage.
- `llm-smoke.mjs` makes one optional, potentially billable OpenAI request with a fictional purchase example. Set OPENAI_API_KEY and FLOWAGENT_MODEL locally, then run `node llm-smoke.mjs`. Invalid results fall back to rules. The model cannot override policy. No real provider call has been verified without credentials.
- `n8n-workflow.json` is an importable starter template for routing a test webhook. It returns a draft plan only; approval/execution are not wired into n8n. Not yet tested in an n8n instance. Do not expose the test webhook publicly.
- Run `node --test engine.test.js` for policy and state tests.

## Limitations
No authenticated multi-user server, live integrations, durable persistence or external side effects. Keep demo data fictional. For interviews, review and modify the code yourself and distinguish deterministic workflow logic from the optional model call.
