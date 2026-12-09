---
name: LynkTrace operational journal
description: An observability console for routine checks and incident response.
colors:
  light-canvas: "#f4f2ee"
  light-surface: "#fffefa"
  light-raised: "#efede7"
  light-inset: "#eae7df"
  light-border: "#dedbd3"
  light-ink: "#172333"
  light-brand: "#315fc5"
  light-brand-foreground: "#ffffff"
  dark-canvas: "#17191c"
  dark-surface: "#202327"
  dark-raised: "#292d32"
  dark-inset: "#343a41"
  dark-border: "#3b4148"
  dark-ink: "#eef3fb"
  dark-brand: "#a6bfff"
  dark-brand-foreground: "#17294d"
typography:
  body:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    lineHeight: 1.5
  title:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "26px"
    lineHeight: 1.23
  data:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
rounded:
  control: "8px"
  surface: "12px"
  modal: "16px"
spacing:
  1: "4px"
  2: "8px"
  3: "12px"
  4: "16px"
  6: "24px"
  8: "32px"
  12: "48px"
  16: "64px"
---

## Overview

Mode: Operate. Engineers use the console to understand health, evidence and next actions during routine work and incidents. The approved operational journal direction uses warm neutral surfaces, crisp section rules, typography-led measurements and restrained cobalt actions. The current implementation applies that direction through shared theme roles, navigation and headings, dashboard, project and AI readouts, observe panels, authentication headings and signal rows; individual surface records remain useful for domain-specific structure.

## Colors

`src/styles/design-tokens.css` is the runtime source of truth for Light and Dark; the frontmatter records its principal roles. Light uses a warm paper canvas and Dark a warm graphite canvas. System follows the OS and manual selection persists. Pair action fills with their dedicated foreground tokens, and use semantic status and AI roles for their meanings. `prefers-contrast: more` strengthens secondary inks and boundaries.

## Typography

Self-hosted Public Sans carries UI text; JetBrains Mono distinguishes measurements, code and identifiers. The common scale is 11, 12, 13, 14, 16, 26 and 30px; mobile titles use the existing 22px token. Dashboard journal headings can scale from 26 to 34px. Preserve readable line lengths and allow operational descriptions to wrap.

## Layout

The navigation spine is separated from the work area by a hairline, with a thin active marker. Page headings, readouts and observe panels use horizontal rules, with dense data rows below. AI overview places its tools in a ruled directory. Authentication forms align toward the top on narrow layouts, with the split layout centered on large screens. Project readout descriptions and segmented choices can wrap at narrow widths. The mobile drawer keeps its focus behavior; wide tables retain bounded horizontal scrolling and sticky identity cells, and supported signal lists use mobile cards. Do not hide content simply to eliminate page overflow.

## Elevation & Depth

Routine application cards, observe panels and surface panels use their borders without a shadow. Modal and popover layers retain the shadow tokens. Hierarchy comes from spacing, type, surface roles and rules rather than decorative depth.

## Shapes

Controls use an 8px radius, common surfaces 12px, and modals 16px. Dashboard, project and AI journal readout strips and shared observe panels use ruled edges; other existing surfaces retain their own component shapes. Interactive targets are at least 44px where the shared rules apply.

## Components

- Shared page headers provide a clear title and optional actions; project, observe and authentication headings receive journal rules where implemented.
- Dashboard, project and AI readouts present values in a ruled grid. AI tool links form a labeled directory. Signal descriptions wrap to preserve their meaning. Segmented controls wrap instead of clipping choices.
- Inputs, status chips, alerts, loading placeholders and recovery actions retain the semantic role pairs and interaction states defined by their components.
- Motion is limited to short opacity and transform transitions; reduced-motion preferences disable decorative motion. Existing workflow timing is unchanged.

## Do's and Don'ts

- Preserve routes, permissions, data sources and actions. Existing synthetic dashboard data stays visibly labeled.
- Use color to communicate meaning and keep AI output distinguishable from measured telemetry.
- Keep focus visible, support keyboard and touch access, and preserve accessible names and recovery actions.
- Do not obscure operational values, errors or loading states with decoration. Do not claim independent browser coverage for surfaces or states that were not tested.
