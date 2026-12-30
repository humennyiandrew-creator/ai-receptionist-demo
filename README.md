# AI receptionist demo

A one-page example of how an AI receptionist answers a customer after closing time, collects the details and books a visit.

Live: https://humennyiandrew-creator.github.io/ai-receptionist-demo/

The conversation, business and customer are made up. Everything runs in the page: no AI model, no data collected. The working n8n version is in [n8n-ai-receptionist](https://github.com/humennyiandrew-creator/n8n-ai-receptionist).

## Options

- `?b=` dental, vet, beauty, barber, medspa, auto, cleaning, homeservices (default)
- `&lang=` en (default) or ua

Example: `?b=beauty&lang=ua`

## Test

`node --test test.mjs` (Node 24)
