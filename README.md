# Personal portfolio

Bilingual responsive portfolio for Laura Mora Alonso, including a light/dark theme, accessible photo viewer, full-screen project previews, and a downloadable public CV.

## Run locally
`python -m http.server 8000` and open http://localhost:8000. The demos use ES modules and should be served over HTTP, not opened via file://.

## Projects
- [SmartTicket](https://github.com/laura-mora-alonso/smart-ticket): local authenticated helpdesk, rules, offline trained model, optional LLM.
- [RunTrack](https://github.com/laura-mora-alonso/runtrack): responsive web journal and native Kotlin Android source.
- [DataInsight](https://github.com/laura-mora-alonso/data-insight): interactive analytics, SQL reconciliation and editable Power BI project source.

- [FlowAgent](https://github.com/laura-mora-alonso/flow-agent): controlled request workflow, human approval, audit trail and optional LLM / n8n integration starter.

All public examples use fictional data. The portfolio demos do not require API keys. For technical study, see [guía de entrevista](docs/guia-entrevista.md).

## Verification
`pip install playwright`, `python -m playwright install chromium`, and `python tests/browser_test.py`. The workflow runs browser checks and captures actual screenshots as an Actions artifact. The site deploys via GitHub Pages from main / root.
