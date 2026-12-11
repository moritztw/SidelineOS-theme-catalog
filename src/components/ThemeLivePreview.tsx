import React, { useMemo, useState } from 'react';
import { CORE_FONT_CSS_STACK } from '../lib/validator';
import type { ThemePresetV2 } from '../types/catalog';

interface ThemeLivePreviewProps {
  preset: ThemePresetV2;
  compact?: boolean;
}

type PreviewSection = 'spieltag' | 'taktik' | 'kader';

const TEAM_ACCENT_OPTIONS = [
  { id: 'theme', label: 'Theme-Akzent', accent: null, hover: null, contrast: null },
  { id: 'verein-blau', label: 'Verein Blau', accent: '#1D4ED8', hover: '#1E40AF', contrast: '#FFFFFF' },
  { id: 'verein-rot', label: 'Verein Rot', accent: '#B91C1C', hover: '#991B1B', contrast: '#FFFFFF' },
] as const;

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const expanded =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.slice(0, 6);
  const r = Number.parseInt(expanded.slice(0, 2), 16) || 0;
  const g = Number.parseInt(expanded.slice(2, 4), 16) || 0;
  const b = Number.parseInt(expanded.slice(4, 6), 16) || 0;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function getShadowCss(shadow: ThemePresetV2['style']['shadow'], borderStrong: string): string {
  switch (shadow) {
    case 'none':
      return 'none';
    case 'subtle':
      return '0 1px 2px rgba(0, 0, 0, 0.08)';
    case 'soft':
      return '0 8px 24px -6px rgba(0, 0, 0, 0.14)';
    case 'crisp':
      return '0 2px 6px rgba(0, 0, 0, 0.22)';
    case 'hard':
      return `3px 3px 0px ${borderStrong}`;
  }
}

