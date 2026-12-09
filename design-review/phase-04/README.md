# Step 4: motion

Branch: design/04-motion.

- Added a small shared policy for existing Framer elements: opacity and transform targets, 120–250ms tweens, ease-out entrances/ease-in exits, no loops, stagger or spring overshoot. Refs, events, presence and callbacks are forwarded. Reduced motion skips entrances, layout motion and interaction effects and uses zero-duration transitions.
- Removed particle canvases, animated counters, repeating logo effects and bootstrap decoration; retained the bootstrap visibility gate and actual workflow state/timing. Progress tracks use scaleX instead of width.
- Removed paint/layout properties from authored CSS keyframes and disabled decorative pulse/spin/bounce/flap utilities. Added explicit Radix data-state motion selectors after browser verification exposed the older selectors failing to animate.
- Converted remaining legacy workflow/status color classes to theme roles and fixed white text on the dark theme's pale brand fill.

Verification: 33 tests passed; typecheck-verified.log passed; lint-verified.json has zero errors (153 warnings at that run, including three subsequently removed harness-only warnings); build-final.log passed. browser-motion.json has six passing checks, including reduced-motion Framer navigation and actual drawer keyframes sampled in the browser frame. Initial failed probes and builds remain diagnostic history, not the final result. No dependency was added.
