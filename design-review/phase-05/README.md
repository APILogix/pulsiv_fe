# Step 5: loading, empty and error states

Branch: design/05-states.

- Added a 120ms presentation threshold to route, authentication, table and AI loading groups. Their children mount immediately; no request, query timing, cache key or ready-content delay was introduced. Skeleton geometry remains reserved while hidden.
- Replaced the telemetry/investigation loading canvases with grouped content placeholders. Readout values reserve their space before showing loading blocks.
- Replaced decorative empty illustrations with quiet domain icons, descriptive copy and existing domain actions. Empty surfaces without an action offer Refresh view.
- Moved the error workbench and heuristic explanation behind a native disclosure. Recovery, reload, navigation, copy/export, tabs and shortcuts remain intact. Removed unsupported deployment/telemetry claims from the main recovery copy.

Validation: 33 tests passed; full lint.json has zero errors and 150 retained warnings; changed-lint.log has zero errors; typecheck-verified.log and build-verified.log passed. browser-states.json has four passing checks: reserved geometry, slow visibility, no flash for a 40ms load, and collapsed diagnostics. error-360.png plus refreshed project/incident captures show the state presentation.

The extra family preflight found a project-settings fixture missing required domain arrays; the census fixture was corrected against ProjectSettings. Its earlier error captures are diagnostic fixtures, not evidence of a live application regression. The final viewport census remains in Step 6. No dependency was added.