export const ThemeLivePreview: React.FC<ThemeLivePreviewProps> = ({ preset, compact = false }) => {
  const [section, setSection] = useState<PreviewSection>('spieltag');
  const [teamAccentId, setTeamAccentId] = useState<'theme' | 'verein-blau' | 'verein-rot'>('theme');

  const tokens = preset.tokens;
  const teamOption = TEAM_ACCENT_OPTIONS.find((opt) => opt.id === teamAccentId) ?? TEAM_ACCENT_OPTIONS[0];
  const effectiveAccent =
    !preset.overrideTeamAccent && teamOption.accent ? teamOption.accent : tokens['--sl-accent'];
  const effectiveAccentHover =
    !preset.overrideTeamAccent && teamOption.hover ? teamOption.hover : tokens['--sl-accent-hover'];
  const effectiveAccentContrast =
    !preset.overrideTeamAccent && teamOption.contrast
      ? teamOption.contrast
      : tokens['--sl-accent-contrast'];
  const effectiveAccentSoft =
    !preset.overrideTeamAccent && teamOption.accent
      ? `${teamOption.accent}22`
      : tokens['--sl-accent-soft'];

  const backdropStyle = useMemo<React.CSSProperties>(() => {
    const bd = preset.backdrop;
    const opacity = bd.opacity ?? 0.08;
    const scale = bd.scale ?? 28;
    const colorA = bd.colorA ?? effectiveAccent;
    const colorB = bd.colorB ?? tokens['--sl-info'];

    if (bd.type === 'radial-glow') {
      return {
        backgroundImage: `radial-gradient(ellipse 75% 55% at 50% 0%, ${hexToRgba(colorA, opacity * 1.8)}, transparent 72%)`,
      };
    }
    if (bd.type === 'linear-gradient') {
      const angle = bd.angle ?? 135;
      return {
        backgroundImage: `linear-gradient(${angle}deg, ${hexToRgba(colorA, opacity * 1.5)}, ${hexToRgba(colorB, opacity * 1.2)}, transparent 80%)`,
      };
    }
    if (bd.type === 'subtle-grid') {
      const line = hexToRgba(colorA, opacity * 1.6);
      return {
        backgroundImage: `linear-gradient(to right, ${line} 1px, transparent 1px), linear-gradient(to bottom, ${line} 1px, transparent 1px)`,
        backgroundSize: `${scale}px ${scale}px`,
      };
    }
    if (bd.type === 'subtle-dots') {
      const dot = hexToRgba(colorA, opacity * 2.4);
      return {
        backgroundImage: `radial-gradient(${dot} 1.25px, transparent 1.25px)`,
        backgroundSize: `${scale}px ${scale}px`,
      };
    }
    return {};
  }, [preset.backdrop, effectiveAccent, tokens]);

  const surfaceOpacity = Number(tokens['--sl-surface-opacity']) || 1;
  const topbarOpacity = Number(tokens['--sl-topbar-opacity']) || 0.94;
  const cardShadow = getShadowCss(preset.style.shadow, tokens['--sl-border-strong']);
  const paddingClass =
    preset.style.density === 'compact'
      ? 'p-3 gap-2.5'
      : preset.style.density === 'spacious'
        ? 'p-5 gap-4'
        : 'p-4 gap-3.5';

  const cardSurfaceStyle: React.CSSProperties = {
    backgroundColor:
      preset.style.cardStyle === 'glass'
        ? hexToRgba(tokens['--sl-bg-surface'], Math.min(surfaceOpacity, 0.9))
        : hexToRgba(tokens['--sl-bg-surface'], surfaceOpacity),
    borderWidth: preset.style.cardStyle === 'elevated' ? '1px' : tokens['--sl-border-width'],
    borderStyle: 'solid',
    borderColor:
      preset.style.cardStyle === 'brutalist' ? tokens['--sl-border-strong'] : tokens['--sl-border'],
    borderRadius: tokens['--sl-radius-lg'],
    boxShadow: preset.style.cardStyle === 'bordered' ? 'none' : cardShadow,
    backdropFilter:
      preset.style.cardStyle === 'glass' ? `blur(${tokens['--sl-backdrop-blur']})` : undefined,
  };

  const primaryButtonStyle: React.CSSProperties =
    preset.style.buttonStyle === 'outline'
      ? {
          backgroundColor: 'transparent',
          color: tokens['--sl-text-heading'],
          border: `${tokens['--sl-border-width']} solid ${tokens['--sl-border-strong']}`,
          borderRadius: tokens['--sl-radius-md'],
        }
      : preset.style.buttonStyle === 'soft'
        ? {
            backgroundColor: effectiveAccentSoft,
            color: tokens['--sl-text-heading'],
            border: `1px solid ${tokens['--sl-border']}`,
            borderRadius: tokens['--sl-radius-md'],
          }
        : {
            backgroundColor: effectiveAccent,
            color: effectiveAccentContrast,
            border: '1px solid transparent',
            borderRadius: tokens['--sl-radius-md'],
          };

  const displayFont = CORE_FONT_CSS_STACK[preset.typography.display];
  const sansFont = CORE_FONT_CSS_STACK[preset.typography.sans];
  const monoFont = CORE_FONT_CSS_STACK[preset.typography.mono];

  const transitionDuration =
    preset.style.motion === 'reduced'
      ? '0ms'
      : preset.style.motion === 'snappy'
        ? '120ms'
        : '180ms';

  return (
    <div className="flex flex-col gap-3">
      {!compact && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-600">
            <span>Theme Engine 2.0 Simulation</span>
            <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
            <span className="font-mono">{preset.id}</span>
            <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
            <span>{preset.style.cardStyle} / {preset.backdrop.type}</span>
          </div>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
            {TEAM_ACCENT_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTeamAccentId(opt.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                  teamAccentId === opt.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* SidelineOS Simulated Viewport */}
      <div
        className="relative overflow-hidden border border-slate-300 rounded-xl"
        style={{
          backgroundColor: tokens['--sl-bg-canvas'],
          color: tokens['--sl-text-primary'],
          fontFamily: sansFont,
          letterSpacing: tokens['--sl-letter-spacing-body'],
        }}
      >
        {/* Backdrop Layer */}
        <div className="pointer-events-none absolute inset-0" style={backdropStyle} />

        {/* Accent Bar */}
        <div
          className="relative w-full"
          style={{
            height: tokens['--sl-accent-bar-height'],
            backgroundColor: effectiveAccent,
          }}
        />

        {/* Topbar */}
        <div
          className="relative flex items-center justify-between gap-4 px-4 py-2.5 border-b"
          style={{
            backgroundColor: hexToRgba(tokens['--sl-bg-topbar'], topbarOpacity),
            borderColor: tokens['--sl-border'],
            backdropFilter: `blur(${tokens['--sl-backdrop-blur']})`,
          }}
        >
          <div className="flex items-center gap-4 min-w-0">
            <span
              className="text-sm whitespace-nowrap shrink-0"
              style={{
                color: tokens['--sl-text-heading'],
                fontFamily: displayFont,
                fontWeight: Number(tokens['--sl-font-weight-heading']),
                letterSpacing: tokens['--sl-letter-spacing-heading'],
              }}
            >
              SidelineOS
            </span>
            <nav className="flex items-center gap-1.5 overflow-x-auto">
              {(
                [
                  { id: 'spieltag', label: 'Spieltag' },
                  { id: 'taktik', label: 'Taktikboard' },
                  { id: 'kader', label: 'Kader' },
                ] as const
              ).map((tab) => {
                const isActive = section === tab.id;
                const navItemStyle: React.CSSProperties =
                  preset.style.navStyle === 'segmented'
                    ? {
                        backgroundColor: isActive ? tokens['--sl-bg-active'] : 'transparent',
                        color: isActive ? tokens['--sl-text-heading'] : tokens['--sl-text-muted'],
                        borderRadius: tokens['--sl-radius-sm'],
                      }
                    : preset.style.navStyle === 'underline'
                      ? {
                          color: isActive ? tokens['--sl-text-heading'] : tokens['--sl-text-muted'],
                          borderBottom: isActive
                            ? `2px solid ${effectiveAccent}`
                            : '2px solid transparent',
                        }
                      : {
                          color: isActive ? effectiveAccent : tokens['--sl-text-muted'],
                        };
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSection(tab.id)}
                    className="px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0"
                    style={{
                      ...navItemStyle,
                      transitionDuration,
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>
          <button
            type="button"
            onClick={() => setSection(section === 'spieltag' ? 'taktik' : 'spieltag')}
            className="px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0"
            style={{
              ...primaryButtonStyle,
              transitionDuration,
            }}
          >
            Aufstellung speichern
          </button>
        </div>

        {/* Workspace Content */}
        <div
          className={`relative grid ${
            compact ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-[190px_1fr]'
          } ${preset.style.sidebarStyle === 'floating' ? 'p-3 gap-3' : ''}`}
        >
          {/* Sidebar */}
          {!compact && (
            <aside
              className="flex flex-col gap-1.5 p-3"
              style={
                preset.style.sidebarStyle === 'floating'
                  ? {
                      ...cardSurfaceStyle,
                      borderRadius: tokens['--sl-radius-md'],
                    }
                  : {
                      backgroundColor: tokens['--sl-bg-topbar'],
                      borderRight: `${tokens['--sl-border-width']} solid ${tokens['--sl-border']}`,
                    }
              }
            >
              <div
                className="text-xs font-medium pb-1.5 mb-1 border-b"
                style={{
                  color: tokens['--sl-text-subtle'],
                  borderColor: tokens['--sl-border'],
                }}
              >
                Saison 2026/27
              </div>
              {(
                [
                  { id: 'spieltag', label: '14. Spieltag' },
                  { id: 'taktik', label: 'Pressing-Plan' },
                  { id: 'kader', label: 'Kader & Fitness' },
                ] as const
              ).map((item) => {
                const active = section === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSection(item.id)}
                    className="text-left px-2.5 py-1.5 text-xs font-medium whitespace-nowrap truncate"
                    style={{
                      backgroundColor: active ? tokens['--sl-bg-active'] : 'transparent',
                      color: active ? tokens['--sl-text-heading'] : tokens['--sl-text-muted'],
                      borderRadius: tokens['--sl-radius-sm'],
                      transitionDuration,
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}

              <div
                className="mt-auto pt-3 border-t text-xs"
                style={{
                  borderColor: tokens['--sl-border'],
                  color: tokens['--sl-text-subtle'],
                }}
              >
                <div>Anstoß Samstag</div>
                <div style={{ fontFamily: monoFont, color: tokens['--sl-text-primary'] }}>
                  15:30 · Heimspiel
                </div>
              </div>
            </aside>
          )}

          {/* Main Area */}
          <div className={`flex flex-col ${paddingClass}`}>
            {/* Primary Card */}
            <div className="p-4" style={cardSurfaceStyle}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="text-xs" style={{ color: tokens['--sl-text-subtle'] }}>
                    {section === 'spieltag'
                      ? 'Oberliga · 14. Spieltag'
                      : section === 'taktik'
                        ? 'Formation 4-2-3-1 · Ballbesitz'
                        : 'Kaderstatus · 22 Spieler'}
                  </div>
                  <h3
                    className="text-base mt-0.5"
                    style={{
                      color: tokens['--sl-text-heading'],
                      fontFamily: displayFont,
                      fontWeight: Number(tokens['--sl-font-weight-heading']),
                      letterSpacing: tokens['--sl-letter-spacing-heading'],
                    }}
                  >
                    {section === 'spieltag'
                      ? 'SV Nordstadt gegen FC Bergheim'
                      : section === 'taktik'
                        ? 'Hohes Gegenpressing nach Ballverlust'
                        : 'Belastungssteuerung Woche 49'}
                  </h3>
                  <p className="text-xs mt-1 leading-relaxed" style={{ color: tokens['--sl-text-muted'] }}>
                    {preset.beschreibung}
                  </p>
                </div>
                <div className="text-right tabular-nums" style={{ fontFamily: monoFont }}>
                  <div className="text-lg font-semibold" style={{ color: tokens['--sl-text-heading'] }}>
                    2 : 1
                  </div>
                  <div className="text-xs" style={{ color: tokens['--sl-text-subtle'] }}>
                    68&apos; · Live
                  </div>
                </div>
              </div>

              {/* Elevated Stat Row */}
              <div
                className="grid grid-cols-3 gap-2 mt-3.5 p-2.5"
                style={{
                  backgroundColor: tokens['--sl-bg-elevated'],
                  borderRadius: tokens['--sl-radius-md'],
                  border: `1px solid ${tokens['--sl-border']}`,
                }}
              >
                <div>
                  <div className="text-xs" style={{ color: tokens['--sl-text-subtle'] }}>
                    Ballbesitz
                  </div>
                  <div
                    className="text-sm font-semibold tabular-nums mt-0.5"
                    style={{ color: tokens['--sl-text-heading'], fontFamily: monoFont }}
                  >
                    58.4 %
                  </div>
                </div>
                <div>
                  <div className="text-xs" style={{ color: tokens['--sl-text-subtle'] }}>
                    xG Wert
                  </div>
                  <div
                    className="text-sm font-semibold tabular-nums mt-0.5"
                    style={{ color: tokens['--sl-text-heading'], fontFamily: monoFont }}
                  >
                    1.92
                  </div>
                </div>
                <div>
                  <div className="text-xs" style={{ color: tokens['--sl-text-subtle'] }}>
                    Zweikämpfe
                  </div>
                  <div
                    className="text-sm font-semibold tabular-nums mt-0.5"
                    style={{ color: tokens['--sl-text-heading'], fontFamily: monoFont }}
                  >
                    61 %
                  </div>
                </div>
              </div>

              {/* Interactive Hover / Accent Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 mt-3.5 pt-3 border-t" style={{ borderColor: tokens['--sl-border'] }}>
                <div className="flex items-center gap-3 text-xs tabular-nums">
                  <span style={{ color: tokens['--sl-success-text'] }}>Einsatzbereit: 19</span>
                  <span style={{ color: tokens['--sl-warning-text'] }}>Angeschlagen: 2</span>
                  <span style={{ color: tokens['--sl-danger-text'] }}>Gesperrt: 1</span>
                  <span style={{ color: tokens['--sl-info-text'] }}>Video: 3 Clips</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className="px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0"
                    style={{
                      backgroundColor: effectiveAccentHover,
                      color: effectiveAccentContrast,
                      borderRadius: tokens['--sl-radius-sm'],
                    }}
                    onClick={() => setSection('kader')}
                  >
                    Hover-Akzent
                  </button>
                </div>
              </div>
            </div>

            {/* Compact Player / Status Table */}
            {!compact && (
              <div className="overflow-hidden" style={cardSurfaceStyle}>
                <div
                  className="grid grid-cols-[1fr_76px_76px_96px] gap-2 px-4 py-2 text-xs font-medium border-b"
                  style={{
                    color: tokens['--sl-text-subtle'],
                    borderColor: tokens['--sl-border'],
                    backgroundColor: tokens['--sl-bg-hover'],
                  }}
                >
                  <span>Spieler</span>
                  <span className="text-right">Minuten</span>
                  <span className="text-right">Pass %</span>
                  <span className="text-right">Status</span>
                </div>
                {[
                  { name: 'L. Brandt (#10)', min: '90', pass: '89.2%', status: 'Bereit', color: tokens['--sl-success-text'] },
                  { name: 'M. Weber (#6)', min: '74', pass: '91.5%', status: 'Gelb-Vorbelastet', color: tokens['--sl-warning-text'] },
                  { name: 'K. Richter (#4)', min: '0', pass: '—', status: 'Verletzt', color: tokens['--sl-danger-text'] },
                ].map((row, idx) => (
                  <div
                    key={row.name}
                    className="grid grid-cols-[1fr_76px_76px_96px] gap-2 px-4 py-2 text-xs items-center"
                    style={{
                      borderTop: idx > 0 ? `1px solid ${tokens['--sl-border']}` : undefined,
                    }}
                  >
                    <span className="font-medium truncate" style={{ color: tokens['--sl-text-primary'] }}>
                      {row.name}
                    </span>
                    <span className="text-right tabular-nums" style={{ fontFamily: monoFont, color: tokens['--sl-text-muted'] }}>
                      {row.min}
                    </span>
                    <span className="text-right tabular-nums" style={{ fontFamily: monoFont, color: tokens['--sl-text-muted'] }}>
                      {row.pass}
                    </span>
                    <span className="text-right font-medium truncate" style={{ color: row.color }}>
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
