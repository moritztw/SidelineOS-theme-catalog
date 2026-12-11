import type {
  BackdropType,
  ButtonStyle,
  CardStyle,
  CatalogIndexEntry,
  CatalogIndexV1,
  CatalogValidationResult,
  ContrastCheckItem,
  CoreFontPreset,
  Density,
  ManagedTheme,
  MotionStyle,
  NavStyle,
  ShadowStyle,
  SidebarStyle,
  ThemePresetV2,
  ThemeTokensV2,
  ThemeValidationResult,
} from '../types/catalog';

export const MAX_KATALOG_BYTES = 512 * 1024;
export const MAX_THEME_BYTES = 64 * 1024;
export const MAX_THEMES_PRO_KATALOG = 40;

export const THEME_SLUG_REGEX = /^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$/;
export const SEMVER_REGEX = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;
export const SHA256_REGEX = /^[a-f0-9]{64}$/;
export const HEX_REGEX = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;

export const ALLE_ERFORDERLICHEN_TOKENS_V2: Array<keyof ThemeTokensV2> = [
  '--sl-color-scheme',
  '--sl-bg-canvas',
  '--sl-bg-topbar',
  '--sl-bg-surface',
  '--sl-bg-elevated',
  '--sl-bg-hover',
  '--sl-bg-active',
  '--sl-bg-overlay',
  '--sl-border',
  '--sl-border-strong',
  '--sl-text-heading',
  '--sl-text-primary',
  '--sl-text-muted',
  '--sl-text-subtle',
  '--sl-accent',
  '--sl-accent-hover',
  '--sl-accent-contrast',
  '--sl-accent-soft',
  '--sl-ring-focus',
  '--sl-danger',
  '--sl-danger-text',
  '--sl-success',
  '--sl-success-text',
  '--sl-warning',
  '--sl-warning-text',
  '--sl-info',
  '--sl-info-text',
  '--sl-radius-sm',
  '--sl-radius-md',
  '--sl-radius-lg',
  '--sl-border-width',
  '--sl-accent-bar-height',
  '--sl-backdrop-blur',
  '--sl-surface-opacity',
  '--sl-topbar-opacity',
  '--sl-font-weight-heading',
  '--sl-letter-spacing-body',
  '--sl-letter-spacing-heading',
];

export const ERLAUBTE_TOKENS = new Set<string>(ALLE_ERFORDERLICHEN_TOKENS_V2);
export const ERLAUBTE_CARD_STYLES: CardStyle[] = ['bordered', 'elevated', 'glass', 'brutalist'];
export const ERLAUBTE_NAV_STYLES: NavStyle[] = ['underline', 'segmented', 'minimal'];
export const ERLAUBTE_SIDEBAR_STYLES: SidebarStyle[] = ['floating', 'docked'];
export const ERLAUBTE_BUTTON_STYLES: ButtonStyle[] = ['solid', 'soft', 'outline'];
export const ERLAUBTE_DENSITIES: Density[] = ['compact', 'comfortable', 'spacious'];
export const ERLAUBTE_SHADOWS: ShadowStyle[] = ['none', 'subtle', 'soft', 'crisp', 'hard'];
export const ERLAUBTE_MOTIONS: MotionStyle[] = ['smooth', 'snappy', 'reduced'];
export const ERLAUBTE_BACKDROPS: BackdropType[] = [
  'none',
  'radial-glow',
  'linear-gradient',
  'subtle-grid',
  'subtle-dots',
];
export const ERLAUBTE_BORDER_WIDTHS = ['0px', '1px', '1.5px', '2px'] as const;
export const ERLAUBTE_HEADING_WEIGHTS = ['500', '600', '700', '800'] as const;

export const ERLAUBTE_CORE_FONTS: CoreFontPreset[] = [
  'plus-jakarta-sans',
  'dm-sans',
  'manrope',
  'outfit',
  'bricolage-grotesque',
  'barlow-condensed',
  'public-sans',
  'fraunces',
  'lora',
  'jetbrains-mono',
  'ibm-plex-mono',
  'system-sans',
  'system-serif',
  'system-mono',
];

