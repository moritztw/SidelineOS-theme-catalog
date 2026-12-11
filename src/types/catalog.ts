export type ColorScheme = 'light' | 'dark';

export type CardStyle = 'bordered' | 'elevated' | 'glass' | 'brutalist';
export type NavStyle = 'underline' | 'segmented' | 'minimal';
export type SidebarStyle = 'floating' | 'docked';
export type ButtonStyle = 'solid' | 'soft' | 'outline';
export type Density = 'compact' | 'comfortable' | 'spacious';
export type ShadowStyle = 'none' | 'subtle' | 'soft' | 'crisp' | 'hard';
export type MotionStyle = 'smooth' | 'snappy' | 'reduced';
export type BackdropType =
  | 'none'
  | 'radial-glow'
  | 'linear-gradient'
  | 'subtle-grid'
  | 'subtle-dots';

export type CoreFontPreset =
  | 'plus-jakarta-sans'
  | 'dm-sans'
  | 'manrope'
  | 'outfit'
  | 'bricolage-grotesque'
  | 'barlow-condensed'
  | 'public-sans'
  | 'fraunces'
  | 'lora'
  | 'jetbrains-mono'
  | 'ibm-plex-mono'
  | 'system-sans'
  | 'system-serif'
  | 'system-mono';

export interface ThemeTokensV2 {
  '--sl-color-scheme': ColorScheme;
  '--sl-bg-canvas': string;
  '--sl-bg-topbar': string;
  '--sl-bg-surface': string;
  '--sl-bg-elevated': string;
  '--sl-bg-hover': string;
  '--sl-bg-active': string;
  '--sl-bg-overlay': string;
  '--sl-border': string;
  '--sl-border-strong': string;
  '--sl-text-heading': string;
  '--sl-text-primary': string;
  '--sl-text-muted': string;
  '--sl-text-subtle': string;
  '--sl-accent': string;
  '--sl-accent-hover': string;
  '--sl-accent-contrast': string;
  '--sl-accent-soft': string;
  '--sl-ring-focus': string;
  '--sl-danger': string;
  '--sl-danger-text': string;
  '--sl-success': string;
  '--sl-success-text': string;
  '--sl-warning': string;
  '--sl-warning-text': string;
  '--sl-info': string;
  '--sl-info-text': string;
  '--sl-radius-sm': string;
  '--sl-radius-md': string;
  '--sl-radius-lg': string;
  '--sl-border-width': string;
  '--sl-accent-bar-height': string;
  '--sl-backdrop-blur': string;
  '--sl-surface-opacity': string;
  '--sl-topbar-opacity': string;
  '--sl-font-weight-heading': string;
  '--sl-letter-spacing-body': string;
  '--sl-letter-spacing-heading': string;
}

export interface ThemeStyleConfig {
  cardStyle: CardStyle;
  navStyle: NavStyle;
  sidebarStyle: SidebarStyle;
  buttonStyle: ButtonStyle;
  density: Density;
  shadow: ShadowStyle;
  motion: MotionStyle;
}

export interface ThemeBackdropConfig {
  type: BackdropType;
  colorA?: string;
  colorB?: string;
  opacity?: number;
  scale?: number;
  angle?: number;
}

export interface ThemeTypographyConfig {
  display: CoreFontPreset;
  sans: CoreFontPreset;
  mono: CoreFontPreset;
}

export interface ThemePresetV2 {
  id: string;
  name: string;
  beschreibung: string;
  schemaVersion: 2;
  colorScheme: ColorScheme;
  overrideTeamAccent: boolean;
  tokens: ThemeTokensV2;
  style: ThemeStyleConfig;
  backdrop: ThemeBackdropConfig;
  typography: ThemeTypographyConfig;
}

export interface ManagedTheme {
  version: string;
  preset: ThemePresetV2;
}

export interface CatalogIndexEntry {
  id: string;
  name: string;
  beschreibung: string;
  colorScheme: ColorScheme;
  version: string;
  minThemeEngineVersion: 2;
  themePath: string;
  sha256: string;
}

export interface CatalogIndexV1 {
  schemaVersion: 1;
  generatedAt: string;
  themes: CatalogIndexEntry[];
}

export interface RepoSettings {
  owner: string;
  repoName: string;
  branch: string;
  license: string;
}

export interface ContrastCheckItem {
  id: string;
  label: string;
  fgToken: keyof ThemeTokensV2;
  bgToken: keyof ThemeTokensV2;
  fgHex: string;
  bgHex: string;
  ratio: number;
  minRequired: number;
  passed: boolean;
}

export interface ThemeValidationResult {
  valid: boolean;
  errors: string[];
  contrastChecks: ContrastCheckItem[];
  byteSize: number;
}

export interface CatalogValidationResult {
  valid: boolean;
  errors: string[];
  themeResults: Record<string, ThemeValidationResult>;
  catalogByteSize: number;
}

export interface GeneratedRepoFile {
  path: string;
  content: string;
  language: 'json' | 'javascript' | 'yaml' | 'markdown' | 'text';
  description: string;
  byteSize: number;
}
