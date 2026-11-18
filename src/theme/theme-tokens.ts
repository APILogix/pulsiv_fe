/** CSS references for JS consumers. Palettes are owned by design-tokens.css. */
export type SentinelThemeName = 'light' | 'dark';
export const CHANNELS = {
  brand: 'the product - actions and navigation',
  truth: 'measured health - success, warning and danger',
  ai: 'model output - always distinct from measured telemetry',
} as const;
const tokenNames = ['bg', 'bg1', 'bg2', 'bg3', 'border', 'border2', 'text', 'text2', 'text3', 'brand', 'brandD', 'brandFg', 'brandBg', 'ai', 'aiD', 'aiFg', 'aiBg', 'green', 'greenD', 'greenBg', 'red', 'redD', 'redBg', 'amber', 'amberBg', 'blue', 'blueBg', 'violet', 'violetBg'];
const tokenReferences = Object.fromEntries(tokenNames.map(name => [name, cssVar(name)]));
/** Compatibility export. Resolve live values with readToken for canvas APIs. */
export const SENTINEL_TOKENS: Record<SentinelThemeName, Record<string,string>> = { light: tokenReferences, dark: tokenReferences };

/** `cssVar('brand') → 'var(--brand)'` — the preferred way to reference a token. */
export function cssVar(token: string): string {
  const kebab = token.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
  return `var(--${kebab})`;
}

/**
 * Resolve the live computed value of a token from the DOM. Use for canvas /
 * WebGL / libraries that cannot parse `var()`.
 */
export function readToken(token: string, fallback = ''): string {
  if (typeof window === 'undefined' || typeof document === 'undefined') return fallback;
  const kebab = token.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
  const value = getComputedStyle(document.documentElement).getPropertyValue(`--${kebab}`).trim();
  return value || fallback;
}

/** Multi-series charts draw in this fixed order (§2.7). */
export const CHART_SERIES = [
  'var(--brand)',
  'var(--ai)',
  'var(--green)',
  'var(--amber)',
  'var(--violet)',
  'var(--blue)',
] as const;

/** Forecast / prediction overlays are always AI-dark, dashed 4/4 (§2.7). */
export const FORECAST_STROKE = { stroke: 'var(--ai-d)', strokeDasharray: '4 4' } as const;

/** HTTP status → truth-channel colour (§2.5). */
export function statusColor(status: number): string {
  if (status >= 500) return 'var(--red)';
  if (status >= 400) return 'var(--amber)';
  if (status >= 300) return 'var(--blue)';
  return 'var(--green)';
}

/** HTTP method → badge tint + text (§2.6). */
export function methodTokens(method: string): { bg: string; fg: string } {
  switch (method.toUpperCase()) {
    case 'POST':
      return { bg: 'var(--green-bg)', fg: 'var(--green)' };
    case 'DELETE':
    case 'DEL':
      return { bg: 'var(--red-bg)', fg: 'var(--red)' };
    case 'PUT':
    case 'PATCH':
      return { bg: 'var(--amber-bg)', fg: 'var(--amber)' };
    default:
      return { bg: 'var(--blue-bg)', fg: 'var(--blue)' };
  }
}

/**
 * Token-backed palette. Every entry is a `var()` reference, so values follow the
 * active theme automatically — never hard-code a hex in a component.
 */
export const theme = {
  colors: {
    /* surfaces + text (§2.1) */
    background: 'var(--bg)',
    foreground: 'var(--text)',
    card: 'var(--bg1)',
    cardForeground: 'var(--text)',
    popover: 'var(--bg1)',
    popoverForeground: 'var(--text)',
    secondary: 'var(--bg2)',
    secondaryForeground: 'var(--text)',
    muted: 'var(--bg2)',
    mutedForeground: 'var(--text2)',
    accent: 'var(--bg3)',
    accentForeground: 'var(--text)',

    /* brand channel — indigo in Indigo, white in Mono (§2.3) */
    primary: 'var(--brand)',
    primaryForeground: 'var(--brand-fg)',
    brand: 'var(--brand)',
    brandD: 'var(--brand-d)',
    brandFg: 'var(--brand-fg)',
    brandBg: 'var(--brand-bg)',
    brandGlow: 'var(--brand-glow)',

    /* AI channel — cyan, identical in both themes (§2.4) */
    ai: 'var(--ai)',
    aiD: 'var(--ai-d)',
    aiFg: 'var(--ai-fg)',
    aiBg: 'var(--ai-bg)',

    /* truth channel (§2.2) */
    destructive: 'var(--red)',
    destructiveForeground: 'var(--danger-fg)',
    green: 'var(--green)',
    greenD: 'var(--green-d)',
    greenBg: 'var(--green-bg)',
    red: 'var(--red)',
    redD: 'var(--red-d)',
    redBg: 'var(--red-bg)',
    amber: 'var(--amber)',
    amberBg: 'var(--amber-bg)',
    blue: 'var(--blue)',
    blueBg: 'var(--blue-bg)',
    violet: 'var(--violet)',
    violetBg: 'var(--violet-bg)',
    get: 'var(--blue)',

    /* borders */
    border: 'var(--border)',
    input: 'var(--border2)',
    ring: 'var(--brand)',

    /* sidebar */
    sidebar: 'var(--bg1)',
    sidebarForeground: 'var(--text)',
    sidebarPrimary: 'var(--brand)',
    sidebarPrimaryForeground: 'var(--brand-fg)',
    sidebarAccent: 'var(--bg2)',
    sidebarAccentForeground: 'var(--text)',
    sidebarBorder: 'var(--border)',
    sidebarRing: 'var(--brand)',

    /* charts — series order per §2.7 */
    chart1: 'var(--brand)',
    chart2: 'var(--ai)',
    chart3: 'var(--green)',
    chart4: 'var(--amber)',
    chart5: 'var(--violet)',
    chart6: 'var(--blue)',
  },
  typography: {
    fontFamily: {
      display: 'var(--display)',
      sans: 'var(--sans)',
      mono: 'var(--mono)',
    },
    /* §4 type scale, in px */
    size: {
      heroH1: 56,
      sectionTitle: 36,
      pageTitle: 26,
      pageMetric: 26,
      cardTitle: 14,
      subHeading: 13,
      body: 14,
      ui: 12,
      monoData: 12,
      eyebrow: 12,
      micro: 11,
    },
  },
  /* §5 spacing — 4px base, surfaces breathe on multiples of 8 */
  spacing: {
    base: 4,
    pageApp: 24,
    pageMarketing: 48,
    focusRail: 'min(100% - 48px, 720px)',
    dataRail: 1400,
    cardPadding: 16,
    gridGap: 12,
  },
  layout: {
    topbarHeight: 60,
    sidebarWidth: 224,
    sidebarRail: 64,
    detailPanel: 400,
    rowHeight: 44,
    navItemHeight: 36,
  },
  radius: {
    sm: '4px',
    md: '5px',
    lg: '6px' /* --radius */,
    xl: '10px' /* --radius-lg */,
    pill: '100px',
  },
  shadows: {
    modal: 'var(--shadow-modal)',
    toast: 'var(--shadow-toast)',
    card: 'var(--shadow-card)',
  },
  motion: {
    fast: '120ms',
    base: '160ms',
    slow: '250ms',
    ease: 'ease-out',
  },
} as const;
