import React, { useState } from 'react';
import { Check, Sparkles, AlertTriangle } from 'lucide-react';
import {
  autoFixThemeContrast,
  ERLAUBTE_BACKDROPS,
  ERLAUBTE_BORDER_WIDTHS,
  ERLAUBTE_BUTTON_STYLES,
  ERLAUBTE_CARD_STYLES,
  ERLAUBTE_CORE_FONTS,
  ERLAUBTE_DENSITIES,
  ERLAUBTE_HEADING_WEIGHTS,
  ERLAUBTE_MOTIONS,
  ERLAUBTE_NAV_STYLES,
  ERLAUBTE_SHADOWS,
  ERLAUBTE_SIDEBAR_STYLES,
  HEX_REGEX,
} from '../lib/validator';
import type {
  BackdropType,
  CoreFontPreset,
  ManagedTheme,
  ThemePresetV2,
  ThemeTokensV2,
  ThemeValidationResult,
} from '../types/catalog';
import { ThemeLivePreview } from './ThemeLivePreview';

interface ThemeEditorProps {
  theme: ManagedTheme;
  validation: ThemeValidationResult;
  onChange: (updated: ManagedTheme) => void;
}

type EditorTab = 'meta' | 'colors' | 'geometry' | 'backdrop' | 'wcag';

const COLOR_GROUPS: Array<{
  title: string;
  description: string;
  tokens: Array<{ key: keyof ThemeTokensV2; label: string }>;
}> = [
  {
    title: 'Flächen & Ebenen',
    description: 'Canvas, Topbar, Karten und interaktive Zustände',
    tokens: [
      { key: '--sl-bg-canvas', label: 'Canvas-Hintergrund' },
      { key: '--sl-bg-topbar', label: 'Topbar / Sidebar' },
      { key: '--sl-bg-surface', label: 'Kartenfläche (Surface)' },
      { key: '--sl-bg-elevated', label: 'Hervorgehoben (Elevated)' },
      { key: '--sl-bg-hover', label: 'Hover-Fläche' },
      { key: '--sl-bg-active', label: 'Aktiv-Fläche' },
      { key: '--sl-bg-overlay', label: 'Overlay / Dialog' },
      { key: '--sl-border', label: 'Rahmen (Standard)' },
      { key: '--sl-border-strong', label: 'Rahmen (Stark)' },
    ],
  },
  {
    title: 'Typografie & Kontrast',
    description: 'Heading & Primary >= 7.0:1, Muted & Subtle >= 4.5:1 gegen alle 4 Hauptflächen',
    tokens: [
      { key: '--sl-text-heading', label: 'Überschrift (>= 7.0:1)' },
      { key: '--sl-text-primary', label: 'Fließtext (>= 7.0:1)' },
      { key: '--sl-text-muted', label: 'Sekundärtext (>= 4.5:1)' },
      { key: '--sl-text-subtle', label: 'Metadaten (>= 4.5:1)' },
    ],
  },
  {
    title: 'Akzent & Fokus',
    description: 'Accent-Contrast muss >= 4.5:1 gegen Accent und Accent-Hover erreichen',
    tokens: [
      { key: '--sl-accent', label: 'Primär-Akzent' },
      { key: '--sl-accent-hover', label: 'Akzent Hover' },
      { key: '--sl-accent-contrast', label: 'Text auf Akzent' },
      { key: '--sl-accent-soft', label: 'Akzent Soft (8-stellig Hex möglich)' },
      { key: '--sl-ring-focus', label: 'Fokus-Ring' },
    ],
  },
  {
    title: 'Semantische Statusfarben',
    description: 'Status-Textfarben müssen >= 4.5:1 gegen Canvas und Surface erreichen',
    tokens: [
      { key: '--sl-danger', label: 'Danger (Basis)' },
      { key: '--sl-danger-text', label: 'Danger Text (>= 4.5:1)' },
      { key: '--sl-success', label: 'Success (Basis)' },
      { key: '--sl-success-text', label: 'Success Text (>= 4.5:1)' },
      { key: '--sl-warning', label: 'Warning (Basis)' },
      { key: '--sl-warning-text', label: 'Warning Text (>= 4.5:1)' },
      { key: '--sl-info', label: 'Info (Basis)' },
      { key: '--sl-info-text', label: 'Info Text (>= 4.5:1)' },
    ],
  },
];

function toPickerHex(value: string): string {
  if (!HEX_REGEX.test(value)) return '#000000';
  const clean = value.replace('#', '');
  if (clean.length === 3) {
    return `#${clean
      .split('')
      .map((c) => c + c)
      .join('')}`;
  }
  return `#${clean.slice(0, 6)}`;
}

