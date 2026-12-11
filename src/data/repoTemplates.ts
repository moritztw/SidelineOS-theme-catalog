import type { ManagedTheme, RepoSettings, ThemePresetV2 } from '../types/catalog';
import { THEMEPACK_THEMES } from './themepackThemes';

export const DEFAULT_REPO_SETTINGS: RepoSettings = {
  owner: 'moritztw',
  repoName: 'SidelineOS-theme-catalog',
  branch: 'main',
  license: 'AGPL-3.0-only',
};

export const THEME_VORLAGE: ThemePresetV2 = {
  id: 'mein-katalog-theme',
  name: 'Mein Katalog-Theme (Hell)',
  beschreibung:
    'Vorlage für SidelineOS-theme-catalog (Theme Engine 2.0). Als themes/<id>.json speichern, in catalog.json eintragen und `node scripts/validate-catalog.mjs --update-hashes` ausführen.',
  schemaVersion: 2,
  colorScheme: 'light',
  overrideTeamAccent: false,
  tokens: {
    '--sl-color-scheme': 'light',
    '--sl-bg-canvas': '#F4F6F9',
    '--sl-bg-topbar': '#E9EEF5',
    '--sl-bg-surface': '#FFFFFF',
    '--sl-bg-elevated': '#E2E8F0',
    '--sl-bg-hover': '#EDF2F7',
    '--sl-bg-active': '#DCE5F0',
    '--sl-bg-overlay': '#FFFFFF',
    '--sl-border': '#CBD5E1',
    '--sl-border-strong': '#94A3B8',
    '--sl-text-heading': '#0F172A',
    '--sl-text-primary': '#1E293B',
    '--sl-text-muted': '#475569',
    '--sl-text-subtle': '#526071',
    '--sl-accent': '#2563EB',
    '--sl-accent-hover': '#1D4ED8',
    '--sl-accent-contrast': '#FFFFFF',
    '--sl-accent-soft': '#2563EB1F',
    '--sl-ring-focus': '#2563EB',
    '--sl-danger': '#DC2626',
    '--sl-danger-text': '#B91C1C',
    '--sl-success': '#16A34A',
    '--sl-success-text': '#15803D',
    '--sl-warning': '#D97706',
    '--sl-warning-text': '#92400E',
    '--sl-info': '#2563EB',
    '--sl-info-text': '#1D4ED8',
    '--sl-radius-sm': '6px',
    '--sl-radius-md': '8px',
    '--sl-radius-lg': '12px',
    '--sl-border-width': '1px',
    '--sl-accent-bar-height': '2px',
    '--sl-backdrop-blur': '8px',
    '--sl-surface-opacity': '1',
    '--sl-topbar-opacity': '0.94',
    '--sl-font-weight-heading': '600',
    '--sl-letter-spacing-body': '0.005em',
    '--sl-letter-spacing-heading': '-0.015em',
  },
  style: {
    cardStyle: 'elevated',
    navStyle: 'underline',
    sidebarStyle: 'docked',
    buttonStyle: 'solid',
    density: 'comfortable',
    shadow: 'subtle',
    motion: 'smooth',
  },
  backdrop: {
    type: 'none',
  },
  typography: {
    display: 'plus-jakarta-sans',
    sans: 'dm-sans',
    mono: 'jetbrains-mono',
  },
};

