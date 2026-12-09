# Step 2: foundation

Branch: `design/02-foundation`. The overall redesign remains in progress; the component/page, motion, loading, responsive and performance phases are still required.

Implemented:

- One CSS token contract for the approved Public Sans/slate/cobalt direction, with spacing, type, radius, shadow, z-index and motion scales.
- Light/dark/system resolution shared by the document boot script and React provider, including legacy preference migration, manual persistence, OS changes, cross-tab changes and disabled-storage behavior.
- Self-hosted Public Sans and JetBrains Mono with bundled OFL licenses; removed external font stylesheets.
- Theme-aware toast configuration, status/brand surfaces, switches, profile warnings, environment badges, chart series, logo and canvas colors. Official Google marks moved intact to static assets. Printable recovery-code styles remain a dedicated light print medium.
- Separate destructive foreground/fill tokens; tested contrast for normal inks, status badges, button fills, input boundaries and focus.
- A working Vitest setup for the two existing suites and new theme/contrast checks.
- Real lint prerequisite repairs: correct source/tooling configuration, Rules of Hooks correction in the error fallback, and type-only response/cache/view contracts replacing explicit `any`. No blanket suppression or baseline whitelist was added.

Latest verification:

- `tests-verified.log`: 29 passing tests across four suites.
- `lint-palette.json`: zero errors; warnings are retained and reported (150 at this checkpoint).
- `typecheck-verified.log`: passed before the final presentation-only palette migration. The final production build also runs TypeScript.
- `browser-checks.json`: eight passing Chromium checks, including first paint with React blocked, real sibling-tab storage events and disabled storage.
- `runtime-contracts.json`: 33 API/query/service/store/route files compared by normalized emitted JavaScript against the audited baseline; no differences.
- `build-verified.log`: production build verification; use its terminal exit/result and current asset checks, not an earlier intermediate log.

Images: `boot-light-before-react.png`, `login-light-360.png`, `login-dark-360.png`, `login-dark-1440.png`. These establish the foundation, not completed page redesign or mobile navigation.

Known remaining work: the expanded mobile sidebar still requires its planned drawer replacement; page-level composition and all interaction states need the component pass; decorative/long motion and immediate skeleton fallback remain for their phases. The user-editable environment color field retains literal color examples and its existing configuration fallback because those values are configuration data, not hardcoded application chrome.

Dependency notes: Vitest 3.2.7 was added to execute the existing tests. React Hooks ESLint plugin 5.2.0 is used because the initially tried 7.1.1 resolved an incompatible `zod-validation-error/v4` import with this repository's compiler tooling. The compatible plugin preserves the intended lint rules without upgrading the application's Zod dependency.
