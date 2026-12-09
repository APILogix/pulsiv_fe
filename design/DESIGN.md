# LynkTrace design

The operational journal direction in [DESIGN.md](../DESIGN.md) governs the current redesign. Tokens
live in `src/styles/design-tokens.css`; `src/app/index.css` exposes their
Tailwind aliases. Theme boot and React use Light, Dark and System. The earlier
redesign's evidence is retained in [the previous review](../design-review/FINAL_REVIEW.md); it predates the operational journal changes. The statuses in the table describe those earlier surface records, not completion of a new review.

| Surface | Record | Status |
|---|---|---|
| Auth (sign in, register, recovery, second factor, invites) | [auth/DESIGN.md](auth/DESIGN.md) | Shipped |
| Dashboards (Home, Dashboards overview, ten role boards: departure-board ledger) | [dashboards/DESIGN.md](dashboards/DESIGN.md) | Redesigned |
| Observe (signal explorers, performance pages, event detail) | [observe/DESIGN.md](observe/DESIGN.md) | Shipped |
| Workspaces (projects list, project creation, every project tab) | [workspaces/DESIGN.md](workspaces/DESIGN.md) | Shipped |
| Organization (dashboard, team, SSO, SCIM, domains, security, audit, compliance, settings) | [organization/DESIGN.md](organization/DESIGN.md) | Shipped |
| Alerting (overview, incidents, events, rules, escalations, templates, silences, routing, metrics, dead letters) | [alerting/DESIGN.md](alerting/DESIGN.md) | Shipped |
## Shared foundations

- Theme: warm paper and graphite canvases with distinct readable inks in Light and Dark. System follows OS preference; a manual preference persists. The synchronous boot script resolves the theme before React. `prefers-contrast: more` strengthens either palette.
- Colour: `--brand` is product action, status roles describe state, and `--ai` identifies model output. Pair brand/AI/destructive fills with their dedicated foreground roles. Never use a bright dark-theme status text role as a solid button fill with white text.
- Type: self-hosted Public Sans for UI, JetBrains Mono for code and numeric readings. Type scale 11/12/13/14/16/26/30px; mobile titles 22px. Spacing 4/8/12/16/24/32/48/64px.
- Radius: 8px controls, 12px surfaces, 16px modals. Layers: sticky 10, navigation 30, overlay 100, popover 110, toast 120.
- Motion: transform/opacity only, 120–250ms, ease-out enter/ease-in exit, no looping decoration or spring overshoot. Reduced motion disables it. Workflow/data timing remains intact.
- States: content-shaped skeleton groups reserve geometry and wait 120ms before becoming visible; requests and ready content are immediate. Empty states give a next action. Errors show recovery first and diagnostics in a disclosure.
- Responsive: 44px hit areas; a focus-trapped mobile navigation drawer; complete mobile list cards or bounded tables with a sticky identity column. Keep all table fields available. Do not rely on document overflow being hidden to conceal clipped content.
- Scope: preserve live API wiring, routes, query/cache timing and mutations. Existing sample dashboards remain explicitly labeled. Older per-surface records describe their information hierarchy; this contract supersedes their historical palette/font/motion instructions.

## Adding a surface record

Create `design/<surface>/DESIGN.md` with: the mode (Persuade, Operate, Read, Experience), layout, primitives, per-page rules, and a "refuse" list. Link it in the table above.
