# Step 7: rendering and delivery

Branch: `design/07-performance`.

- Tailwind scans `src` explicitly, excluding installed skills, review fixtures and historical screenshots/build artifacts from utility generation. All application JSX remains in the scan. The HTML boot shell uses its own CSS rather than external Tailwind-only utilities.
- Eleven consumers import their motion bindings from owning modules instead of the aggregate export catalog. Bindings and component bodies stay unchanged; `import-migration.json` records the exact files. Existing lazy route, map, motion and profile chunk boundaries remain.
- Removed the unimported ten-theme catalog, its unlinked generated sheet and broken generator entry point. Searches found no live imports. They contributed maintenance/conflicting-palette cost; no runtime byte saving is attributed to removing unreachable code.
- Kept React Compiler and existing virtualization. No new memoization machinery, runtime dependency or query-scheduling change was introduced.
- Fixed duplicate SVG paint-server IDs across hidden/visible equal-sized logo instances. The regression check verifies unique IDs and local paint references.
- Updated product and per-family design records to the approved Light/Dark/System contract. The full file inventory separates direct browser evidence from indirect/static coverage.

## Scope-preserving performance audit

The router already lazy-loads feature pages and heavy motion/map code. The root uses the lightweight motion-preference context; the authenticated shell owns the motion provider. Replacing these boundaries speculatively would add risk without evidence of a benefit.

Project/org/auth scope resolution necessarily precedes scoped queries. Latency's overview, timeseries, distribution, endpoint and slow-request hooks are declared alongside each other; no sequential await was added. Request waterfalls remain audit-only because the approved plan freezes endpoints, query keys/enabled conditions, cache timing, polling and mutations. `runtime-contracts.json` compares all 27 changed API/query/service/store/infrastructure files plus six router/guard files against `434f234`: all 33 normalized emitted-runtime comparisons pass.

## Verification

- The final production build includes TypeScript and React Compiler, with saved output in `build.log`.
- `tests.log`, `lint.json` and `final-files-lint.log` record the final checks. Retained lint warnings are reported rather than suppressed.
- Eight theme checks, six motion checks, four loading/error checks, ten navigation/reflow/touch checks and eight populated-table checks pass: 36 browser assertions. These use isolated Chromium and fixture responses on the dev preview.
- `production/browser-audit.json` / `production-summary.json` separately smoke-test the actual production assets across representative families in both themes at desktop/mobile widths. The comprehensive four-width census is retained in Phase 6.
- `delivery.json` measures the fresh baseline and final build with the same emitted-file walk and gzipSync defaults. Raw bytes, compressed bytes and added self-hosted font cost are reported separately. Document references are not the full transitive request graph or actual HTTP transfer.

No performance score, full WCAG certification or live provider/payment/WebAuthn mutation success is inferred from these checks. See [the final review](../FINAL_REVIEW.md) for exact figures and remaining verification limits.
