# Frontend redesign review

Completed implementation review for `pulsiv_fe`, approved on 18 November 2026. The marketing site and backend are outside this redesign. Start with the [before/after gallery](GALLERY.md).

## Phases

| Phase | Result | Commit / evidence |
|---|---|---|
| 1 — audit and review | Inventoried 389 TSX files, 212 route declarations and 211 page/page-local files; baseline captures/build collected; plan approved before implementation | [Plan](../DESIGN_PLAN.md), [inventory](UI_INVENTORY.md), [baseline](before/verification-summary.json) |
| 2 — foundation | Public Sans, semantic light/dark palettes, system/manual persistence before React, local fonts, contrast and tooling repairs | `f279ef5`, [checks](phase-02/README.md) |
| 3 — composition | Shared heading/panel/form/table recipes, presentation edits across 159 page/local files, mobile modal navigation and keyboard tabs | `6213873`, [checks](phase-03/README.md) |
| 4 — motion | Guarded transform/opacity tweens, reduced motion, no decorative loops/counters/particle canvases | `cbea7f3`, [checks](phase-04/README.md) |
| 5 — states | Reserved skeleton geometry and a 120ms visibility threshold; descriptive empty surfaces; recovery actions with collapsed technical diagnostics | `05fe066`, [checks](phase-05/README.md) |
| 6 — responsive | Mobile table cards, complete scrollable tables, 44px hit areas, responsive header, readable metrics, avatar contrast and focus restoration | `0862b65`, [census and checks](phase-06/README.md) |
| 7 — delivery | Scoped Tailwind scanning, direct motion imports, retired dead theme code, unique SVG paint IDs and updated design records | `design/07-performance`, [checks](phase-07/README.md) |

Each implementation phase has its own branch/commit. Saved earlier failed probes remain diagnostic history; the named verified reports identify the passing results. Existing generated `dist` changes were left outside these phase commits.

## Shipped design contract

The source of truth is [design-tokens.css](../src/styles/design-tokens.css). The runtime theme provider and synchronous [theme-init.js](../public/theme-init.js) share light/dark/system resolution; portals inherit the root theme. Manual choice survives reloads and OS changes, while System follows the OS. Legacy Mono/Indigo preferences migrate to Dark.

| Role | Light | Dark |
|---|---|---|
| Canvas / surface / raised / inset | `#f5f7fa` / `#ffffff` / `#edf1f6` / `#e0e6ee` | `#12171f` / `#1b2330` / `#242e3e` / `#303d50` |
| Main / secondary / muted ink | `#172333` / `#485b73` / `#50637b` | `#eef3fb` / `#bfcbde` / `#a5b5cd` |
| Brand / foreground | `#315fc5` / `#ffffff` | `#a6bfff` / `#17294d` |
| Destructive fill / foreground | `#b52d43` / `#ffffff` | `#b52d43` / `#ffffff` |

Status text/tints, AI text/tints, focus, input boundaries, chart series, modal overlays, provider artwork colors, photo scrims and shadows have separate semantic roles. A bright status text role is never substituted for a filled button's background. High-contrast preferences strengthen secondary inks/boundaries.

- Type: self-hosted Public Sans for UI; JetBrains Mono for code and numeric readings. Sizes: 11/12/13/14/16/26/30px; mobile titles 22px.
- Spacing: 4/8/12/16/24/32/48/64px. Radius: 8px controls, 12px surfaces, 16px modals.
- Layers: base 0, sticky 10, navigation 30, overlay 100, popover 110, toast 120. App header: 60px desktop, 104px mobile.
- Motion: 120–250ms bounded tweens; only opacity/transform, ease-out entrances/ease-in exits, no repeat or spring overshoot. Reduced motion skips transitions and decorative effects.
- Loading: group dimensions remain reserved before the 120ms skeleton visibility threshold; data requests and ready content are not delayed.
- Controls: 44px hit areas. Mobile dense lists become labeled cards; wider semantic tables retain all fields in a named scroll region with a sticky identity column.

New or substantially rebuilt shared surfaces include `DelayedLoading` / `useDelayedPending`, `EmptyStateView`, motion `policy` / guarded `elements`, `useMediaQuery`, the mobile navigation sheet, theme boot/runtime/provider, semantic tokens, card mode for `InfiniteTable`, and the error boundary's recovery/disclosure composition. Existing domain callbacks remain connected.

## Coverage and checks

