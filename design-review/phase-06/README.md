# Step 6: responsive layouts

Branch: `design/06-responsive`.

- Signal tables become complete, labeled cards below 768px, retaining selection, details, pagination and every field. Desktop virtualization stays in place. Populated fixture actions also verify that a surrounding form is never submitted.
- Wider project tables retain every column in a named keyboard-scroll region with a sticky identity column. Six standalone tables gained the same bounded region. The dependency graph retains readable dimensions inside its own scroll region; nodes have 44px targets and keyboard activation.
- Mobile chrome uses its actual 104px header height. Page headings wrap, metric captions stay readable, and odd metric groups span the remaining row. Inputs, checkboxes, radios and portal controls have 44px hit areas; password actions have reserved input space.
- Account appearance controls follow overview/profile content. Account avatars use tested semantic foreground/fill pairs. Drawer Escape and restoration work after keyboard, navigation and desktop resize.

## Evidence

`census-summary.json` and `browser-audit.json` record 1,152 samples: 144 distinct route-component candidates × both themes × 360/768/1024/1440 CSS pixels. There are 576 desktop/mobile screenshots. The final census records zero theme mismatches, page or main-region overflow, hidden route gates, undersized primary controls, unexpected error boundaries or runtime exceptions. Inline prose links are excluded from the primary-control hit-area check.

The route census unwraps `AnimatedRoute` so Home and the three standalone security/session/step-up pages are explicit candidates. MFA and recovery forms receive isolated challenge/history/query fixtures. Legacy project-creation and webhook routes retain their existing redirects; successful unlock also navigates to login. Unknown fixture IDs intentionally show missing-record states. This is not 144 populated authenticated user journeys. The intentional ErrorPreviewPage remains an error-workbench example. Latency and account/project DTO fixtures were corrected against source contracts rather than changing application behavior to fit an invalid fixture.

A nested Home-table probe found an absolutely positioned screen-reader label escaping the scroller's containing block. The scroll region now establishes a relative positioning context, retaining the label and real horizontal table access without leaking into the main region. Geometry is sampled together after the readiness/settling interval. A transient OneDrive manifest lock led to atomic manifest replacement with bounded retry in the audit harness.

`navigation-checks.json`: ten passing checks covering modal naming, 35 Tab steps, Escape/focus restoration, route-close, resize, synthesized touch, long headings and a 200% reflow model (1440 physical pixels represented by 720 CSS pixels at scale factor 2). The reflow model is not a physical-device/browser-zoom certification.

`table-checks.json`: eight passing checks with populated cards, all columns, selection, details, pagination, no form submission and selection preserved on desktop resize. `tests-final.log`: 35 tests pass. `lint-final.json`: zero errors, 148 retained warnings. `build-verified.log` runs TypeScript and production bundling after the final source fixes.

No live account, billing, provider or backend mutation was executed. CSS viewport emulation and synthesized touch do not establish real-device gesture behavior. No dependency was added.
