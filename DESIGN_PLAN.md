# LynkTrace frontend redesign plan

**Status: approved and implemented on 18 November 2026. Steps 2–7 are verified. See [the final review](design-review/FINAL_REVIEW.md) for phase commits, measurements, screenshots and verification limits.**

This plan follows the objective in `C:/Users/vikas/.codex/attachments/4a7cf77e-8195-47b7-ab63-c2ff1ab19123/goal-objective.md`. It requires a complete visual/UX redesign, light and dark themes, subtle motion, responsive layouts and skeletons, while preserving business logic, API calls, routes and data flow. Its explicit instruction is: **“Write the plan to DESIGN_PLAN.md and STOP for my review before Step 2.”** The user approved this plan and its scope-conflict handling on 18 November 2026.

## 1. Scope and current worktree

- Application: `pulsiv_fe`, package name `lynktrace_fe`. `pulse` is the backend; `landingpahe` is a separate marketing project and is outside this application pass.
- Audit baseline: branch `entogrid-ui`, HEAD `434f234`, **plus current uncommitted changes**. This is not a clean-HEAD baseline.
- Earlier work in this chat already changed `src/theme/ThemeProvider.tsx`, `ThemeSwitcher.tsx`, `src/app/index.css`, `AppHeader/index.tsx`, `AppLayout.tsx`, `AuthLayout.tsx`, and added `src/styles/product-design.css`. These edits are unfinished and unapproved under the newly supplied workflow. They are retained for review, not treated as the finished design or automatically reverted.
- Existing `dist` changes from the earlier build are retained. The new audit build used `design-review/before/build` so it did not replace tracked `dist` again.
- This audit stage added skills, inventory/evidence and this plan. It did not make additional application-source edits, change endpoints, rearrange queries, change auth behavior, or write to a backend.
- `stageshow` remains installed from the earlier instruction. It is primarily a faux-product illustration kit; it is not the governing skill for this new implementation, and it is not imported into the live application.

## 2. Installed skills and application

| Skill | Installation, with non-interactive flags | Application to this work |
|---|---|---|
| Anthropic frontend-design | `npx --yes skills add anthropics/skills@frontend-design --agent codex --yes` | Deliberate product-specific hierarchy, typography, restraint and self-critique |
| Vercel React Best Practices | `npx --yes skills add vercel-labs/agent-skills@vercel-react-best-practices --agent codex --yes` | Preserve lazy routes, audit initial bundle, avoid unnecessary rendering and barrel leakage |
| Impeccable 4.9.2 | `npx --yes skills add pbakaus/impeccable --skill impeccable --agent codex --yes` | Operate-mode design: usable controls, legible states, mobile behavior, contrast and visual verification |