export const STARTER_THEMES: ManagedTheme[] = [
  {
    version: '1.0.0',
    preset: {
      id: 'nordic-frost',
      name: 'Nordic Frost (Hell)',
      beschreibung:
        'Kühles skandinavisches Eisblau mit transluzenten Glas-Karten, dezentem Radial-Glow und klarer Geometrie.',
      schemaVersion: 2,
      colorScheme: 'light',
      overrideTeamAccent: false,
      tokens: {
        '--sl-color-scheme': 'light',
        '--sl-bg-canvas': '#F2F7FB',
        '--sl-bg-topbar': '#E6EFF6',
        '--sl-bg-surface': '#FFFFFF',
        '--sl-bg-elevated': '#DDE8F1',
        '--sl-bg-hover': '#EBF2F8',
        '--sl-bg-active': '#D7E5F0',
        '--sl-bg-overlay': '#FFFFFF',
        '--sl-border': '#C5D6E5',
        '--sl-border-strong': '#8FA9C2',
        '--sl-text-heading': '#0B1929',
        '--sl-text-primary': '#162A40',
        '--sl-text-muted': '#3B5168',
        '--sl-text-subtle': '#445A71',
        '--sl-accent': '#0369A1',
        '--sl-accent-hover': '#075985',
        '--sl-accent-contrast': '#FFFFFF',
        '--sl-accent-soft': '#0369A11F',
        '--sl-ring-focus': '#0369A1',
        '--sl-danger': '#DC2626',
        '--sl-danger-text': '#B91C1C',
        '--sl-success': '#15803D',
        '--sl-success-text': '#166534',
        '--sl-warning': '#D97706',
        '--sl-warning-text': '#92400E',
        '--sl-info': '#0284C7',
        '--sl-info-text': '#075985',
        '--sl-radius-sm': '6px',
        '--sl-radius-md': '10px',
        '--sl-radius-lg': '16px',
        '--sl-border-width': '1px',
        '--sl-accent-bar-height': '2px',
        '--sl-backdrop-blur': '12px',
        '--sl-surface-opacity': '0.88',
        '--sl-topbar-opacity': '0.9',
        '--sl-font-weight-heading': '600',
        '--sl-letter-spacing-body': '0em',
        '--sl-letter-spacing-heading': '-0.02em',
      },
      style: {
        cardStyle: 'glass',
        navStyle: 'minimal',
        sidebarStyle: 'floating',
        buttonStyle: 'solid',
        density: 'comfortable',
        shadow: 'soft',
        motion: 'smooth',
      },
      backdrop: {
        type: 'radial-glow',
        colorA: '#0284C7',
        opacity: 0.08,
      },
      typography: {
        display: 'outfit',
        sans: 'plus-jakarta-sans',
        mono: 'jetbrains-mono',
      },
    },
  },
  {
    version: '1.0.0',
    preset: {
      id: 'sunset-clay',
      name: 'Sunset Clay (Hell)',
      beschreibung:
        'Warme Terrakotta- und Pergament-Oberfläche mit Lora-Serifen, weichen Buttons und dezenter Lichtstimmung.',
      schemaVersion: 2,
      colorScheme: 'light',
      overrideTeamAccent: false,
      tokens: {
        '--sl-color-scheme': 'light',
        '--sl-bg-canvas': '#FBF5F1',
        '--sl-bg-topbar': '#F4E9E1',
        '--sl-bg-surface': '#FFFFFF',
        '--sl-bg-elevated': '#EFE0D6',
        '--sl-bg-hover': '#F5EAE2',
        '--sl-bg-active': '#EAD6C9',
        '--sl-bg-overlay': '#FFFDFB',
        '--sl-border': '#DFC9BA',
        '--sl-border-strong': '#BA9B86',
        '--sl-text-heading': '#241612',
        '--sl-text-primary': '#36221C',
        '--sl-text-muted': '#594139',
        '--sl-text-subtle': '#61473F',
        '--sl-accent': '#C2410C',
        '--sl-accent-hover': '#9A3412',
        '--sl-accent-contrast': '#FFFFFF',
        '--sl-accent-soft': '#C2410C1F',
        '--sl-ring-focus': '#C2410C',
        '--sl-danger': '#DC2626',
        '--sl-danger-text': '#B91C1C',
        '--sl-success': '#15803D',
        '--sl-success-text': '#166534',
        '--sl-warning': '#B45309',
        '--sl-warning-text': '#92400E',
        '--sl-info': '#1D4ED8',
        '--sl-info-text': '#1E40AF',
        '--sl-radius-sm': '6px',
        '--sl-radius-md': '12px',
        '--sl-radius-lg': '18px',
        '--sl-border-width': '1px',
        '--sl-accent-bar-height': '2px',
        '--sl-backdrop-blur': '8px',
        '--sl-surface-opacity': '1',
        '--sl-topbar-opacity': '0.94',
        '--sl-font-weight-heading': '600',
        '--sl-letter-spacing-body': '0.005em',
        '--sl-letter-spacing-heading': '-0.01em',
      },
      style: {
        cardStyle: 'elevated',
        navStyle: 'segmented',
        sidebarStyle: 'floating',
        buttonStyle: 'soft',
        density: 'spacious',
        shadow: 'soft',
        motion: 'smooth',
      },
      backdrop: {
        type: 'linear-gradient',
        colorA: '#C2410C',
        colorB: '#D97706',
        opacity: 0.06,
        angle: 145,
      },
      typography: {
        display: 'lora',
        sans: 'manrope',
        mono: 'ibm-plex-mono',
      },
    },
  },
  {
    version: '1.0.0',
    preset: {
      id: 'forest-turf',
      name: 'Forest Turf (Dunkel)',
      beschreibung:
        'Tiefgrünes Flutlicht- und Rasen-Theme mit Smaragd-Akzenten und feinem Punktraster für Taktik-Sessions am Abend.',
      schemaVersion: 2,
      colorScheme: 'dark',
      overrideTeamAccent: false,
      tokens: {
        '--sl-color-scheme': 'dark',
        '--sl-bg-canvas': '#07120D',
        '--sl-bg-topbar': '#0B1B14',
        '--sl-bg-surface': '#10241B',
        '--sl-bg-elevated': '#183327',
        '--sl-bg-hover': '#152C22',
        '--sl-bg-active': '#1E3E30',
        '--sl-bg-overlay': '#12281E',
        '--sl-border': '#244738',
        '--sl-border-strong': '#396C56',
        '--sl-text-heading': '#F4FAF6',
        '--sl-text-primary': '#DCECE2',
        '--sl-text-muted': '#9BB9A8',
        '--sl-text-subtle': '#8FAE9C',
        '--sl-accent': '#10B981',
        '--sl-accent-hover': '#34D399',
        '--sl-accent-contrast': '#04140C',
        '--sl-accent-soft': '#10B98126',
        '--sl-ring-focus': '#10B981',
        '--sl-danger': '#EF4444',
        '--sl-danger-text': '#FCA5A5',
        '--sl-success': '#22C55E',
        '--sl-success-text': '#86EFAC',
        '--sl-warning': '#F59E0B',
        '--sl-warning-text': '#FDE68A',
        '--sl-info': '#38BDF8',
        '--sl-info-text': '#7DD3FC',
        '--sl-radius-sm': '4px',
        '--sl-radius-md': '8px',
        '--sl-radius-lg': '12px',
        '--sl-border-width': '1px',
        '--sl-accent-bar-height': '3px',
        '--sl-backdrop-blur': '8px',
        '--sl-surface-opacity': '1',
        '--sl-topbar-opacity': '0.94',
        '--sl-font-weight-heading': '700',
        '--sl-letter-spacing-body': '0.005em',
        '--sl-letter-spacing-heading': '-0.015em',
      },
      style: {
        cardStyle: 'bordered',
        navStyle: 'underline',
        sidebarStyle: 'docked',
        buttonStyle: 'solid',
        density: 'comfortable',
        shadow: 'subtle',
        motion: 'snappy',
      },
      backdrop: {
        type: 'subtle-dots',
        colorA: '#34D399',
        opacity: 0.09,
        scale: 28,
      },
      typography: {
        display: 'bricolage-grotesque',
        sans: 'dm-sans',
        mono: 'jetbrains-mono',
      },
    },
  },
  {
    version: '1.0.0',
    preset: {
      id: 'flutlicht-slate',
      name: 'Flutlicht Slate (Dunkel)',
      beschreibung:
        'Präzises Nacht-Taktik-Theme in kühlem Schiefergrau mit technischem Linienraster, Barlow-Condensed-Überschriften und hohem Kontrast.',
      schemaVersion: 2,
      colorScheme: 'dark',
      overrideTeamAccent: false,
      tokens: {
        '--sl-color-scheme': 'dark',
        '--sl-bg-canvas': '#090D16',
        '--sl-bg-topbar': '#0F1624',
        '--sl-bg-surface': '#131C2E',
        '--sl-bg-elevated': '#1C2840',
        '--sl-bg-hover': '#192438',
        '--sl-bg-active': '#23324E',
        '--sl-bg-overlay': '#151F33',
        '--sl-border': '#293A57',
        '--sl-border-strong': '#415980',
        '--sl-text-heading': '#F8FAFC',
        '--sl-text-primary': '#E2E8F0',
        '--sl-text-muted': '#A8B8CE',
        '--sl-text-subtle': '#99ABC4',
        '--sl-accent': '#38BDF8',
        '--sl-accent-hover': '#7DD3FC',
        '--sl-accent-contrast': '#07131E',
        '--sl-accent-soft': '#38BDF826',
        '--sl-ring-focus': '#38BDF8',
        '--sl-danger': '#F87171',
        '--sl-danger-text': '#FCA5A5',
        '--sl-success': '#4ADE80',
        '--sl-success-text': '#86EFAC',
        '--sl-warning': '#FBBF24',
        '--sl-warning-text': '#FDE68A',
        '--sl-info': '#60A5FA',
        '--sl-info-text': '#93C5FD',
        '--sl-radius-sm': '2px',
        '--sl-radius-md': '4px',
        '--sl-radius-lg': '8px',
        '--sl-border-width': '1px',
        '--sl-accent-bar-height': '3px',
        '--sl-backdrop-blur': '10px',
        '--sl-surface-opacity': '0.96',
        '--sl-topbar-opacity': '0.92',
        '--sl-font-weight-heading': '700',
        '--sl-letter-spacing-body': '0.005em',
        '--sl-letter-spacing-heading': '0.01em',
      },
      style: {
        cardStyle: 'bordered',
        navStyle: 'underline',
        sidebarStyle: 'docked',
        buttonStyle: 'solid',
        density: 'compact',
        shadow: 'crisp',
        motion: 'snappy',
      },
      backdrop: {
        type: 'subtle-grid',
        colorA: '#38BDF8',
        opacity: 0.06,
        scale: 32,
      },
      typography: {
        display: 'barlow-condensed',
        sans: 'public-sans',
        mono: 'ibm-plex-mono',
      },
    },
  },
  {
    version: '1.0.0',
    preset: {
      id: 'kreide-brutalist',
      name: 'Kreide Brutalist (Hell)',
      beschreibung:
        'Klares, kontrastreiches Spieltags-Papier mit 2px-Konturen, harten Schatten und markanter Fraunces-Typografie für den Außeneinsatz.',
      schemaVersion: 2,
      colorScheme: 'light',
      overrideTeamAccent: false,
      tokens: {
        '--sl-color-scheme': 'light',
        '--sl-bg-canvas': '#FAF9F5',
        '--sl-bg-topbar': '#F1EFE7',
        '--sl-bg-surface': '#FFFFFF',
        '--sl-bg-elevated': '#E8E5DA',
        '--sl-bg-hover': '#F3F1E8',
        '--sl-bg-active': '#E2DEC9',
        '--sl-bg-overlay': '#FFFFFF',
        '--sl-border': '#292524',
        '--sl-border-strong': '#0C0A09',
        '--sl-text-heading': '#0C0A09',
        '--sl-text-primary': '#1C1917',
        '--sl-text-muted': '#44403C',
        '--sl-text-subtle': '#524D48',
        '--sl-accent': '#1D4ED8',
        '--sl-accent-hover': '#1E40AF',
        '--sl-accent-contrast': '#FFFFFF',
        '--sl-accent-soft': '#1D4ED81A',
        '--sl-ring-focus': '#1D4ED8',
        '--sl-danger': '#B91C1C',
        '--sl-danger-text': '#991B1B',
        '--sl-success': '#15803D',
        '--sl-success-text': '#14532D',
        '--sl-warning': '#B45309',
        '--sl-warning-text': '#78350F',
        '--sl-info': '#0369A1',
        '--sl-info-text': '#0C4A6E',
        '--sl-radius-sm': '0px',
        '--sl-radius-md': '2px',
        '--sl-radius-lg': '4px',
        '--sl-border-width': '2px',
        '--sl-accent-bar-height': '4px',
        '--sl-backdrop-blur': '0px',
        '--sl-surface-opacity': '1',
        '--sl-topbar-opacity': '1',
        '--sl-font-weight-heading': '800',
        '--sl-letter-spacing-body': '0em',
        '--sl-letter-spacing-heading': '-0.025em',
      },
      style: {
        cardStyle: 'brutalist',
        navStyle: 'segmented',
        sidebarStyle: 'docked',
        buttonStyle: 'outline',
        density: 'comfortable',
        shadow: 'hard',
        motion: 'reduced',
      },
      backdrop: {
        type: 'none',
      },
      typography: {
        display: 'fraunces',
        sans: 'public-sans',
        mono: 'jetbrains-mono',
      },
    },
  },
  ...THEMEPACK_THEMES,
];

