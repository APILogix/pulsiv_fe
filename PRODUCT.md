# Product

<!-- impeccable:product-schema 1 -->

> Inferred from the repository and the first request; the user said "continue" to the confirmation round instead of correcting it. Facts marked (inferred) should be confirmed when convenient.

## Platform

web

## Users

- Primary (inferred): on-call and backend engineers who open LynkTrace during a shift or an incident to see whether their APIs are healthy, what broke, and where.
- Secondary (inferred): engineering leads and leadership reading the Executive, Release and Business dashboards to judge reliability, release quality, and product usage without digging into raw events.

## Product Purpose

LynkTrace is AI-powered API observability (page title: "LynkTrace — AI-powered API observability"). SDKs in each project send requests, errors, traces, spans, and metrics; LynkTrace turns them into dashboards, error groups, alerts, and automated workflows so teams find and fix API problems before customers notice. Success is a user knowing within seconds whether something needs their attention, and where to go next.

## Positioning

Observability with a model watching alongside the human (inferred): anomaly detection and suggested fixes appear inline, clearly marked as model output, next to the telemetry they explain.

## Operating Context

- Multi-tenant: organizations contain projects; routes are org-scoped (`/:orgSlug/...`).
- Surrounding workflows in the console: alerting (incidents, rules, escalations, silences), SSO/SCIM, billing, audit.
- Dashboards set: Home (`/dashboard`), Dashboards overview, and ten role dashboards: Executive, Performance, Errors, Geo, Traffic (realtime), Service map (tracing), Infrastructure, Security, Releases, Business. Scheduled reports live under Dashboards too.

## Capabilities and Constraints

- Stack: React 19, Vite, Tailwind v4, react-router 7, TanStack Query, zustand, hand-rolled SVG charts (no chart library).
- Preserve each page's existing data source: role-dashboard sample data stays visibly labeled; API-backed pages retain their real API/query contracts. The redesign does not authorize replacing live data with fixtures.
- Light, Dark and System themes with manual persistence and pre-React resolution. High-contrast preference strengthens either palette. Tokens live in `src/styles/design-tokens.css`; see `design/DESIGN.md`.
- Model output (`--ai`) is a distinct channel and must never be confused with measured telemetry.

## Brand Commitments

- Name: LynkTrace. The approved operational journal direction uses warm neutral surfaces, cobalt product actions, Public Sans UI and JetBrains Mono readings across both themes.

## Evidence on Hand

- Existing deterministic role-dashboard figures are synthetic and retain their visible "Sample data" marker. API-backed views are not represented as synthetic. Visual-review fixtures run only in isolated browser sessions and make no live backend writes.

## Product Principles

1. Attention first: every page answers "is anything wrong, and where" before anything else.
2. Numbers carry the page; colour means state, never decoration.
3. Model output is labelled and separable from measurement.
4. Each dashboard serves one role's question; no two pages should read the same.