export const CORE_FONT_CSS_STACK: Record<CoreFontPreset, string> = {
  'plus-jakarta-sans': '"Plus Jakarta Sans", system-ui, sans-serif',
  'dm-sans': '"DM Sans", system-ui, sans-serif',
  manrope: '"Manrope", system-ui, sans-serif',
  outfit: '"Outfit", system-ui, sans-serif',
  'bricolage-grotesque': '"Bricolage Grotesque", system-ui, sans-serif',
  'barlow-condensed': '"Barlow Condensed", system-ui, sans-serif',
  'public-sans': '"Public Sans", system-ui, sans-serif',
  fraunces: '"Fraunces", Georgia, serif',
  lora: '"Lora", Georgia, serif',
  'jetbrains-mono': '"JetBrains Mono", ui-monospace, monospace',
  'ibm-plex-mono': '"IBM Plex Mono", ui-monospace, monospace',
  'system-sans': 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  'system-serif': 'Georgia, Cambria, "Times New Roman", serif',
  'system-mono': 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
};

export function serializeJsonFile(data: unknown): string {
  return `${JSON.stringify(data, null, 2)}\n`;
}

export function utf8ByteLength(text: string): number {
  return new TextEncoder().encode(text).byteLength;
}

export async function sha256Hex(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function relativeLuminanz(hex: string): number {
  const clean = hex.replace('#', '');
  const expanded =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.slice(0, 6);
  const kanal = (idx: number) => {
    const v = Number.parseInt(expanded.slice(idx, idx + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * kanal(0) + 0.7152 * kanal(2) + 0.0722 * kanal(4);
}

export function kontrast(hexA: string, hexB: string): number {
  if (!HEX_REGEX.test(hexA) || !HEX_REGEX.test(hexB)) return 0;
  const l1 = relativeLuminanz(hexA);
  const l2 = relativeLuminanz(hexB);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function pruefePx(wert: string, min: number, max: number, label: string, fehler: string[]) {
  const m = /^(\d+(?:\.\d+)?)px$/.exec(String(wert));
  if (!m) {
    fehler.push(`${label}: Ungültiger px-Wert "${wert}"`);
    return;
  }
  const num = Number(m[1]);
  if (num < min || num > max) {
    fehler.push(`${label}: ${num}px außerhalb [${min}, ${max}]`);
  }
}

function pruefeEm(wert: string, min: number, max: number, label: string, fehler: string[]) {
  const m = /^(-?\d+(?:\.\d+)?)em$/.exec(String(wert));
  if (!m) {
    fehler.push(`${label}: Ungültiger em-Wert "${wert}"`);
    return;
  }
  const num = Number(m[1]);
  if (num < min || num > max) {
    fehler.push(`${label}: ${num}em außerhalb [${min}, ${max}]`);
  }
}

function pruefeOpacity(wert: string | number, min: number, max: number, label: string, fehler: string[]) {
  const num = Number(wert);
  if (!Number.isFinite(num) || num < min || num > max) {
    fehler.push(`${label}: ${wert} außerhalb [${min}, ${max}]`);
  }
}

export function validateThemePreset(preset: ThemePresetV2, version = '1.0.0'): ThemeValidationResult {
  const fehler: string[] = [];
  const contrastChecks: ContrastCheckItem[] = [];
  const p = `[${preset.id || 'unbekannt'}]`;
  const serialized = serializeJsonFile(preset);
  const byteSize = utf8ByteLength(serialized);

  if (byteSize > MAX_THEME_BYTES) {
    fehler.push(`${p}: Datei überschreitet ${MAX_THEME_BYTES} Bytes (${byteSize} Bytes).`);
  }
  if (!THEME_SLUG_REGEX.test(String(preset.id ?? ''))) {
    fehler.push(`${p}: Ungültige Theme-ID "${preset.id}" (nur Kleinbuchstaben, Ziffern, Bindestriche, 1–48 Zeichen).`);
  }
  if (!SEMVER_REGEX.test(String(version ?? ''))) {
    fehler.push(`${p}: Version "${version}" ist kein gültiges SemVer (z. B. 1.0.0).`);
  }
  if (preset.schemaVersion !== 2) {
    fehler.push(`${p}: schemaVersion muss 2 sein.`);
  }
  if (typeof preset.name !== 'string' || !preset.name.trim()) {
    fehler.push(`${p}: name fehlt.`);
  }
  if (typeof preset.beschreibung !== 'string' || !preset.beschreibung.trim()) {
    fehler.push(`${p}: beschreibung fehlt.`);
  }
  if (preset.colorScheme !== 'light' && preset.colorScheme !== 'dark') {
    fehler.push(`${p}: colorScheme muss "light" oder "dark" sein.`);
  }
  const rawRecord = preset as unknown as Record<string, unknown>;
  if (Object.hasOwn(rawRecord, 'customCss') || Object.hasOwn(rawRecord, 'fonts')) {
    fehler.push(`${p}: Externe Schrift-Dateien oder customCss sind nicht zulässig.`);
  }

  const tokens = preset.tokens;
  if (!tokens || typeof tokens !== 'object') {
    fehler.push(`${p}: tokens fehlt.`);
    return { valid: false, errors: fehler, contrastChecks, byteSize };
  }

  for (const token of ALLE_ERFORDERLICHEN_TOKENS_V2) {
    if (!Object.hasOwn(tokens, token)) {
      fehler.push(`${p}: Pflicht-Token "${token}" fehlt.`);
    }
  }

  for (const [token, wert] of Object.entries(tokens)) {
    if (!ERLAUBTE_TOKENS.has(token)) {
      fehler.push(`${p}: Unbekannter Token "${token}".`);
      continue;
    }
    if (token === '--sl-color-scheme') {
      if (wert !== preset.colorScheme) {
        fehler.push(`${p}: --sl-color-scheme ("${wert}") != colorScheme ("${preset.colorScheme}").`);
      }
    } else if (token === '--sl-radius-sm') {
      pruefePx(wert, 0, 16, `${p} ${token}`, fehler);
    } else if (token === '--sl-radius-md') {
      pruefePx(wert, 0, 20, `${p} ${token}`, fehler);
    } else if (token === '--sl-radius-lg') {
      pruefePx(wert, 0, 28, `${p} ${token}`, fehler);
    } else if (token === '--sl-accent-bar-height') {
      pruefePx(wert, 2, 4, `${p} ${token}`, fehler);
    } else if (token === '--sl-backdrop-blur') {
      pruefePx(wert, 0, 24, `${p} ${token}`, fehler);
    } else if (token === '--sl-border-width') {
      if (!(ERLAUBTE_BORDER_WIDTHS as readonly string[]).includes(wert)) {
        fehler.push(`${p}: Ungültige --sl-border-width "${wert}".`);
      }
    } else if (token === '--sl-surface-opacity' || token === '--sl-topbar-opacity') {
      pruefeOpacity(wert, 0.72, 1, `${p} ${token}`, fehler);
    } else if (token === '--sl-font-weight-heading') {
      if (!(ERLAUBTE_HEADING_WEIGHTS as readonly string[]).includes(wert)) {
        fehler.push(`${p}: Ungültiges --sl-font-weight-heading "${wert}".`);
      }
    } else if (token === '--sl-letter-spacing-body') {
      pruefeEm(wert, -0.02, 0.04, `${p} ${token}`, fehler);
    } else if (token === '--sl-letter-spacing-heading') {
      pruefeEm(wert, -0.04, 0.04, `${p} ${token}`, fehler);
    } else if (!HEX_REGEX.test(String(wert))) {
      fehler.push(`${p}: Ungültiger Hex-Wert für ${token}: "${wert}".`);
    }
  }

  const style = preset.style;
  if (!style || typeof style !== 'object') {
    fehler.push(`${p}: style fehlt.`);
  } else {
    if (!ERLAUBTE_CARD_STYLES.includes(style.cardStyle)) fehler.push(`${p}: Ungültiger cardStyle.`);
    if (!ERLAUBTE_NAV_STYLES.includes(style.navStyle)) fehler.push(`${p}: Ungültiger navStyle.`);
    if (!ERLAUBTE_SIDEBAR_STYLES.includes(style.sidebarStyle)) fehler.push(`${p}: Ungültiger sidebarStyle.`);
    if (!ERLAUBTE_BUTTON_STYLES.includes(style.buttonStyle)) fehler.push(`${p}: Ungültiger buttonStyle.`);
    if (!ERLAUBTE_DENSITIES.includes(style.density)) fehler.push(`${p}: Ungültige density.`);
    if (!ERLAUBTE_SHADOWS.includes(style.shadow)) fehler.push(`${p}: Ungültiger shadow.`);
    if (!ERLAUBTE_MOTIONS.includes(style.motion)) fehler.push(`${p}: Ungültige motion.`);
  }

  const backdrop = preset.backdrop;
  if (!backdrop || typeof backdrop !== 'object') {
    fehler.push(`${p}: backdrop fehlt.`);
  } else if (!ERLAUBTE_BACKDROPS.includes(backdrop.type)) {
    fehler.push(`${p}: Ungültiger backdrop.type "${backdrop.type}".`);
  } else if (backdrop.type !== 'none') {
    if (backdrop.colorA !== undefined && !HEX_REGEX.test(String(backdrop.colorA))) {
      fehler.push(`${p}: Ungültige backdrop.colorA.`);
    }
    if (backdrop.colorB !== undefined && !HEX_REGEX.test(String(backdrop.colorB))) {
      fehler.push(`${p}: Ungültige backdrop.colorB.`);
    }
    if (backdrop.opacity !== undefined) {
      pruefeOpacity(backdrop.opacity, 0.02, 0.25, `${p} backdrop.opacity`, fehler);
    }
    if (backdrop.scale !== undefined && (backdrop.scale < 16 || backdrop.scale > 64)) {
      fehler.push(`${p}: backdrop.scale außerhalb [16, 64].`);
    }
  }

  const typo = preset.typography;
  if (!typo || typeof typo !== 'object') {
    fehler.push(`${p}: typography fehlt.`);
  } else {
    for (const slot of ['display', 'sans', 'mono'] as const) {
      if (!ERLAUBTE_CORE_FONTS.includes(typo[slot])) {
        fehler.push(`${p}: Unbekanntes Core-Font-Preset "${typo[slot]}" für typography.${slot}.`);
      }
    }
  }

  // WCAG Contrast Checks — identical to validate-catalog.mjs
  const flaechenTokens: Array<{ token: keyof ThemeTokensV2; label: string }> = [
    { token: '--sl-bg-canvas', label: 'Canvas' },
    { token: '--sl-bg-surface', label: 'Surface' },
    { token: '--sl-bg-topbar', label: 'Topbar' },
    { token: '--sl-bg-elevated', label: 'Elevated' },
  ];

  const addContrast = (
    label: string,
    fgToken: keyof ThemeTokensV2,
    bgToken: keyof ThemeTokensV2,
    minRequired: number,
    errorMsg: string
  ) => {
    const fgHex = String(tokens[fgToken] ?? '');
    const bgHex = String(tokens[bgToken] ?? '');
    if (!HEX_REGEX.test(fgHex) || !HEX_REGEX.test(bgHex)) return;
    const ratio = kontrast(fgHex, bgHex);
    const passed = ratio >= minRequired;
    contrastChecks.push({
      id: `${fgToken}__${bgToken}`,
      label,
      fgToken,
      bgToken,
      fgHex,
      bgHex,
      ratio,
      minRequired,
      passed,
    });
    if (!passed) {
      fehler.push(errorMsg);
    }
  };

  for (const bg of flaechenTokens) {
    const bgVal = String(tokens[bg.token] ?? '');
    addContrast(
      `Heading auf ${bg.label}`,
      '--sl-text-heading',
      bg.token,
      7.0,
      `${p}: Heading-Kontrast auf ${bgVal} (${bg.label}) < 7.0:1.`
    );
    addContrast(
      `Primary auf ${bg.label}`,
      '--sl-text-primary',
      bg.token,
      7.0,
      `${p}: Primary-Kontrast auf ${bgVal} (${bg.label}) < 7.0:1.`
    );
    addContrast(
      `Muted auf ${bg.label}`,
      '--sl-text-muted',
      bg.token,
      4.5,
      `${p}: Muted-Kontrast auf ${bgVal} (${bg.label}) < 4.5:1.`
    );
    addContrast(
      `Subtle auf ${bg.label}`,
      '--sl-text-subtle',
      bg.token,
      4.5,
      `${p}: Subtle-Kontrast auf ${bgVal} (${bg.label}) < 4.5:1.`
    );
  }

  addContrast(
    'Accent-Contrast auf Accent',
    '--sl-accent-contrast',
    '--sl-accent',
    4.5,
    `${p}: Accent-Button-Kontrast < 4.5:1.`
  );
  addContrast(
    'Accent-Contrast auf Accent-Hover',
    '--sl-accent-contrast',
    '--sl-accent-hover',
    4.5,
    `${p}: Accent-Hover-Kontrast < 4.5:1.`
  );

  const statusTokens: Array<{ token: keyof ThemeTokensV2; label: string }> = [
    { token: '--sl-danger-text', label: 'Danger-Text' },
    { token: '--sl-success-text', label: 'Success-Text' },
    { token: '--sl-warning-text', label: 'Warning-Text' },
    { token: '--sl-info-text', label: 'Info-Text' },
  ];

  for (const st of statusTokens) {
    for (const bg of [
      { token: '--sl-bg-canvas' as const, label: 'Canvas' },
      { token: '--sl-bg-surface' as const, label: 'Surface' },
    ]) {
      const bgVal = String(tokens[bg.token] ?? '');
      addContrast(
        `${st.label} auf ${bg.label}`,
        st.token,
        bg.token,
        4.5,
        `${p}: ${st.token} auf ${bgVal} (${bg.label}) < 4.5:1.`
      );
    }
  }

  return {
    valid: fehler.length === 0,
    errors: fehler,
    contrastChecks,
    byteSize,
  };
}

export function validateCatalog(themes: ManagedTheme[], catalogJsonText: string): CatalogValidationResult {
  const errors: string[] = [];
  const themeResults: Record<string, ThemeValidationResult> = {};
  const catalogByteSize = utf8ByteLength(catalogJsonText);

  if (catalogByteSize > MAX_KATALOG_BYTES) {
    errors.push(`catalog.json überschreitet ${MAX_KATALOG_BYTES} Bytes.`);
  }
  if (themes.length > MAX_THEMES_PRO_KATALOG) {
    errors.push(`catalog.json: Maximal ${MAX_THEMES_PRO_KATALOG} Themes erlaubt (aktuell ${themes.length}).`);
  }

  const seenIds = new Set<string>();
  for (const item of themes) {
    const id = item.preset.id;
    if (seenIds.has(id)) {
      errors.push(`Doppelte Katalog-Theme-ID: "${id}"`);
    }
    seenIds.add(id);

    const result = validateThemePreset(item.preset, item.version);
    themeResults[id] = result;
    if (!result.valid) {
      errors.push(...result.errors);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    themeResults,
    catalogByteSize,
  };
}

export async function buildCatalogIndex(
  themes: ManagedTheme[],
  generatedAt: string
): Promise<CatalogIndexV1> {
  const entries: CatalogIndexEntry[] = await Promise.all(
    themes.map(async ({ preset, version }) => {
      const serialized = serializeJsonFile(preset);
      const hash = await sha256Hex(serialized);
      return {
        id: preset.id,
        name: preset.name,
        beschreibung: preset.beschreibung,
        colorScheme: preset.colorScheme,
        version,
        minThemeEngineVersion: 2,
        themePath: `themes/${preset.id}.json`,
        sha256: hash,
      };
    })
  );

  return {
    schemaVersion: 1,
    generatedAt,
    themes: entries,
  };
}

/**
 * Adjusts a hex color's lightness toward pure white or pure black until it
 * satisfies the required WCAG contrast ratio against all provided backgrounds.
 */
function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.slice(0, 6);
  return [
    Number.parseInt(full.slice(0, 2), 16),
    Number.parseInt(full.slice(2, 4), 16),
    Number.parseInt(full.slice(4, 6), 16),
  ];
}

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) =>
    Math.max(0, Math.min(255, Math.round(n)))
      .toString(16)
      .padStart(2, '0')
      .toUpperCase();
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function adjustColorForContrast(
  fgHex: string,
  backgrounds: string[],
  minRatio: number,
  targetLight: boolean
): string {
  if (!HEX_REGEX.test(fgHex)) return targetLight ? '#FFFFFF' : '#0F172A';
  const meetsAll = (candidate: string) =>
    backgrounds.every((bg) => !HEX_REGEX.test(bg) || kontrast(candidate, bg) >= minRatio);

  if (meetsAll(fgHex)) return fgHex;

  const [r0, g0, b0] = hexToRgb(fgHex);
  const target = targetLight ? 255 : 0;

  for (let step = 1; step <= 40; step++) {
    const t = step / 40;
    const candidate = rgbToHex(
      r0 + (target - r0) * t,
      g0 + (target - g0) * t,
      b0 + (target - b0) * t
    );
    if (meetsAll(candidate)) {
      return candidate;
    }
  }
  return targetLight ? '#FFFFFF' : '#000000';
}

export function autoFixThemeContrast(preset: ThemePresetV2): ThemePresetV2 {
  const tokens: ThemeTokensV2 = { ...preset.tokens };
  const isDark = preset.colorScheme === 'dark';
  const surfaces = [
    tokens['--sl-bg-canvas'],
    tokens['--sl-bg-surface'],
    tokens['--sl-bg-topbar'],
    tokens['--sl-bg-elevated'],
  ];
  const baseSurfaces = [tokens['--sl-bg-canvas'], tokens['--sl-bg-surface']];

  tokens['--sl-text-heading'] = adjustColorForContrast(tokens['--sl-text-heading'], surfaces, 7.1, isDark);
  tokens['--sl-text-primary'] = adjustColorForContrast(tokens['--sl-text-primary'], surfaces, 7.1, isDark);
  tokens['--sl-text-muted'] = adjustColorForContrast(tokens['--sl-text-muted'], surfaces, 4.6, isDark);
  tokens['--sl-text-subtle'] = adjustColorForContrast(tokens['--sl-text-subtle'], surfaces, 4.6, isDark);

  // Pick optimal white or dark contrast on accent
  const accentBgs = [tokens['--sl-accent'], tokens['--sl-accent-hover']];
  const whiteMin = Math.min(...accentBgs.map((bg) => kontrast('#FFFFFF', bg)));
  const darkMin = Math.min(...accentBgs.map((bg) => kontrast('#090D16', bg)));
  if (
    Math.min(...accentBgs.map((bg) => kontrast(tokens['--sl-accent-contrast'], bg))) < 4.5
  ) {
    if (whiteMin >= 4.5 || whiteMin >= darkMin) {
      tokens['--sl-accent-contrast'] = '#FFFFFF';
      if (whiteMin < 4.5) {
        tokens['--sl-accent'] = adjustColorForContrast(tokens['--sl-accent'], ['#FFFFFF'], 4.6, false);
        tokens['--sl-accent-hover'] = adjustColorForContrast(tokens['--sl-accent-hover'], ['#FFFFFF'], 4.6, false);
      }
    } else {
      tokens['--sl-accent-contrast'] = '#090D16';
      if (darkMin < 4.5) {
        tokens['--sl-accent'] = adjustColorForContrast(tokens['--sl-accent'], ['#090D16'], 4.6, true);
        tokens['--sl-accent-hover'] = adjustColorForContrast(tokens['--sl-accent-hover'], ['#090D16'], 4.6, true);
      }
    }
  }

  for (const statusToken of [
    '--sl-danger-text',
    '--sl-success-text',
    '--sl-warning-text',
    '--sl-info-text',
  ] as const) {
    tokens[statusToken] = adjustColorForContrast(tokens[statusToken], baseSurfaces, 4.6, isDark);
  }

  return {
    ...preset,
    tokens,
  };
}