export const VALIDATE_CATALOG_MJS = `#!/usr/bin/env node
/**
 * Abhängigkeitsfreier Validator für SidelineOS-theme-catalog (schemaVersion: 1).
 *
 * Nutzung:
 *   node scripts/validate-catalog.mjs
 *   node scripts/validate-catalog.mjs --update-hashes
 */
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const CATALOG_PATH = path.join(ROOT_DIR, 'catalog.json');
const UPDATE_HASHES = process.argv.includes('--update-hashes');

const MAX_KATALOG_BYTES = 512 * 1024;
const MAX_THEME_BYTES = 64 * 1024;
const MAX_THEMES_PRO_KATALOG = 40;

const THEME_SLUG_REGEX = /^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$/;
const SEMVER_REGEX = /^\\d+\\.\\d+\\.\\d+(?:-[0-9A-Za-z.-]+)?$/;
const SHA256_REGEX = /^[a-f0-9]{64}$/;
const HEX_REGEX = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;

const ALLE_ERFORDERLICHEN_TOKENS_V2 = [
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

const ERLAUBTE_TOKENS = new Set(ALLE_ERFORDERLICHEN_TOKENS_V2);
const ERLAUBTE_CARD_STYLES = new Set(['bordered', 'elevated', 'glass', 'brutalist']);
const ERLAUBTE_NAV_STYLES = new Set(['underline', 'segmented', 'minimal']);
const ERLAUBTE_SIDEBAR_STYLES = new Set(['floating', 'docked']);
const ERLAUBTE_BUTTON_STYLES = new Set(['solid', 'soft', 'outline']);
const ERLAUBTE_DENSITIES = new Set(['compact', 'comfortable', 'spacious']);
const ERLAUBTE_SHADOWS = new Set(['none', 'subtle', 'soft', 'crisp', 'hard']);
const ERLAUBTE_MOTIONS = new Set(['smooth', 'snappy', 'reduced']);
const ERLAUBTE_BACKDROPS = new Set([
  'none',
  'radial-glow',
  'linear-gradient',
  'subtle-grid',
  'subtle-dots',
]);
const ERLAUBTE_BORDER_WIDTHS = new Set(['0px', '1px', '1.5px', '2px']);
const ERLAUBTE_HEADING_WEIGHTS = new Set(['500', '600', '700', '800']);
const ERLAUBTE_CORE_FONTS = new Set([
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
]);

function relativeLuminanz(hex) {
  const clean = hex.replace('#', '');
  const expanded =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.slice(0, 6);
  const kanal = (idx) => {
    const v = Number.parseInt(expanded.slice(idx, idx + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * kanal(0) + 0.7152 * kanal(2) + 0.0722 * kanal(4);
}

function kontrast(hexA, hexB) {
  const l1 = relativeLuminanz(hexA);
  const l2 = relativeLuminanz(hexB);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function pruefePx(wert, min, max, label, fehler) {
  const m = /^(\\d+(?:\\.\\d+)?)px$/.exec(String(wert));
  if (!m) {
    fehler.push(\`\${label}: Ungültiger px-Wert "\${wert}"\`);
    return;
  }
  const num = Number(m[1]);
  if (num < min || num > max) {
    fehler.push(\`\${label}: \${num}px außerhalb [\${min}, \${max}]\`);
  }
}

function pruefeEm(wert, min, max, label, fehler) {
  const m = /^(-?\\d+(?:\\.\\d+)?)em$/.exec(String(wert));
  if (!m) {
    fehler.push(\`\${label}: Ungültiger em-Wert "\${wert}"\`);
    return;
  }
  const num = Number(m[1]);
  if (num < min || num > max) {
    fehler.push(\`\${label}: \${num}em außerhalb [\${min}, \${max}]\`);
  }
}

function pruefeOpacity(wert, min, max, label, fehler) {
  const num = Number(wert);
  if (!Number.isFinite(num) || num < min || num > max) {
    fehler.push(\`\${label}: \${wert} außerhalb [\${min}, \${max}]\`);
  }
}

function pruefeRelativenPfad(relPfad) {
  if (typeof relPfad !== 'string' || !relPfad.trim()) return false;
  if (relPfad.startsWith('/') || relPfad.startsWith('\\\\')) return false;
  if (relPfad.includes('..') || relPfad.includes('\\\\') || relPfad.includes('://')) return false;
  if (!relPfad.startsWith('themes/') || !relPfad.endsWith('.json')) return false;
  return true;
}

function validiereThemeJson(preset, erwarteteId, fehler) {
  const p = \`[\${erwarteteId}]\`;
  if (!preset || typeof preset !== 'object' || Array.isArray(preset)) {
    fehler.push(\`\${p}: Theme-JSON muss ein Objekt sein.\`);
    return;
  }
  if (preset.id !== erwarteteId) {
    fehler.push(\`\${p}: preset.id ("\${preset.id}") stimmt nicht mit Katalog-ID überein.\`);
  }
  if (preset.schemaVersion !== 2) {
    fehler.push(\`\${p}: schemaVersion muss 2 sein.\`);
  }
  if (typeof preset.name !== 'string' || !preset.name.trim()) {
    fehler.push(\`\${p}: name fehlt.\`);
  }
  if (preset.colorScheme !== 'light' && preset.colorScheme !== 'dark') {
    fehler.push(\`\${p}: colorScheme muss "light" oder "dark" sein.\`);
  }
  if (Object.hasOwn(preset, 'customCss') || Object.hasOwn(preset, 'fonts')) {
    fehler.push(\`\${p}: Externe Schrift-Dateien oder customCss sind nicht zulässig.\`);
  }

  const tokens = preset.tokens;
  if (!tokens || typeof tokens !== 'object' || Array.isArray(tokens)) {
    fehler.push(\`\${p}: tokens fehlt.\`);
    return;
  }

  for (const token of ALLE_ERFORDERLICHEN_TOKENS_V2) {
    if (!Object.hasOwn(tokens, token)) {
      fehler.push(\`\${p}: Pflicht-Token "\${token}" fehlt.\`);
    }
  }

  for (const [token, wert] of Object.entries(tokens)) {
    if (!ERLAUBTE_TOKENS.has(token)) {
      fehler.push(\`\${p}: Unbekannter Token "\${token}".\`);
      continue;
    }
    if (token === '--sl-color-scheme') {
      if (wert !== preset.colorScheme) {
        fehler.push(\`\${p}: --sl-color-scheme ("\${wert}") != colorScheme ("\${preset.colorScheme}").\`);
      }
    } else if (token === '--sl-radius-sm') {
      pruefePx(wert, 0, 16, \`\${p} \${token}\`, fehler);
    } else if (token === '--sl-radius-md') {
      pruefePx(wert, 0, 20, \`\${p} \${token}\`, fehler);
    } else if (token === '--sl-radius-lg') {
      pruefePx(wert, 0, 28, \`\${p} \${token}\`, fehler);
    } else if (token === '--sl-accent-bar-height') {
      pruefePx(wert, 2, 4, \`\${p} \${token}\`, fehler);
    } else if (token === '--sl-backdrop-blur') {
      pruefePx(wert, 0, 24, \`\${p} \${token}\`, fehler);
    } else if (token === '--sl-border-width') {
      if (!ERLAUBTE_BORDER_WIDTHS.has(wert)) {
        fehler.push(\`\${p}: Ungültige --sl-border-width "\${wert}".\`);
      }
    } else if (token === '--sl-surface-opacity' || token === '--sl-topbar-opacity') {
      pruefeOpacity(wert, 0.72, 1, \`\${p} \${token}\`, fehler);
    } else if (token === '--sl-font-weight-heading') {
      if (!ERLAUBTE_HEADING_WEIGHTS.has(wert)) {
        fehler.push(\`\${p}: Ungültiges --sl-font-weight-heading "\${wert}".\`);
      }
    } else if (token === '--sl-letter-spacing-body') {
      pruefeEm(wert, -0.02, 0.04, \`\${p} \${token}\`, fehler);
    } else if (token === '--sl-letter-spacing-heading') {
      pruefeEm(wert, -0.04, 0.04, \`\${p} \${token}\`, fehler);
    } else if (!HEX_REGEX.test(String(wert))) {
      fehler.push(\`\${p}: Ungültiger Hex-Wert für \${token}: "\${wert}".\`);
    }
  }

  const style = preset.style;
  if (!style || typeof style !== 'object') {
    fehler.push(\`\${p}: style fehlt.\`);
  } else {
    if (!ERLAUBTE_CARD_STYLES.has(style.cardStyle)) fehler.push(\`\${p}: Ungültiger cardStyle.\`);
    if (!ERLAUBTE_NAV_STYLES.has(style.navStyle)) fehler.push(\`\${p}: Ungültiger navStyle.\`);
    if (!ERLAUBTE_SIDEBAR_STYLES.has(style.sidebarStyle)) fehler.push(\`\${p}: Ungültiger sidebarStyle.\`);
    if (!ERLAUBTE_BUTTON_STYLES.has(style.buttonStyle)) fehler.push(\`\${p}: Ungültiger buttonStyle.\`);
    if (!ERLAUBTE_DENSITIES.has(style.density)) fehler.push(\`\${p}: Ungültige density.\`);
    if (!ERLAUBTE_SHADOWS.has(style.shadow)) fehler.push(\`\${p}: Ungültiger shadow.\`);
    if (!ERLAUBTE_MOTIONS.has(style.motion)) fehler.push(\`\${p}: Ungültige motion.\`);
  }

  const backdrop = preset.backdrop;
  if (!backdrop || typeof backdrop !== 'object') {
    fehler.push(\`\${p}: backdrop fehlt.\`);
  } else if (!ERLAUBTE_BACKDROPS.has(backdrop.type)) {
    fehler.push(\`\${p}: Ungültiger backdrop.type "\${backdrop.type}".\`);
  } else if (backdrop.type !== 'none') {
    if (backdrop.colorA !== undefined && !HEX_REGEX.test(String(backdrop.colorA))) {
      fehler.push(\`\${p}: Ungültige backdrop.colorA.\`);
    }
    if (backdrop.colorB !== undefined && !HEX_REGEX.test(String(backdrop.colorB))) {
      fehler.push(\`\${p}: Ungültige backdrop.colorB.\`);
    }
    if (backdrop.opacity !== undefined) {
      pruefeOpacity(backdrop.opacity, 0.02, 0.25, \`\${p} backdrop.opacity\`, fehler);
    }
    if (backdrop.scale !== undefined && (backdrop.scale < 16 || backdrop.scale > 64)) {
      fehler.push(\`\${p}: backdrop.scale außerhalb [16, 64].\`);
    }
  }

  const typo = preset.typography;
  if (!typo || typeof typo !== 'object') {
    fehler.push(\`\${p}: typography fehlt.\`);
  } else {
    for (const slot of ['display', 'sans', 'mono']) {
      if (!ERLAUBTE_CORE_FONTS.has(typo[slot])) {
        fehler.push(\`\${p}: Unbekanntes Core-Font-Preset "\${typo[slot]}" für typography.\${slot}.\`);
      }
    }
  }

  // WCAG-Kontrastprüfungen
  const flaechen = [
    tokens['--sl-bg-canvas'],
    tokens['--sl-bg-surface'],
    tokens['--sl-bg-topbar'],
    tokens['--sl-bg-elevated'],
  ];
  if (flaechen.every((c) => HEX_REGEX.test(String(c)))) {
    for (const bg of flaechen) {
      if (HEX_REGEX.test(String(tokens['--sl-text-heading'])) && kontrast(tokens['--sl-text-heading'], bg) < 7.0) {
        fehler.push(\`\${p}: Heading-Kontrast auf \${bg} < 7.0:1.\`);
      }
      if (HEX_REGEX.test(String(tokens['--sl-text-primary'])) && kontrast(tokens['--sl-text-primary'], bg) < 7.0) {
        fehler.push(\`\${p}: Primary-Kontrast auf \${bg} < 7.0:1.\`);
      }
      if (HEX_REGEX.test(String(tokens['--sl-text-muted'])) && kontrast(tokens['--sl-text-muted'], bg) < 4.5) {
        fehler.push(\`\${p}: Muted-Kontrast auf \${bg} < 4.5:1.\`);
      }
      if (HEX_REGEX.test(String(tokens['--sl-text-subtle'])) && kontrast(tokens['--sl-text-subtle'], bg) < 4.5) {
        fehler.push(\`\${p}: Subtle-Kontrast auf \${bg} < 4.5:1.\`);
      }
    }
    if (
      HEX_REGEX.test(String(tokens['--sl-accent'])) &&
      HEX_REGEX.test(String(tokens['--sl-accent-contrast'])) &&
      kontrast(tokens['--sl-accent-contrast'], tokens['--sl-accent']) < 4.5
    ) {
      fehler.push(\`\${p}: Accent-Button-Kontrast < 4.5:1.\`);
    }
    if (
      HEX_REGEX.test(String(tokens['--sl-accent-hover'])) &&
      HEX_REGEX.test(String(tokens['--sl-accent-contrast'])) &&
      kontrast(tokens['--sl-accent-contrast'], tokens['--sl-accent-hover']) < 4.5
    ) {
      fehler.push(\`\${p}: Accent-Hover-Kontrast < 4.5:1.\`);
    }
    for (const statusToken of [
      '--sl-danger-text',
      '--sl-success-text',
      '--sl-warning-text',
      '--sl-info-text',
    ]) {
      for (const bg of [tokens['--sl-bg-canvas'], tokens['--sl-bg-surface']]) {
        if (HEX_REGEX.test(String(tokens[statusToken])) && kontrast(tokens[statusToken], bg) < 4.5) {
          fehler.push(\`\${p}: \${statusToken} auf \${bg} < 4.5:1.\`);
        }
      }
    }
  }
}

async function main() {
  const fehler = [];
  const rawBuf = await fs.readFile(CATALOG_PATH);
  if (rawBuf.byteLength > MAX_KATALOG_BYTES) {
    fehler.push(\`catalog.json überschreitet \${MAX_KATALOG_BYTES} Bytes.\`);
  }

  const katalog = JSON.parse(rawBuf.toString('utf8'));
  if (katalog.schemaVersion !== 1) {
    fehler.push(\`catalog.json: schemaVersion muss 1 sein (ist \${katalog.schemaVersion}).\`);
  }
  if (!Array.isArray(katalog.themes)) {
    fehler.push('catalog.json: themes muss ein Array sein.');
  } else if (katalog.themes.length > MAX_THEMES_PRO_KATALOG) {
    fehler.push(\`catalog.json: Maximal \${MAX_THEMES_PRO_KATALOG} Themes erlaubt.\`);
  }

  const geseheneIds = new Set();
  const referenzierteDateien = new Set();
  let hashesAktualisiert = 0;

  for (const eintrag of katalog.themes ?? []) {
    if (!THEME_SLUG_REGEX.test(String(eintrag.id ?? ''))) {
      fehler.push(\`Ungültige Katalog-Theme-ID: "\${eintrag.id}"\`);
      continue;
    }
    if (geseheneIds.has(eintrag.id)) {
      fehler.push(\`Doppelte Katalog-Theme-ID: "\${eintrag.id}"\`);
      continue;
    }
    geseheneIds.add(eintrag.id);

    if (typeof eintrag.name !== 'string' || !eintrag.name.trim()) {
      fehler.push(\`[\${eintrag.id}]: name fehlt in catalog.json.\`);
    }
    if (typeof eintrag.beschreibung !== 'string' || !eintrag.beschreibung.trim()) {
      fehler.push(\`[\${eintrag.id}]: beschreibung fehlt in catalog.json.\`);
    }
    if (eintrag.colorScheme !== 'light' && eintrag.colorScheme !== 'dark') {
      fehler.push(\`[\${eintrag.id}]: colorScheme muss "light" oder "dark" sein.\`);
    }
    if (!SEMVER_REGEX.test(String(eintrag.version ?? ''))) {
      fehler.push(\`[\${eintrag.id}]: version ("\${eintrag.version}") ist kein gültiges SemVer.\`);
    }
    if (eintrag.minThemeEngineVersion !== 2) {
      fehler.push(\`[\${eintrag.id}]: minThemeEngineVersion muss 2 sein.\`);
    }
    if (!pruefeRelativenPfad(eintrag.themePath)) {
      fehler.push(\`[\${eintrag.id}]: Ungültiger themePath "\${eintrag.themePath}".\`);
      continue;
    }
    if (eintrag.themePath !== \`themes/\${eintrag.id}.json\`) {
      fehler.push(
        \`[\${eintrag.id}]: themePath "\${eintrag.themePath}" muss exakt "themes/\${eintrag.id}.json" entsprechen.\`
      );
    }

    const vollPfad = path.resolve(ROOT_DIR, eintrag.themePath);
    if (!vollPfad.startsWith(path.join(ROOT_DIR, 'themes') + path.sep)) {
      fehler.push(\`[\${eintrag.id}]: Pfad-Traversal erkannt: "\${eintrag.themePath}".\`);
      continue;
    }
    referenzierteDateien.add(path.basename(vollPfad));

    let themeBuf;
    try {
      themeBuf = await fs.readFile(vollPfad);
    } catch {
      fehler.push(\`[\${eintrag.id}]: Theme-Datei nicht gefunden: \${eintrag.themePath}\`);
      continue;
    }

    if (themeBuf.byteLength > MAX_THEME_BYTES) {
      fehler.push(\`[\${eintrag.id}]: Datei überschreitet \${MAX_THEME_BYTES} Bytes.\`);
    }

    const berechnet = crypto.createHash('sha256').update(themeBuf).digest('hex');
    if (UPDATE_HASHES) {
      if (eintrag.sha256 !== berechnet) {
        eintrag.sha256 = berechnet;
        hashesAktualisiert += 1;
      }
    } else if (!SHA256_REGEX.test(String(eintrag.sha256 ?? ''))) {
      fehler.push(\`[\${eintrag.id}]: Ungültiges sha256-Format in catalog.json.\`);
    } else if (eintrag.sha256 !== berechnet) {
      fehler.push(
        \`[\${eintrag.id}]: SHA-256 stimmt nicht überein (catalog.json: \${eintrag.sha256}, Datei: \${berechnet}). Bitte \\\`node scripts/validate-catalog.mjs --update-hashes\\\` ausführen.\`
      );
    }

    let preset;
    try {
      preset = JSON.parse(themeBuf.toString('utf8'));
    } catch (err) {
      fehler.push(\`[\${eintrag.id}]: Ungültiges JSON: \${err instanceof Error ? err.message : String(err)}\`);
      continue;
    }

    if (preset.colorScheme !== eintrag.colorScheme) {
      fehler.push(\`[\${eintrag.id}]: colorScheme weicht zwischen catalog.json und Theme-Datei ab.\`);
    }
    if (preset.name !== eintrag.name) {
      fehler.push(\`[\${eintrag.id}]: name weicht zwischen catalog.json und Theme-Datei ab.\`);
    }

    validiereThemeJson(preset, eintrag.id, fehler);
  }

  // Prüfen, ob verwaiste Theme-Dateien in themes/ liegen
  const vorhandeneDateien = await fs.readdir(path.join(ROOT_DIR, 'themes'), { withFileTypes: true });
  for (const eintrag of vorhandeneDateien) {
    if (!eintrag.isFile()) continue;
    if (eintrag.name.startsWith('_')) continue;
    if (!eintrag.name.endsWith('.json')) {
      fehler.push(\`Unerwartete Datei in themes/: \${eintrag.name}\`);
      continue;
    }
    if (!referenzierteDateien.has(eintrag.name)) {
      fehler.push(\`Theme-Datei themes/\${eintrag.name} ist nicht in catalog.json registriert.\`);
    }
  }

  if (fehler.length > 0) {
    console.error(\`Katalog-Validierung fehlgeschlagen (\${fehler.length} Fehler):\`);
    for (const msg of fehler) {
      console.error(\`  - \${msg}\`);
    }
    process.exit(1);
  }

  if (UPDATE_HASHES && hashesAktualisiert > 0) {
    katalog.generatedAt = new Date().toISOString();
    await fs.writeFile(CATALOG_PATH, \`\${JSON.stringify(katalog, null, 2)}\\n\`, 'utf8');
    console.log(\`catalog.json aktualisiert: \${hashesAktualisiert} SHA-256-Hash(es) geschrieben.\`);
  }

  console.log(
    \`Katalog gültig: \${katalog.themes.length} Themes geprüft (Schema v\${katalog.schemaVersion}, Theme Engine 2.0, WCAG & SHA-256 OK).\`
  );
}

main().catch((err) => {
  console.error('Unerwarteter Fehler bei der Katalog-Validierung:', err);
  process.exit(1);
});
`;