The responsive census surveys 144 distinct route-component candidates at all four requested widths in both themes: **1,152 samples and 576 saved screenshots**. It unwraps transition components so standalone security, sessions and step-up screens are explicit. MFA/recovery forms receive isolated challenge fixtures. Existing legacy redirects remain redirects; missing-record pages remain intentional empty/error states.

The [census manifest](phase-06/browser-audit.json) records route, heading, resolved theme, document/main geometry, primary-control dimensions and errors. The [phase report](phase-06/README.md) describes its limits. Screenshots include dashboard, observation, alerts, AI, connector, project, organization, account, billing and auth families. Populated table selection/details/pagination and resize are checked separately.

No backend/API/business flow was replaced by sample data. Existing role-dashboard samples retain their visible Sample data label. Audit fixtures exist only in isolated Chromium sessions, including intercepted requests triggered by confirmation forms; no live account/provider/billing mutation was executed.

Lint has zero errors and 148 retained warnings; the final changed-file lint also passes. TypeScript and the production build pass. **36 unit tests pass across six suites.** There are 36 passing browser assertions: 8 theme, 6 motion, 4 loading/error, 10 navigation/touch/reflow and 8 populated-table checks. The separate production smoke pass contains 72 samples across 18 surfaces in both themes at 360/1440, with zero document/main overflow, wrong themes, undersized primary controls, hidden gates or unexpected boundaries. The final auth retakes verify the unique logo paint references visually. Token tests cover defined foreground/surface, status, fill, focus and avatar pairs. This is not a full WCAG certification or evidence for every possible customer content combination.

The [updated inventory](UI_INVENTORY.md#implementation-coverage) accounts for all 393 current TSX files, including test files, and distinguishes 143 direct route-target files from imported/conditional or source-only components. It does not label every indirect branch as independently mounted.

## Delivery measurements

| Same-method measurement | Before raw | After raw | Before gzip | After gzip |
|---|---:|---:|---:|---:|
| All emitted JS/CSS | 3,682,455 | 3,668,370 | 1,249,755 | 1,250,105 |
| HTML-referenced JS/CSS/preloads | 770,678 | 759,958 | 203,742 | 204,511 |
| HTML-referenced JS | 551,837 | 556,477 | 169,415 | 170,760 |
| Main CSS | 218,841 | 203,481 | 34,327 | 33,751 |

The final build has 279 JS/CSS files versus 277 before. Raw emitted code/styles decrease by 14,085 bytes; per-file gzip increases by 350 bytes (0.03%). HTML-referenced gzip increases by 769 bytes (0.38%); the responsive/theme behavior costs 1,345 compressed JS bytes while CSS saves 576 compressed bytes. This is effectively flat compressed delivery cost, not a claimed gzip reduction. See [delivery.json](phase-07/delivery.json).

The measurements count emitted files and document references consistently. They do not claim actual HTTP transfer totals, all transitive route imports or a Lighthouse score. Self-hosted fonts add 58,264 WOFF2 bytes outside JS/CSS; their license files are bundled. External font stylesheet requests were removed.

## Dependencies, scope and uncertainty

- Development-only Vitest 3.2.7 executes existing and added checks. React Hooks ESLint 5.2.0 preserves compatible lint rules with this repository's Zod/compiler tooling. No runtime UI/animation package was added.
- Requested skill packages are installed locally. The approved objective's frontend-design, React best-practices and official Impeccable guidance govern the implementation. Impeccable's engine download failed; its local documented/source workflow was used. Installation details are in the plan.
- Skill vendor copies and installer-created links remain available in the local frontend workspace; they are not bundled into the application or swept into implementation commits. Existing generated `dist` worktree changes were also kept outside the phase commits. Builds used the ignored review output directories.
- Request waterfalls were audited within the approved scope conflict: API endpoints, queries, cache keys, enabled conditions, polling and mutations stay unchanged. Query scheduling changes are deferred to a separately authorized backend/data-flow task.
- CSS viewport emulation, synthesized touch and the 200% reflow model do not establish physical-device gestures or real browser zoom behavior. Live SSO/WebAuthn/payment/email-token operations were not exercised. No production deployment or push was requested.
- User-configured environment colors remain configuration data. Official brand artwork and print styles remain explicit assets/media rather than application palette exceptions scattered through JSX.
- The census samples empty/missing-record and selected populated states; it does not exercise every permission, mutation, provider, customer payload or error branch. Source-only/indirect components must not be mistaken for independently mounted browser evidence.
