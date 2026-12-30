# Agency Reporting AI

[![CI](https://github.com/MaulineYoann/agency-reporting-ai/actions/workflows/ci.yml/badge.svg)](https://github.com/MaulineYoann/agency-reporting-ai/actions/workflows/ci.yml)

White-label monthly client reporting for web and marketing agencies.

**[Live demo](https://agency-reporting-ai.vercel.app)** — deployed demo with fictional data only.

![Agency Reporting AI dashboard](docs/screenshots/dashboard.png)

![Agency Reporting AI client report](docs/screenshots/client-report.png)

The agency sees every client report in one place, spots anomalies before the client does, reviews a draft commentary, edits it, and validates it before anything is sent. The point is simple: turn raw marketing numbers into a report a client can actually read, without spending hours rewriting the same explanations every month.

> **Honest demo:** all data in this MVP is fictional and clearly labelled. No real data source, no API key and no external AI are connected. The "AI commentary" in the product concept is, in this version, a **rule-based simulated draft** generated from the KPIs, and it always requires human validation.

## What you can see

- `/` — agency dashboard: portfolio overview, search, status filters, sorting, recent reports and anomalies across fictional clients.
- `/reports/[clientId]` — client report: KPIs compared with the previous month, objectives and progress, an accessible SVG time chart with a data table, explained anomalies, and an editable commentary draft with local validation.
- `/design-system` — living documentation of the tokens, primitives and patterns used in the product.

## Stack

- Next.js (App Router)
- React
- TypeScript (strict)
- Tailwind CSS 4
- Vitest + React Testing Library
- ESLint
- GitHub Actions CI

## Architecture

```text
src/
  app/                         Next.js routes
  design-system/
    tokens/                    Documented colours, radii, spacing
    primitives/                Button, Card, Badge, forms, Alert, Table…
    patterns/                  KpiCard, StatDelta, PageHeader
  features/
    reporting/
      domain/                  Types, metrics, anomalies, simulated commentary
      application/             Dashboard/report read use cases
      infrastructure/          Fictional demo data
      ui/                      Dashboard, report detail, chart, business badges
  lib/                         fr-FR formatting and utilities
  test/                        Testing Library setup
```

The domain layer is pure and testable: KPI variation, objective progress, anomaly detection and draft generation do not depend on React.

## Design system

CSS variables in `src/app/globals.css` define background, surface, ink, accent, success, warning and danger colours, small/medium/large/pill radii, restrained shadows and visible focus states. Primitives expose typed variants, business patterns are reusable, and the `/design-system` page documents components and their states.

Storybook is not installed yet; the `tokens / primitives / patterns` structure is ready for it.

## Run locally

Requirement: Node.js 24 or newer.

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Scripts

```bash
npm run dev        # development server
npm run build      # production build
npm run start      # production server after build
npm run typecheck  # strict TypeScript, no emit
npm run lint       # ESLint
npm test -- --run  # unit and integration tests, non-interactive
npm run test:watch # tests in watch mode
```

## Tests

Coverage includes KPI variation, objective progress, French formatting, spike/sharp-drop/missed-objective detection, honesty of the simulated draft, dashboard rendering and filtering, empty state, and report rendering with anomaly display, commentary editing and validation.

## Current limits

- Data is 100% fictional, hardcoded in `src/features/reporting/infrastructure/demo-data.ts`.
- No Google Analytics, Search Console, Meta, CRM or database connection.
- No real AI generation: the draft is produced by deterministic rules.
- Validation is local to the browser; no email, PDF or client link is sent.
- No authentication, roles, multi-agency support or billing.
- Demo deployed at https://agency-reporting-ai.vercel.app in this first version.

## Next steps

1. Connect a first real read-only data source, with explicit agency consent.
2. Add authentication and agency/client roles.
3. Generate a shareable report link and a PDF export.
4. Replace the rule-based draft with supervised AI generation, with guardrails: sourced figures, no invention, mandatory human validation.
5. Add Storybook and automated accessibility tests.
6. Deploy a public demo with clearly labelled fictional data.