export function buildValidateWorkflowYml(branch: string): string {
  return `name: Validate Theme Catalog

on:
  push:
    branches: [${branch}]
  pull_request:

jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - name: Repository auschecken
        uses: actions/checkout@v4
      - name: Node.js 22 einrichten
        uses: actions/setup-node@v4
        with:
          node-version: '22'
      - name: Theme-Katalog, Tokens, WCAG & SHA-256 prüfen
        run: node scripts/validate-catalog.mjs
`;
}

export const AI_HANDSHAKE_MD = `# AI Handshake — SidelineOS-theme-catalog

Kompakte Arbeitsgrundlage für Contributoren und KI-Assistenten beim Erweitern dieses statischen Theme-Katalogs.

## Zweck & Grenze

- Dieses Repository enthält **ausschließlich statische JSON-Dateien** für die SidelineOS Theme Engine 2.0 (\`schemaVersion: 2\`) plus ein abhängigkeitsfreies Validierungsskript (\`scripts/validate-catalog.mjs\`).
- Es gibt keinen Build-Schritt, keine \`node_modules\` und keinen ausführbaren Code in den Themes.
- Externe Schriftdateien, externe Bild-URLs oder \`customCss\` sind verboten. Nur die im SidelineOS-Core eingebauten Font-Presets (\`plus-jakarta-sans\`, \`dm-sans\`, \`manrope\`, \`outfit\`, \`bricolage-grotesque\`, \`barlow-condensed\`, \`public-sans\`, \`fraunces\`, \`lora\`, \`jetbrains-mono\`, \`ibm-plex-mono\`, \`system-sans\`, \`system-serif\`, \`system-mono\`) sind zulässig.

## Pflicht-Kontrakt (\`catalog.json\`)

- \`schemaVersion\`: immer \`1\`
- \`themes[]\`: maximal 40 Einträge, jeder mit:
  - \`id\`: eindeutiger Slug (\`^[a-z0-9](?:[a-z0-9-]{0,46}[a-z0-9])?$\`)
  - \`name\`, \`beschreibung\`, \`colorScheme\` (\`"light"\` | \`"dark"\`)
  - \`version\`: SemVer (z. B. \`"1.0.0"\`)
  - \`minThemeEngineVersion\`: \`2\`
  - \`themePath\`: exakt \`"themes/<id>.json"\` (kein \`..\`, keine absolute URL)
  - \`sha256\`: 64-stelliger Kleinbuchstaben-Hex-Hash der rohen UTF-8-Datei

## Pflicht-Qualität pro Theme (\`themes/<id>.json\`)

- Alle 38 \`--sl-*\`-Tokens vollständig und im zulässigen Wertebereich.
- WCAG-Kontraste:
  - \`--sl-text-heading\` & \`--sl-text-primary\` >= \`7.0:1\` gegen Canvas, Surface, Topbar und Elevated
  - \`--sl-text-muted\` & \`--sl-text-subtle\` >= \`4.5:1\` gegen Canvas, Surface, Topbar und Elevated
  - \`--sl-accent-contrast\` >= \`4.5:1\` gegen \`--sl-accent\` und \`--sl-accent-hover\`
  - Status-Textfarben (\`--sl-danger-text\`, \`--sl-success-text\`, \`--sl-warning-text\`, \`--sl-info-text\`) >= \`4.5:1\` gegen Canvas und Surface

## Vor jedem Commit / PR

\`\`\`bash
node scripts/validate-catalog.mjs --update-hashes
node scripts/validate-catalog.mjs
\`\`\`
`;