All three installed successfully in `.agents/skills/`; each installed `SKILL.md` was read in full. No runtime npm dependency was added. `skills-lock.json` records their sources. The official [Impeccable repository](https://github.com/pbakaus/impeccable) and its [skills registry listing](https://skills.sh/pbakaus/impeccable/impeccable) were checked before selecting it.

The Impeccable context launcher was attempted once and failed, exit 1:

```text
impeccable: could not download engine 0.1.25 from https://github.com/pbakaus/impeccable/releases/download/engine-v0.1.25/impeccable-windows-x64.exe; check network access and the release URL.
Engine 0.1.25 setup needs network access and write permission to "C:\Users\vikas\.impeccable\bin\0.1.25".
```

This is a launcher failure, not a skill-install failure. Following the skill's fallback, `PRODUCT.md`, `design/DESIGN.md`, representative sources and relevant playbooks were read directly. Engine-only detection, decision-page and audit-storage commands were not run; equivalent source evidence and browser captures are saved locally. No engine result is claimed.

## 3. Stack and exhaustive inventory

| Layer | Confirmed implementation |
|---|---|
| React | React/React DOM 19; production React Compiler through Babel |
| Build | Vite 6.4.3 installed; TypeScript project references, strict mode |
| Router | React Router 7, `createBrowserRouter`, public/protected route arrays, org-scoped routes and compatibility redirects |
| Styles | Tailwind CSS 4 via Vite; global CSS variables, arbitrary Tailwind values, `tw-animate-css` |
| Shared UI | Local Radix-based primitives, CVA, Lucide, Sonner; additional `shared/observe` and `shared/ui/sentinel` component families |
| Motion | Framer Motion plus CSS; motion preferences, route gates, skeleton overlays and workflow animations |
| State/data | Zustand, TanStack Query, Axios, React Hook Form and Zod; preserved throughout the redesign |
| Themes | New unfinished light/dark provider and CSS; older mono/indigo JS tokens and older generated multi-theme definitions remain |

**Every TSX file and its named component candidates is listed in [design-review/UI_INVENTORY.md](design-review/UI_INVENTORY.md).** It includes every route declaration with source location, plus loading/empty/error/theme reference flags. Counts:

- 560 TS/TSX/CSS source files scanned; 389 TSX files inventoried.
- 22 layout/shell files, including header subcomponents.
- 83 shared component/theme files.
- 211 page and page-local component files; this is not 211 distinct mounted pages.
- 73 feature component/provider/router files.
- 212 route declarations, including layouts, index routes, aliases and redirects; this is not 212 unique working screens.

Page families covered by the inventory: authentication/recovery/MFA/SSO/invites; onboarding; home and role dashboards/reports; services; observability explorers, details and runtime/performance views; projects and all project tabs/wizards; alerts/incidents/routing/escalations/delivery; AI; ingestion/connectors; organization/team/security/compliance; account/profile; billing; settings; error/loading/not-found surfaces. Existing page-local components are part of their family's pass, not excluded as “already tokenized.”

### Existing state infrastructure to retain and complete

| Concern | Current locations and gaps |
|---|---|
| Route loading | `shared/motion/LoadingBoundary.tsx`, `shared/skeletons/RouteSkeleton.tsx`; route-shaped overlays exist, but first fallback is immediate and no common short visibility threshold is implemented |
| Page/widget loading | `shared/skeletons/{pages,workspace,primitives}.tsx`, `AuthCardSkeleton.tsx`, `shared/observe/Skeletons.tsx`, `components/ui/skeleton.tsx`, `shared/ui/loading`; multiple conventions need consolidation |
| Empty states | `shared/components/EmptyState.tsx`, `shared/motion/AnimatedEmptyState.tsx`, table/card empty props, signal/section notes; CTA support exists but is optional and not consistently supplied |
| Error states | Route/app error boundaries, inline forms, query errors and toast handling; recovery actions exist, but dense diagnostics and page-specific failures need a coherent presentation |
| Theme | `theme/ThemeProvider.tsx`, `ThemeSwitcher.tsx`, `theme-tokens.ts`, `styles/product-design.css`, `app/index.css`; the boot document and toast still assume dark |

The inventory flags identify references, not proof that every state is usable or reachable. All source paths remain in the implementation checklist even when an initial screenshot is unavailable.

## 4. Audit findings

### Implementation integrity verdict: incomplete

There is a useful observability vocabulary and substantial shared infrastructure, but the worktree mixes a partial new palette, dark-only assumptions and multiple component/motion systems. A token recolor alone would not complete the requested redesign.

The following scores are a **provisional audit of the inspected source and sampled rendered screens**, not a full-app WCAG/performance certification:

| Dimension | Score / 4 | Main evidence |
|---|---:|---|
| Accessibility | 2 | Semantic controls and focus exist; failing color pairs and undersized controls remain |
| Performance | 2 | Lazy routes/vendor chunks exist; initial shared skeleton/icon cost and compiler lint failures remain |
| Theming | 2 | Light/dark content renders; first paint, toasts and legacy tokens are inconsistent |
| Responsive | 1 | Expanded desktop flyout consumes almost all of a 360px viewport |
| Integrity | 2 | Shared recipes exist but legacy documentation, literal values and duplicated systems conflict |
| Total | **9 / 20** | Significant work needed; no completed-redesign claim |

### Prioritized findings

| ID | Priority | Evidence / user impact | Proposed correction |
|---|---|---|---|
| A1 | P1 | `index.html:2,43` starts `data-theme="mono"`, dark color scheme and a literal dark boot splash. `ThemeProvider.tsx:41` applies the selected palette in an effect. A light preference cannot govern the document's first paint. | Small guarded pre-paint initializer sharing provider normalization/storage rules; tokenized boot CSS and browser theme color |
| A2 | P1 | `product-design.css` currently gives dark `--red` a light text color, but `button.tsx` destructive-solid and `shared/observe/form.tsx` danger actions put white text on that fill: **2.13:1**. Light `--text3` on `--bg2` is **4.40:1**. These token pairings fail normal-text AA. | Separate semantic foreground/fill/on-fill roles; validate real state pairings, including hover/disabled/error, in both themes |
| A3 | P1 | `AppDualSidebar.tsx:248` keeps a 248px flyout in the flex layout alongside the 64px rail. `observe-light-360.png` and settings captures show the content squeezed into the remaining space. The mobile menu only toggles that desktop flyout. Document overflow checks alone miss the clipping. | Mobile modal drawer for both navigation levels; no reserved desktop rail/flyout width on small screens; preserve every link and current route semantics |
| A4 | P1 | Header/theme controls use size-8; rail items size-10; `nav-classes.ts` uses h-7/h-8; table selection controls use size-4. These do not meet the objective's **44px** touch-target rule. Header controls visibly compete at 360px. | 44px minimum hit areas, compact context composition and drawer layout; inline-text links assessed separately from control targets |
| A5 | P1 | `npm run lint` fails. Source-only portion: **187 errors, 122 warnings across 60 error-bearing files**. Examples include conditional hooks in `AppErrorBoundary.tsx:258+`, compiler warnings/errors in AI/settings files, explicit-any debt and an unknown `react-hooks/exhaustive-deps` rule. | Establish a truthful lint baseline before Phase 2 can pass; fix safe presentation/tooling issues without suppressing substantive failures; separately flag any correction that crosses the no-business-logic boundary |
| A6 | P2 | Literal hex appears in **20 TSX files**: switch, notifications, auth/profile panels, environment badges, drawer, dashboard widgets and loading canvases among others. `theme-tokens.ts` still exports mono/indigo while the provider exports light/dark. Sonner uses `theme="dark"`. | One live semantic theme contract; replace UI literals with tokens; preserve official third-party artwork as assets instead of recoloring marks |
| A7 | P2 | `AppDualSidebar.tsx` animates width; `app/index.css:428` animates grid-template-rows; shimmers/chart paths animate paint properties; springs and 100ms/400ms presets exist in `motion/tokens.ts`; bootstrap has repeated orbit/pulse effects. | Replace with 120–250ms opacity/transform transitions; no bounce, decorative loops or layout-property animation |
| A8 | P2 | Route fallback appears immediately; widget loaders vary. Spinner-related source references occur in **60 files** (candidate count includes imports and action states, not 60 proven page spinners). Existing skeleton geometry is valuable but not a complete no-flash guarantee. | Short visibility threshold without delaying requests/content, dimension-matched skeletons, predictable loading announcements and reduced-motion states |
| A9 | P2 | UI/heading/measurement styles are distributed across arbitrary values, legacy display font, inline styles and several primitive families. Mobile home screenshot truncates metric context; table strategies vary. | Deliberate type/spacing scales, shared section/header/readout recipes, mobile cards or bounded scroll with sticky identity columns |
| A10 | P2 | Empty-state actions are optional; some explorer notes explain absence without a direct action. Error fallback contains advanced diagnostics by default. | Context-specific empty/error copy and next action, preserving existing callbacks; progressive disclosure for diagnostics |
| A11 | P2 | Fresh document-referenced JS is **551,837 bytes raw / 169,415 bytes gzip**; shared skeleton chunk is 75,928 bytes raw / 18,595 gzip. Motion/map are already separate. | Protect existing splitting, evaluate skeleton/barrel/icon graph and defer below-fold presentation; measure transitive network cost before claiming improvement |
| A12 | P2 | `package.json` has no unit-test script or Vitest dependency, but two test files import Vitest. “Tests pass” is currently unprovable. | Add an appropriate compatible development test runner for the existing tests, plus focused browser checks for the changed UI behaviors; do not invent a passing no-op test command |

Counts of literal colors are search candidates: some are legitimate artwork/canvas fallbacks or token definitions, not automatically defects. Token definitions themselves are allowed to contain hex. No claim is made that every skeleton or empty state is missing.

### Positive foundations

- Lazy public/protected pages, hover/focus prefetching and manual vendor chunks already exist.
- Query/state ownership and authentication contracts are centralized; the redesign can keep them intact.
- Route skeleton variants, virtualized lists, accessible loading announcements, reduced-motion context, sidebar `inert` and skip links already provide useful foundations.
- Existing dashboards label sample data. That labeling and the distinction between telemetry and model output must remain.

## 5. Proposed visual direction for review

**A reliability console whose hierarchy follows attention: what needs action, what changed, and the evidence beneath it.** Users may be on call at night or reading a laptop in daylight, so both themes must have complete, independently checked surface/ink palettes.

This is Operate-mode UI. The product-specific signature is a concise signal band above a service/event ledger, with clear state, time range and context. Tables remain useful evidence; settings remain readable forms; auth remains a focused task. Avoid making every page the same KPI-card grid or adding decorative telemetry.

### Proposed foundation, not yet implemented

- **Color:** cool paper canvas `#F5F7FA`, white surface `#FFFFFF`, ink `#172333`; dark canvas `#12171F`, raised surface `#1B2330`; a single cobalt primary `#315FC5`. Semantic success/warning/danger remain functional, not extra brand accents. Final values require paired contrast checks; these six swatches are direction, not a claim of validated tokens.
- **Type:** Public Sans for headings, UI and normal numeric readouts; existing JetBrains Mono only for code, trace IDs and aligned technical content. Public Sans is proposed for compact open letterforms and readable incident tables, not an oversized display face. Self-host licensed font files with a system fallback; no font npm dependency. Confirm files/license and font metrics during Phase 2.
- **Hierarchy:** page title 26/32 desktop and 22/28 mobile; section 16/24; body 14/20; secondary 12/18; technical microcopy no smaller than 11/16 where unavoidable. Tabular figures for metrics. Preserve sentence case and existing product vocabulary.
- **Space:** 4, 8, 12, 16, 24, 32, 48, 64px token scale. Main gutters 16px mobile, 24px tablet, 32px wide. Forms use a focus rail; operational views use the available data rail.
- **Shape/depth:** controls 8px, groups/panels 12px, modal 16px. Flat page sections for structure, surfaces for related tasks. Dark depth comes from surface steps; light depth uses restrained shadows.
- **Tokens:** semantic color roles (canvas/surface/raised/border/ink/muted/primary/on-primary/success/warning/danger/on-danger), spacing, type, radius, shadow, semantic z-index and motion tokens. Keep legacy aliases while migrating consumers; remove redundant definitions only after import/reference checks.
- **State color:** measured health, alert severity and model output remain distinguishable by text/icon as well as color. No invented metrics or inferred “healthy” state when data is unavailable.

### Layout options considered

1. **Recommended:** retain the recognizable desktop module rail plus one context sidebar; rebuild them in one visual language. On mobile combine both into one accessible modal drawer. Primary content is left aligned, with filters/actions near the question they affect.
2. Single expanded desktop sidebar: simpler chrome but changes current module/context navigation habits substantially.
3. Top-level tab navigation: saves lateral room but does not scale well to the existing module depth.

```text
Desktop                                      Mobile
rail | context | org / project   search       menu | context      account
     |         | title       actions         title + primary action
     |         | signal / time / state       signal / time / state
     |         | evidence ledger / detail    cards or bounded table
     |         |                             drawer overlays on demand
```

The remembered feature should be clear incident/service state and its supporting evidence, not a new illustration. Retain LynkTrace's real mark and all route destinations.

## 6. Phased execution after approval

Each phase gets a dedicated commit on the reviewed working branch (proposed subjects below). Isolate the earlier UI work explicitly before the foundation phase; do not stage unrelated user changes or generated `dist`. No phase advances with an unreported failed gate.

| Phase / proposed commit | Work and deliverables | Exit evidence |
|---|---|---|
| Prerequisite within Phase 2 | Resolve baseline lint/test tooling issues; distinguish source defects from vendored/generated discovery. Proposed dev-only Vitest dependency is to run the two existing Vitest suites, not add a second application framework. Verify compatibility before installation. If a required lint fix affects business behavior, stop and obtain a separate scope decision. | Real `lint`, `typecheck`, test and build commands; no blanket rule disabling or baseline whitelist presented as success |
| Step 2 — `design(02): establish theme and token system` | Consolidated variables/aliases, typography assets, light/dark/system selection, persisted manual choice and cross-tab behavior; first-paint boot alignment; token-backed portal/toast/chart consumers; contrast fixes | Reload in each preference, no-storage and system-change cases; no wrong-theme flash on cold load; paired contrast checks; phase gates |
| Step 3 — `design(03): redesign primitives and application pages` | Restyle button/input/select/textarea/switch/card/table/dialog/dropdown/popover/toast/tabs/badge, navbar/sidebar; migrate every inventory page family and page-local panel. Keep ARIA, keyboard, form wiring, data and routes. Hover/focus-visible/press/disabled/pending states for controls; field label/error relationships intact | Primitive state matrix, keyboard traversal, dialog/menu focus tests, all-family route review, complete inventory checklist; phase gates |
| Step 4 — `design(04): unify restrained motion` | One CSS-first motion grammar: 120/160/200/240ms, ease-out enter and ease-in exit; only opacity/transform. Route transitions do not block navigation; no spring overshoot, animated width/grid height, path drawing or ambient loops | Motion property/duration audit, overlay enter/exit and press feedback, reduced-motion screenshots and runtime checks; phase gates |
| Step 5 — `design(05): complete loading empty and error states` | Content-shaped skeletons for pages/tables/charts/forms, brief visibility threshold, immediate fast-response content, designed empty/error states with existing recovery/navigation callbacks; quiet action-pending state instead of replacing a whole page | Delayed/fast/empty/error fixture scenarios, layout geometry/CLS measurements, no spinner-only page loader, no lost focus or stale-content interactivity; phase gates |
| Step 6 — `design(06): complete responsive layouts` | Mobile drawer with focus trap/Escape/return focus, 44px control hit areas, compact header, readable metric groups, bounded tables with sticky identity column or mobile cards, charts and drawers/modals fit | 360/768/1024/1440px in both themes; document **and nested-content** bounds, open navigation, long content, zoom, keyboard and synthesized touch checks; phase gates |
| Step 7 — `design(07): verify rendering and delivery cost` | Apply Vercel rules to presentation imports/rendering: lazy heavy charts and below-fold UI, preserve route prefetching and query caches, avoid broad subscriptions and extra animation dependencies; compare production bundle/network measurements | Before/after same-command bundle report, route/overlay interaction checks, full screenshots and review, lint/typecheck/tests/build; final source-diff contract audit |

### Page-family order within Step 3

1. App/auth/settings shells and shared primitives, then auth/recovery/onboarding.
2. Home, dashboards/reports, services and Observe list/detail/performance screens.
3. Projects, settings/tabs, creation wizards, API keys/environments and remote config.
4. Alerts/incidents/events/rules/escalations/routes/templates/silences/delivery/dead letters.
5. AI and ingestion/connector flows.
6. Organization/team/security/compliance/account/profile, then billing/settings and utility/error/loading pages.

Maintain per-file status in `UI_INVENTORY.md`; shared-token inheritance alone does not mark a page reviewed. Every route family requires normal/loading/empty/error review where applicable. Actual backend data remains actual data; existing deterministic sample views remain labeled sample views.

## 7. Conflicts and decisions that must stay visible

| Conflict | Proposed handling |
|---|---|
| Old `PRODUCT.md` and `design/DESIGN.md` mandate dark-only and old fonts; objective mandates a new look with light/dark | The current objective takes precedence. Keep these old records as audit evidence; update shipped design documentation after the approved system is built. Do not treat stale sample-only/API statements as permission to alter current data sources. |
| Step 7 asks to remove request waterfalls; the scope explicitly forbids changing API calls/data flow | Audit and report query waterfalls, but keep endpoints, query keys/enabled conditions, ordering, polling and mutations unchanged. Optimize import/render waterfalls within this pass. Actual data-fetch scheduling changes require separate authorization. |
| All animation 120–250ms versus an ongoing shimmer | Proposed loading treatment: a single short 240ms opacity/transform sweep after the visibility threshold, then static geometry; reduced motion is fully static. Do not silently add long repeating animation. |
| Zero component hex versus official third-party artwork and canvas APIs | Colors in token/asset definitions are legitimate. Move UI styling to semantic variables; preserve original brand artwork as assets. Canvas reads live CSS variables with a documented token fallback. No literal UI palette scattered through components. |
| “Fix failures before moving on” versus existing lint and missing test infrastructure | Baseline is explicitly failing, not waived. Resolve safe presentation/tooling debt first. If a necessary fix changes business behavior, stop for a scope decision rather than shipping a fake green gate. |
| Clean initial screenshots versus unfinished prior changes | All new baseline captures are labeled current-worktree baseline; they include the earlier partial edits. They cannot be represented as screenshots of clean HEAD. |

## 8. Verification and evidence

### Baseline collected

- `npx tsc -b --pretty false`: **exit 0**, `design-review/before/typecheck.log`.
- `npm run build -- --outDir design-review/before/build`: **exit 0**, `design-review/before/build.log`.
- `npm run lint -- --format json --output-file design-review/before/lint.json`: **exit 1**. Entire scan: 2,096 errors / 125 warnings; `src` portion: 187 errors / 122 warnings. The broader scan also includes tooling and installed skill files; the source subset prevents blaming all failures on application code.
- Unit tests: **not run**; no executable test script/dependency is declared. Existing `bootstrap.test.ts` and trace helper tests import Vitest. This is an infrastructure gap, not a passing test result.
- Existing CDP browser harness reused for isolated synthetic auth state. No application auth/data logic modified and no real backend writes.
- Eight key surfaces captured in light/dark at desktop 1440 and mobile 360, with geometry sampling also at 768 and 1024: **64 samples and 32 saved screenshots**, no recorded JavaScript exceptions in these samples. `browser-audit.json` records resolved URL, heading, theme and bounds. Screenshots are `design-review/before/<page>-<theme>-<width>.png`. Captures wait for the route gate; a hidden heading alone is not treated as a ready screen.
- The settings path is **`/acme/admin/settings`**, confirmed from the router. An initial `/acme/settings/general` probe hit the intended not-found page; it was not reported as a missing feature and was replaced with captures of the actual settings route.

Browser coverage is a representative sample with fixture auth and mostly empty API responses, not real-backend end-to-end verification of every route, populated list or error branch. Sparse settings fixtures leave some optional values unspecified; for example, the screenshot's undefined session-timeout value is not classified as a proven production defect. Home's existing labeled sample data was preserved. CSS viewport emulation is not physical-device or touch-gesture evidence. Zero document overflow does not prove unclipped nested content: several 360px screens have a measured main-content width of only **48px**. Full completion requires the broader phase checklist below.

### Fresh baseline bundle (bytes, not guessed transfer sizes)

| Measurement | Raw | gzip |
|---|---:|---:|
| All 277 emitted JS/CSS files | 3,682,455 | 1,249,755 |
| Document-referenced JS + CSS/preloads | 770,678 | 203,742 |
| Document-referenced JS only | 551,837 | 169,415 |
| Main CSS | 218,841 | 34,327 |
| Motion vendor (separate chunk) | 127,494 | 41,886 |
| Map vendor (separate chunk) | 102,487 | 35,647 |

Source: `design-review/before/verification-summary.json`. Document references do not include all transitive runtime imports; per-file gzip sums are not actual compressed HTTP transfer totals. There is no “after” measurement until implementation is complete. Older `dist` measurements in `source-audit.json` have explicit old-artifact provenance and are not substituted for this fresh baseline.

### Gates after each implementation phase

1. Lint, TypeScript, applicable tests and production build all run with saved output and exit codes. Fix failures before moving on; never use a no-op test or broad lint suppression as evidence.
2. Visual diff at 360/768/1024/1440 in both themes, focused on affected families; save key desktop/mobile before/after screenshots under `design-review/`.
3. Check cold theme load, manual persistence, system preference, portals and failure of browser storage.
4. Check 4.5:1 normal text / 3:1 large text and required non-text contrast for actual interactive states, overlays, badges, focus and charts. Disabled exceptions must not be used to justify enabled-state failures.
5. Keyboard and touch: focus order, visible focus, drawer/dialog focus containment and restoration, Escape, tab/menu navigation, long labels, 200% zoom and 44px control hit areas.
6. Fast, delayed, empty and failed requests in the browser fixture layer; no production data changes. Verify skeleton geometry and short-threshold behavior without changing fetch timing.
7. Diff audit: route declarations, API modules, query keys/conditions, mutations, auth/store contracts and data transforms stay unchanged. Any incidental nonvisual change is flagged before acceptance.

No 95–100 Lighthouse score or full-route WCAG pass is claimed from source inspection or these sample screenshots. Use the existing CWV harness after verifying its route manifest against the actual inventory, with production assets and explicit fixture/live scope.

## 9. Final deliverables after implementation

- Phase-by-phase change and verification summary with commit references.
- Shipped token/theme/type/motion documentation and migrated component/page inventory.
- Before/after screenshots and theme/viewport/state matrix, with untested cases named.
- Before/after production bundle metrics using the same definitions and command; performance costs of any added font/assets noted.
- List of new/changed components and any approved development dependency, including why it was needed.
- Any behavior uncertainty, scope conflict or skipped work and its reason. All skipped requirements remain explicitly incomplete unless the user changes the scope.

**Review gate satisfied:** the user selected “Approve plan and start Step 2,” including the documented handling of scope conflicts. Phase checks remain mandatory; approval does not turn an incomplete or failed check into a pass.