export const ThemeEditor: React.FC<ThemeEditorProps> = ({ theme, validation, onChange }) => {
  const [activeTab, setActiveTab] = useState<EditorTab>('colors');
  const { preset, version } = theme;

  const updatePreset = (patch: Partial<ThemePresetV2>) => {
    onChange({
      ...theme,
      preset: { ...preset, ...patch },
    });
  };

  const updateToken = <K extends keyof ThemeTokensV2>(key: K, value: ThemeTokensV2[K]) => {
    onChange({
      ...theme,
      preset: {
        ...preset,
        tokens: {
          ...preset.tokens,
          [key]: value,
        },
      },
    });
  };

  const updateColorScheme = (scheme: 'light' | 'dark') => {
    onChange({
      ...theme,
      preset: {
        ...preset,
        colorScheme: scheme,
        tokens: {
          ...preset.tokens,
          '--sl-color-scheme': scheme,
        },
      },
    });
  };

  const handleAutoFix = () => {
    const fixed = autoFixThemeContrast(preset);
    onChange({ ...theme, preset: fixed });
  };

  const failedContrastCount = validation.contrastChecks.filter((c) => !c.passed).length;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_430px] gap-6 items-start">
      {/* Left Editor Panel */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {/* Sub-navigation bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-slate-200 bg-slate-50/70">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 overflow-x-auto">
            {(
              [
                { id: 'meta', label: 'Metadaten' },
                { id: 'colors', label: 'Farben (26)' },
                { id: 'geometry', label: 'Geometrie & Stil' },
                { id: 'backdrop', label: 'Backdrop & Schrift' },
                {
                  id: 'wcag',
                  label:
                    failedContrastCount > 0
                      ? `WCAG-Prüfung (${failedContrastCount} offen)`
                      : 'WCAG-Prüfung',
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {failedContrastCount > 0 && (
            <button
              type="button"
              onClick={handleAutoFix}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg whitespace-nowrap shrink-0 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Kontraste automatisch korrigieren
            </button>
          )}
        </div>

        <div className="p-5">
          {activeTab === 'meta' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Theme-ID (Slug für themes/&lt;id&gt;.json)
                </label>
                <input
                  type="text"
                  value={preset.id}
                  onChange={(e) =>
                    updatePreset({
                      id: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''),
                    })
                  }
                  className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                  placeholder="z. b. stadion-nacht"
                />
                <p className="text-xs text-slate-500 mt-1">
                  Nur Kleinbuchstaben, Ziffern und Bindestriche (1–48 Zeichen).
                </p>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Version (SemVer in catalog.json)
                </label>
                <input
                  type="text"
                  value={version}
                  onChange={(e) => onChange({ ...theme, version: e.target.value.trim() })}
                  className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                  placeholder="1.0.0"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Anzeigename
                </label>
                <input
                  type="text"
                  value={preset.name}
                  onChange={(e) => updatePreset({ name: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Beschreibung
                </label>
                <textarea
                  rows={3}
                  value={preset.beschreibung}
                  onChange={(e) => updatePreset({ beschreibung: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Farbschema (colorScheme &amp; --sl-color-scheme)
                </label>
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 w-fit">
                  {(['light', 'dark'] as const).map((scheme) => (
                    <button
                      key={scheme}
                      type="button"
                      onClick={() => updateColorScheme(scheme)}
                      className={`px-4 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors ${
                        preset.colorScheme === scheme
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {scheme === 'light' ? 'Hell (light)' : 'Dunkel (dark)'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center pt-5">
                <label className="inline-flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preset.overrideTeamAccent}
                    onChange={(e) => updatePreset({ overrideTeamAccent: e.target.checked })}
                    className="w-4 h-4 rounded border-slate-300 text-sky-600 focus:ring-sky-600"
                  />
                  <span>Vereins-Akzentfarbe überschreiben (overrideTeamAccent)</span>
                </label>
              </div>
            </div>
          )}

          {activeTab === 'colors' && (
            <div className="flex flex-col gap-6">
              {COLOR_GROUPS.map((group, groupIdx) => (
                <section
                  key={group.title}
                  className={groupIdx > 0 ? 'pt-6 border-t border-slate-200' : ''}
                >
                  <div className="mb-3">
                    <h3 className="text-sm font-semibold text-slate-900">{group.title}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{group.description}</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {group.tokens.map(({ key, label }) => {
                      const val = String(preset.tokens[key]);
                      const isValidHex = HEX_REGEX.test(val);
                      return (
                        <div
                          key={key}
                          className={`p-2.5 rounded-lg border ${
                            isValidHex ? 'border-slate-200 bg-slate-50/40' : 'border-red-300 bg-red-50/40'
                          }`}
                        >
                          <div className="text-xs font-medium text-slate-800 truncate">{label}</div>
                          <div className="text-[11px] font-mono text-slate-500 truncate mb-2">
                            {key}
                          </div>
                          <div className="flex items-center gap-2">
                            <input
                              type="color"
                              aria-label={label}
                              value={toPickerHex(val)}
                              onChange={(e) => updateToken(key, e.target.value.toUpperCase() as never)}
                              className="w-8 h-8 rounded border border-slate-300 cursor-pointer shrink-0 bg-white p-0.5"
                            />
                            <input
                              type="text"
                              value={val}
                              onChange={(e) => updateToken(key, e.target.value as never)}
                              className="w-full min-w-0 px-2 py-1 text-xs font-mono bg-white border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-sky-600"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          )}

          {activeTab === 'geometry' && (
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-3">
                  Geometrie, Transparenz &amp; Typografie-Feinwerte
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {(
                    [
                      { key: '--sl-radius-sm', label: 'Radius SM (0–16px)', placeholder: '6px' },
                      { key: '--sl-radius-md', label: 'Radius MD (0–20px)', placeholder: '8px' },
                      { key: '--sl-radius-lg', label: 'Radius LG (0–28px)', placeholder: '12px' },
                      { key: '--sl-accent-bar-height', label: 'Accent-Bar (2–4px)', placeholder: '2px' },
                      { key: '--sl-backdrop-blur', label: 'Backdrop Blur (0–24px)', placeholder: '8px' },
                      { key: '--sl-surface-opacity', label: 'Surface Opacity (0.72–1)', placeholder: '1' },
                      { key: '--sl-topbar-opacity', label: 'Topbar Opacity (0.72–1)', placeholder: '0.94' },
                      { key: '--sl-letter-spacing-body', label: 'Tracking Body (-0.02..0.04em)', placeholder: '0.005em' },
                      { key: '--sl-letter-spacing-heading', label: 'Tracking Heading (-0.04..0.04em)', placeholder: '-0.015em' },
                    ] as const
                  ).map((item) => (
                    <div key={item.key}>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        {item.label}
                      </label>
                      <input
                        type="text"
                        value={preset.tokens[item.key]}
                        placeholder={item.placeholder}
                        onChange={(e) => updateToken(item.key, e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                      />
                    </div>
                  ))}

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Rahmenstärke (--sl-border-width)
                    </label>
                    <select
                      value={preset.tokens['--sl-border-width']}
                      onChange={(e) => updateToken('--sl-border-width', e.target.value)}
                      className="w-full px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                    >
                      {ERLAUBTE_BORDER_WIDTHS.map((w) => (
                        <option key={w} value={w}>
                          {w}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Heading Weight (--sl-font-weight-heading)
                    </label>
                    <select
                      value={preset.tokens['--sl-font-weight-heading']}
                      onChange={(e) => updateToken('--sl-font-weight-heading', e.target.value)}
                      className="w-full px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                    >
                      {ERLAUBTE_HEADING_WEIGHTS.map((w) => (
                        <option key={w} value={w}>
                          {w}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200">
                <h3 className="text-sm font-semibold text-slate-900 mb-3">
                  Komponenten-Stil (style)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {(
                    [
                      { key: 'cardStyle', label: 'Karten-Stil', options: ERLAUBTE_CARD_STYLES },
                      { key: 'navStyle', label: 'Navigations-Stil', options: ERLAUBTE_NAV_STYLES },
                      { key: 'sidebarStyle', label: 'Sidebar-Stil', options: ERLAUBTE_SIDEBAR_STYLES },
                      { key: 'buttonStyle', label: 'Button-Stil', options: ERLAUBTE_BUTTON_STYLES },
                      { key: 'density', label: 'Informationsdichte', options: ERLAUBTE_DENSITIES },
                      { key: 'shadow', label: 'Schatten', options: ERLAUBTE_SHADOWS },
                      { key: 'motion', label: 'Bewegung', options: ERLAUBTE_MOTIONS },
                    ] as const
                  ).map((field) => (
                    <div key={field.key}>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        {field.label}
                      </label>
                      <select
                        value={preset.style[field.key]}
                        onChange={(e) =>
                          updatePreset({
                            style: {
                              ...preset.style,
                              [field.key]: e.target.value,
                            },
                          })
                        }
                        className="w-full px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                      >
                        {field.options.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'backdrop' && (
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-1">
                  Hintergrund-Effekt (backdrop)
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  Erlaubte Typen: none, radial-glow, linear-gradient, subtle-grid, subtle-dots. Opacity zwischen 0.02 und 0.25, Scale zwischen 16 und 64.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Typ</label>
                    <select
                      value={preset.backdrop.type}
                      onChange={(e) => {
                        const nextType = e.target.value as BackdropType;
                        if (nextType === 'none') {
                          updatePreset({ backdrop: { type: 'none' } });
                        } else {
                          updatePreset({
                            backdrop: {
                              type: nextType,
                              colorA: preset.backdrop.colorA ?? preset.tokens['--sl-accent'],
                              ...(nextType === 'linear-gradient'
                                ? {
                                    colorB: preset.backdrop.colorB ?? preset.tokens['--sl-info'],
                                    angle: preset.backdrop.angle ?? 145,
                                  }
                                : {}),
                              opacity: preset.backdrop.opacity ?? 0.08,
                              ...(nextType === 'subtle-dots' || nextType === 'subtle-grid'
                                ? { scale: preset.backdrop.scale ?? 28 }
                                : {}),
                            },
                          });
                        }
                      }}
                      className="w-full px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                    >
                      {ERLAUBTE_BACKDROPS.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  {preset.backdrop.type !== 'none' && (
                    <>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">
                          colorA
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={toPickerHex(preset.backdrop.colorA ?? '#0284C7')}
                            onChange={(e) =>
                              updatePreset({
                                backdrop: {
                                  ...preset.backdrop,
                                  colorA: e.target.value.toUpperCase(),
                                },
                              })
                            }
                            className="w-8 h-8 rounded border border-slate-300 p-0.5 bg-white shrink-0"
                          />
                          <input
                            type="text"
                            value={preset.backdrop.colorA ?? ''}
                            onChange={(e) =>
                              updatePreset({
                                backdrop: { ...preset.backdrop, colorA: e.target.value },
                              })
                            }
                            className="w-full px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded-lg"
                          />
                        </div>
                      </div>

                      {preset.backdrop.type === 'linear-gradient' && (
                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">
                            colorB
                          </label>
                          <div className="flex items-center gap-2">
                            <input
                              type="color"
                              value={toPickerHex(preset.backdrop.colorB ?? '#D97706')}
                              onChange={(e) =>
                                updatePreset({
                                  backdrop: {
                                    ...preset.backdrop,
                                    colorB: e.target.value.toUpperCase(),
                                  },
                                })
                              }
                              className="w-8 h-8 rounded border border-slate-300 p-0.5 bg-white shrink-0"
                            />
                            <input
                              type="text"
                              value={preset.backdrop.colorB ?? ''}
                              onChange={(e) =>
                                updatePreset({
                                  backdrop: { ...preset.backdrop, colorB: e.target.value },
                                })
                              }
                              className="w-full px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded-lg"
                            />
                          </div>
                        </div>
                      )}

                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">
                          Opacity (0.02 – 0.25)
                        </label>
                        <input
                          type="number"
                          min={0.02}
                          max={0.25}
                          step={0.01}
                          value={preset.backdrop.opacity ?? 0.08}
                          onChange={(e) =>
                            updatePreset({
                              backdrop: { ...preset.backdrop, opacity: Number(e.target.value) },
                            })
                          }
                          className="w-full px-2.5 py-1.5 text-xs font-mono tabular-nums bg-white border border-slate-300 rounded-lg"
                        />
                      </div>

                      {(preset.backdrop.type === 'subtle-dots' ||
                        preset.backdrop.type === 'subtle-grid') && (
                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">
                            Raster-Größe Scale (16 – 64)
                          </label>
                          <input
                            type="number"
                            min={16}
                            max={64}
                            step={2}
                            value={preset.backdrop.scale ?? 28}
                            onChange={(e) =>
                              updatePreset({
                                backdrop: { ...preset.backdrop, scale: Number(e.target.value) },
                              })
                            }
                            className="w-full px-2.5 py-1.5 text-xs font-mono tabular-nums bg-white border border-slate-300 rounded-lg"
                          />
                        </div>
                      )}

                      {preset.backdrop.type === 'linear-gradient' && (
                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">
                            Winkel (Grad)
                          </label>
                          <input
                            type="number"
                            min={0}
                            max={360}
                            step={5}
                            value={preset.backdrop.angle ?? 145}
                            onChange={(e) =>
                              updatePreset({
                                backdrop: { ...preset.backdrop, angle: Number(e.target.value) },
                              })
                            }
                            className="w-full px-2.5 py-1.5 text-xs font-mono tabular-nums bg-white border border-slate-300 rounded-lg"
                          />
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200">
                <h3 className="text-sm font-semibold text-slate-900 mb-1">
                  Core-Schrift-Presets (typography)
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  Ausschließlich die 14 im SidelineOS-Core integrierten Font-Presets sind zulässig. Externe Schriftdateien oder customCss sind gesperrt.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {(
                    [
                      { key: 'display', label: 'Display / Überschriften' },
                      { key: 'sans', label: 'Sans / Fließtext' },
                      { key: 'mono', label: 'Monospace / Daten' },
                    ] as const
                  ).map((slot) => (
                    <div key={slot.key}>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        {slot.label}
                      </label>
                      <select
                        value={preset.typography[slot.key]}
                        onChange={(e) =>
                          updatePreset({
                            typography: {
                              ...preset.typography,
                              [slot.key]: e.target.value as CoreFontPreset,
                            },
                          })
                        }
                        className="w-full px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                      >
                        {ERLAUBTE_CORE_FONTS.map((font) => (
                          <option key={font} value={font}>
                            {font}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'wcag' && (
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    WCAG 2.1 Kontrastmatrix ({validation.contrastChecks.length} Prüfpaare)
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Exakte Prüfregeln aus scripts/validate-catalog.mjs: Heading/Primary &gt;= 7.0:1, Muted/Subtle/Accent/Status &gt;= 4.5:1.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAutoFix}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg whitespace-nowrap shrink-0 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Auto-Korrektur anwenden
                </button>
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <th className="py-2 px-3 font-medium">Prüfpaar</th>
                      <th className="py-2 px-3 font-medium">Vorschau</th>
                      <th className="py-2 px-3 font-medium text-right">Ist</th>
                      <th className="py-2 px-3 font-medium text-right">Min.</th>
                      <th className="py-2 px-3 font-medium text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {validation.contrastChecks.map((check) => (
                      <tr
                        key={check.id}
                        className="border-t border-slate-100 hover:bg-slate-50/60"
                      >
                        <td className="py-2 px-3">
                          <div className="font-medium text-slate-800">{check.label}</div>
                          <div className="font-mono text-[11px] text-slate-500">
                            {check.fgToken} / {check.bgToken}
                          </div>
                        </td>
                        <td className="py-2 px-3">
                          <span
                            className="inline-block px-2 py-0.5 rounded font-medium border border-slate-200"
                            style={{ backgroundColor: check.bgHex, color: check.fgHex }}
                          >
                            Aa 123
                          </span>
                        </td>
                        <td className="py-2 px-3 text-right font-mono tabular-nums font-medium text-slate-900">
                          {check.ratio.toFixed(2)}:1
                        </td>
                        <td className="py-2 px-3 text-right font-mono tabular-nums text-slate-500">
                          {check.minRequired.toFixed(1)}:1
                        </td>
                        <td className="py-2 px-3 text-right">
                          {check.passed ? (
                            <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                              <Check className="w-3.5 h-3.5" />
                              Erfüllt
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-red-700 font-medium">
                              <AlertTriangle className="w-3.5 h-3.5" />
                              Unter Limit
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Sticky Preview & Validation Column */}
      <div className="flex flex-col gap-4 xl:sticky xl:top-20">
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-900">Kompakt-Vorschau</h3>
            <span className="text-xs font-mono tabular-nums text-slate-500">
              {(validation.byteSize / 1024).toFixed(2)} KB / 64 KB
            </span>
          </div>
          <ThemeLivePreview preset={preset} compact />
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="flex items-center justify-between gap-2 mb-2">
            <h3 className="text-sm font-semibold text-slate-900">Validator-Ergebnis</h3>
            {validation.valid ? (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                <Check className="w-3.5 h-3.5" />
                Alle Prüfungen bestanden
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-red-700 tabular-nums">
                <AlertTriangle className="w-3.5 h-3.5" />
                {validation.errors.length} Fehler
              </span>
            )}
          </div>
          {validation.valid ? (
            <p className="text-xs text-slate-600 leading-relaxed">
              Alle 38 Pflicht-Tokens, Core-Schriften, Stil-Regeln und sämtliche {validation.contrastChecks.length} WCAG-Kontrastprüfungen entsprechen der Spezifikation.
            </p>
          ) : (
            <ul className="mt-2 space-y-1.5 text-xs text-red-700 max-h-56 overflow-y-auto pr-1">
              {validation.errors.map((err, idx) => (
                <li key={idx} className="leading-snug font-mono text-[11px]">
                  {err}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