export function buildReadmeMd(settings: RepoSettings, themes: ManagedTheme[]): string {
  const rawUrl = `https://raw.githubusercontent.com/${settings.owner}/${settings.repoName}/${settings.branch}/catalog.json`;
  const themeLines = themes.map((t, index) => {
    const isLast = index === themes.length - 1;
    const branchChar = isLast ? '└──' : '├──';
    const schemeLabel = t.preset.colorScheme === 'light' ? 'Hell' : 'Dunkel';
    const fileLabel = `${t.preset.id}.json`;
    const pad = ' '.repeat(Math.max(1, 24 - fileLabel.length));
    return `│   ${branchChar} ${fileLabel}${pad}# ${schemeLabel} (${t.preset.style.cardStyle}, ${t.preset.typography.display})`;
  });

  return `# ${settings.repoName}

Offizielles, statisches Theme-Katalog-Repository für [SidelineOS-themepack](https://github.com/moritztw/SidelineOS-themepack) und **SidelineOS Theme Engine 2.0**.

Über dieses Repository werden neue Community- und Saison-Themes per HTTPS (\`catalog.json\`) bereitgestellt — ganz ohne neues Plugin-Release. Das ThemePack-Plugin prüft beim Synchronisieren automatisch ETag/HTTP 304, SHA-256-Prüfsummen, alle 38 \`--sl-*\`-Tokens, erlaubte Core-Schrift-Presets sowie strenge WCAG-Kontrastwerte.

## Live-Katalog-URL

\`\`\`text
${rawUrl}
\`\`\`

Diese URL ist in \`SidelineOS-themepack\` (\`>= 0.4.0\`) als Katalog-Quelle nutzbar und kann im System-Admin-Panel unter **\`/admin/system/theme-catalog\`** synchronisiert werden.

## Struktur

\`\`\`text
.
├── catalog.json                  # Katalog-Index (schemaVersion: 1) mit SHA-256-Prüfsummen
├── themes/
│   ├── _vorlage.json             # Vorlage für neue Theme-Engine-2.0-Themes
${themeLines.join('\n')}
├── scripts/
│   └── validate-catalog.mjs      # Abhängigkeitsfreier Validator (Node >= 20)
├── .github/workflows/
│   └── validate.yml              # CI-Prüfung für jeden Push & Pull Request
├── AI_HANDSHAKE.md               # Kompakte Konventionen für KI-Assistenten & Contributoren
└── LICENSE                       # ${settings.license}
\`\`\`

## Neues Theme einreichen

1. \`themes/_vorlage.json\` nach \`themes/<deine-theme-id>.json\` kopieren (Kleinbuchstaben, Ziffern, Bindestriche).
2. Alle 38 \`--sl-*\`-Tokens, \`style\`, \`backdrop\` und \`typography\` (nur integrierte Core-Font-Presets) anpassen.
3. Neuen Eintrag in \`catalog.json\` unter \`themes\` ergänzen (\`id\`, \`name\`, \`beschreibung\`, \`colorScheme\`, \`version\`, \`minThemeEngineVersion: 2\`, \`themePath\`, \`sha256\`).
4. Hashes automatisch berechnen und Katalog lokal prüfen:
   \`\`\`bash
   node scripts/validate-catalog.mjs --update-hashes
   node scripts/validate-catalog.mjs
   \`\`\`
5. Pull Request erstellen — der GitHub-Actions-Workflow \`Validate Theme Catalog\` prüft das Theme automatisch.

## Lizenz

${settings.license} (analog zu SidelineOS-Core und SidelineOS-themepack).
`;
}

export const LICENSE_TEXT = `GNU AFFERO GENERAL PUBLIC LICENSE
Version 3, 19 November 2007

SPDX-License-Identifier: AGPL-3.0-only

Copyright (C) 2026 SidelineOS-theme-catalog Contributors

This repository is licensed under the GNU Affero General Public License v3.0
only (AGPL-3.0-only), matching SidelineOS-Core and SidelineOS-themepack.

Full license text: https://www.gnu.org/licenses/agpl-3.0.txt
`;
