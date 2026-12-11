import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Check, Download, Plus, Search } from 'lucide-react';
import { CatalogOverview } from './components/CatalogOverview';
import { RepoExplorer } from './components/RepoExplorer';
import { ThemeEditor } from './components/ThemeEditor';
import { ThemeLivePreview } from './components/ThemeLivePreview';
import {
  DEFAULT_REPO_SETTINGS,
  STARTER_THEMES,
  THEME_VORLAGE,
} from './data/repoTemplates';
import {
  buildRepositoryFiles,
  downloadRepositoryZip,
  type BuiltRepository,
} from './lib/repoBuilder';
import {
  MAX_THEMES_PRO_KATALOG,
  serializeJsonFile,
  validateCatalog,
} from './lib/validator';
import type { ManagedTheme, RepoSettings, ThemePresetV2 } from './types/catalog';

type MainView = 'overview' | 'preview' | 'editor' | 'repo';

const STORAGE_THEMES_KEY = 'sidelineos_catalog_studio_themes_v2';
const STORAGE_SETTINGS_KEY = 'sidelineos_catalog_studio_settings_v1';

function loadStoredThemes(): ManagedTheme[] {
  try {
    const raw = localStorage.getItem(STORAGE_THEMES_KEY);
    if (!raw) return STARTER_THEMES;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {
    // Fall back to defaults
  }
  return STARTER_THEMES;
}

function loadStoredSettings(): RepoSettings {
  try {
    const raw = localStorage.getItem(STORAGE_SETTINGS_KEY);
    if (!raw) return DEFAULT_REPO_SETTINGS;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.owner === 'string' && typeof parsed.repoName === 'string') {
      return { ...DEFAULT_REPO_SETTINGS, ...parsed };
    }
  } catch {
    // Fall back to defaults
  }
  return DEFAULT_REPO_SETTINGS;
}

function generateUniqueId(base: string, existing: Set<string>): string {
  const clean = base.toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/^-+|-+$/g, '') || 'neues-theme';
  if (!existing.has(clean)) return clean;
  let counter = 2;
  while (existing.has(`${clean}-${counter}`)) {
    counter += 1;
  }
  return `${clean}-${counter}`;
}

export default function App() {
  const [themes, setThemes] = useState<ManagedTheme[]>(loadStoredThemes);
  const [settings, setSettings] = useState<RepoSettings>(loadStoredSettings);
  const [activeView, setActiveView] = useState<MainView>('overview');
  const [selectedId, setSelectedId] = useState<string>(() => loadStoredThemes()[0]?.preset.id ?? 'nordic-frost');
  const [searchQuery, setSearchQuery] = useState('');
  const [schemeFilter, setSchemeFilter] = useState<'all' | 'light' | 'dark'>('all');
  const [generatedAt] = useState<string>(() => new Date().toISOString());
  const [builtRepo, setBuiltRepo] = useState<BuiltRepository | null>(null);
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_THEMES_KEY, JSON.stringify(themes));
    } catch {
      // Ignore storage quota errors
    }
  }, [themes]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors
    }
  }, [settings]);

  useEffect(() => {
    let cancelled = false;
    buildRepositoryFiles(themes, settings, generatedAt).then((repo) => {
      if (!cancelled) {
        setBuiltRepo(repo);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [themes, settings, generatedAt]);

  const catalogJsonText = useMemo(() => {
    if (builtRepo) return serializeJsonFile(builtRepo.catalog);
    return serializeJsonFile({ schemaVersion: 1, generatedAt, themes: [] });
  }, [builtRepo, generatedAt]);

  const validation = useMemo(
    () => validateCatalog(themes, catalogJsonText),
    [themes, catalogJsonText]
  );

  const selectedTheme =
    themes.find((t) => t.preset.id === selectedId) ?? themes[0] ?? STARTER_THEMES[0];

  const filteredSidebarThemes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return themes.filter((t) => {
      if (schemeFilter !== 'all' && t.preset.colorScheme !== schemeFilter) return false;
      if (!q) return true;
      return (
        t.preset.name.toLowerCase().includes(q) ||
        t.preset.id.toLowerCase().includes(q) ||
        t.preset.beschreibung.toLowerCase().includes(q)
      );
    });
  }, [themes, searchQuery, schemeFilter]);

  const handleUpdateTheme = (originalId: string, updated: ManagedTheme) => {
    setThemes((prev) =>
      prev.map((item) => (item.preset.id === originalId ? updated : item))
    );
    if (updated.preset.id !== originalId) {
      setSelectedId(updated.preset.id);
    }
  };

  const handleCreateTheme = () => {
    if (themes.length >= MAX_THEMES_PRO_KATALOG) return;
    const ids = new Set(themes.map((t) => t.preset.id));
    const newId = generateUniqueId('verein-theme', ids);
    const created: ManagedTheme = {
      version: '1.0.0',
      preset: {
        ...THEME_VORLAGE,
        id: newId,
        name: `Neues Theme (${newId})`,
        tokens: { ...THEME_VORLAGE.tokens },
        style: { ...THEME_VORLAGE.style },
        backdrop: { ...THEME_VORLAGE.backdrop },
        typography: { ...THEME_VORLAGE.typography },
      },
    };
    setThemes((prev) => [...prev, created]);
    setSelectedId(newId);
    setActiveView('editor');
  };

  const handleDuplicateTheme = (id: string) => {
    if (themes.length >= MAX_THEMES_PRO_KATALOG) return;
    const source = themes.find((t) => t.preset.id === id);
    if (!source) return;
    const ids = new Set(themes.map((t) => t.preset.id));
    const newId = generateUniqueId(`${source.preset.id}-kopie`, ids);
    const clone: ManagedTheme = {
      version: '1.0.0',
      preset: {
        ...source.preset,
        id: newId,
        name: `${source.preset.name} Kopie`,
        tokens: { ...source.preset.tokens },
        style: { ...source.preset.style },
        backdrop: { ...source.preset.backdrop },
        typography: { ...source.preset.typography },
      },
    };
    setThemes((prev) => [...prev, clone]);
    setSelectedId(newId);
    setActiveView('editor');
  };

  const handleDeleteTheme = (id: string) => {
    if (themes.length <= 1) return;
    setThemes((prev) => {
      const next = prev.filter((t) => t.preset.id !== id);
      if (selectedId === id && next[0]) {
        setSelectedId(next[0].preset.id);
      }
      return next;
    });
  };

  const handleImportThemeJson = (rawJson: string): { ok: boolean; message: string } => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<ThemePresetV2>;
      if (!parsed || typeof parsed !== 'object' || parsed.schemaVersion !== 2 || !parsed.tokens) {
        return {
          ok: false,
          message: 'Ungültiges Format: Erwartet wird eine Theme-Engine-2.0-JSON-Datei (schemaVersion: 2 mit tokens).',
        };
      }
      const ids = new Set(themes.map((t) => t.preset.id));
      const desiredId = typeof parsed.id === 'string' && parsed.id.trim() ? parsed.id.trim() : 'import-theme';
      const finalId = generateUniqueId(desiredId, ids);
      const merged: ManagedTheme = {
        version: '1.0.0',
        preset: {
          ...THEME_VORLAGE,
          ...parsed,
          id: finalId,
          schemaVersion: 2,
          tokens: { ...THEME_VORLAGE.tokens, ...parsed.tokens },
          style: { ...THEME_VORLAGE.style, ...(parsed.style ?? {}) },
          backdrop: parsed.backdrop ?? { type: 'none' },
          typography: { ...THEME_VORLAGE.typography, ...(parsed.typography ?? {}) },
        },
      };
      setThemes((prev) => [...prev, merged]);
      setSelectedId(finalId);
      return {
        ok: true,
        message: `Theme "${merged.preset.name}" als themes/${finalId}.json importiert.`,
      };
    } catch (err) {
      return {
        ok: false,
        message: `JSON konnte nicht gelesen werden: ${err instanceof Error ? err.message : String(err)}`,
      };
    }
  };

  const handleResetDefaults = () => {
    setThemes(STARTER_THEMES);
    setSettings(DEFAULT_REPO_SETTINGS);
    setSelectedId(STARTER_THEMES[0].preset.id);
  };

  const handleDownloadZip = async () => {
    const repo = builtRepo ?? (await buildRepositoryFiles(themes, settings, new Date().toISOString()));
    await downloadRepositoryZip(repo.files, settings.repoName);
    setExportNotice(`${settings.repoName}.zip mit ${repo.files.length} Dateien wurde heruntergeladen.`);
    window.setTimeout(() => setExportNotice(null), 4000);
  };

  const selectedValidation =
    validation.themeResults[selectedTheme.preset.id] ?? {
      valid: false,
      errors: [],
      contrastChecks: [],
      byteSize: 0,
    };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-6 h-14 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => setActiveView('overview')}
          className="text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          SidelineOS Catalog Studio
        </button>

        <nav className="flex items-center gap-6 text-sm font-medium text-slate-600 overflow-x-auto">
          {(
            [
              { id: 'overview', label: 'Übersicht' },
              { id: 'preview', label: 'Live-Vorschau' },
              { id: 'editor', label: 'Theme-Editor' },
              { id: 'repo', label: 'Repo-Dateien' },
            ] as const
          ).map((nav) => {
            const active = activeView === nav.id;
            return (
              <button
                key={nav.id}
                type="button"
                onClick={() => setActiveView(nav.id)}
                className={`py-4 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-slate-900 text-slate-900'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                {nav.label}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={handleDownloadZip}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg whitespace-nowrap shrink-0 transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          Repo (.zip) exportieren
        </button>
      </header>

      {exportNotice && (
        <div className="bg-emerald-50 border-b border-emerald-200 px-6 py-2 text-xs text-emerald-900 flex items-center justify-between">
          <span>{exportNotice}</span>
          <button
            type="button"
            onClick={() => setExportNotice(null)}
            className="text-emerald-700 hover:text-emerald-950 font-medium"
          >
            Schließen
          </button>
        </div>
      )}

      {/* Workspace Shell: Left Theme Sidebar + Main Viewport */}
      <div className="flex-1 flex flex-col lg:flex-row max-w-[1600px] w-full mx-auto">
        <aside className="w-full lg:w-[272px] shrink-0 border-b lg:border-b-0 lg:border-r border-slate-200 bg-white p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xs font-semibold text-slate-700">
              Katalog-Themes ({themes.length}/{MAX_THEMES_PRO_KATALOG})
            </h2>
            <button
              type="button"
              onClick={handleCreateTheme}
              disabled={themes.length >= MAX_THEMES_PRO_KATALOG}
              className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded-md whitespace-nowrap shrink-0 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Neu
            </button>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Theme suchen…"
              className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:ring-2 focus:ring-sky-600"
            />
          </div>

          <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
            {(
              [
                { id: 'all', label: 'Alle' },
                { id: 'light', label: 'Hell' },
                { id: 'dark', label: 'Dunkel' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSchemeFilter(opt.id)}
                className={`py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  schemeFilter === opt.id
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-1 overflow-y-auto max-h-[300px] lg:max-h-[calc(100vh-270px)]">
            {filteredSidebarThemes.map((item) => {
              const isSelected = selectedTheme.preset.id === item.preset.id;
              const res = validation.themeResults[item.preset.id];
              return (
                <button
                  key={item.preset.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(item.preset.id);
                    if (activeView === 'overview') {
                      setActiveView('preview');
                    }
                  }}
                  className={`w-full text-left p-2.5 rounded-lg border transition-colors ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold truncate">{item.preset.name}</span>
                    {res?.valid ? (
                      <Check
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isSelected ? 'text-emerald-400' : 'text-emerald-600'
                        }`}
                      />
                    ) : (
                      <AlertTriangle
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isSelected ? 'text-amber-300' : 'text-red-600'
                        }`}
                      />
                    )}
                  </div>
                  <div
                    className={`flex items-center justify-between gap-2 mt-1.5 text-[11px] ${
                      isSelected ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    <span className="truncate font-mono">{item.preset.id}</span>
                    <span className="flex items-center gap-1 shrink-0">
                      <span
                        className="w-3 h-3 rounded-xs border border-black/15"
                        style={{ backgroundColor: item.preset.tokens['--sl-bg-canvas'] }}
                      />
                      <span
                        className="w-3 h-3 rounded-xs border border-black/15"
                        style={{ backgroundColor: item.preset.tokens['--sl-accent'] }}
                      />
                    </span>
                  </div>
                </button>
              );
            })}

            {filteredSidebarThemes.length === 0 && (
              <p className="text-xs text-slate-500 py-4 text-center">
                Keine passenden Themes gefunden.
              </p>
            )}
          </div>
        </aside>

        {/* Main Viewport */}
        <main className="flex-1 min-w-0 p-6 lg:p-8">
          {activeView === 'overview' && (
            <CatalogOverview
              themes={themes}
              catalog={builtRepo?.catalog ?? null}
              validation={validation}
              settings={settings}
              onSettingsChange={setSettings}
              onSelectPreview={(id) => {
                setSelectedId(id);
                setActiveView('preview');
              }}
              onSelectEdit={(id) => {
                setSelectedId(id);
                setActiveView('editor');
              }}
              onDuplicateTheme={handleDuplicateTheme}
              onDeleteTheme={handleDeleteTheme}
              onCreateTheme={handleCreateTheme}
              onImportThemeJson={handleImportThemeJson}
              onResetDefaults={handleResetDefaults}
              onDownloadZip={handleDownloadZip}
              onOpenRepoFiles={() => setActiveView('repo')}
            />
          )}

          {activeView === 'preview' && (
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-500">
                    <span>themes/{selectedTheme.preset.id}.json</span>
                    <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
                    <span>{selectedTheme.preset.colorScheme === 'light' ? 'Hell' : 'Dunkel'}</span>
                    <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">v{selectedTheme.version}</span>
                  </div>
                  <h1 className="text-2xl font-bold tracking-tight text-slate-900 mt-1">
                    {selectedTheme.preset.name}
                  </h1>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveView('editor')}
                    className="px-3.5 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg whitespace-nowrap shrink-0 transition-colors"
                  >
                    Tokens &amp; Stil bearbeiten
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView('repo')}
                    className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg whitespace-nowrap shrink-0 transition-colors"
                  >
                    JSON &amp; SHA-256 ansehen
                  </button>
                </div>
              </div>

              <ThemeLivePreview preset={selectedTheme.preset} />

              {/* Compact Spec Summary below Preview */}
              <div className="grid grid-cols-1 md:grid-cols-3 bg-white border border-slate-200 rounded-xl divide-y md:divide-y-0 md:divide-x divide-slate-200">
                <div className="p-4">
                  <div className="text-xs text-slate-500">Core-Typografie</div>
                  <div className="text-xs font-mono text-slate-900 mt-1.5 space-y-1">
                    <div>Display: {selectedTheme.preset.typography.display}</div>
                    <div>Sans: {selectedTheme.preset.typography.sans}</div>
                    <div>Mono: {selectedTheme.preset.typography.mono}</div>
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-xs text-slate-500">Stil &amp; Backdrop</div>
                  <div className="text-xs font-mono text-slate-900 mt-1.5 space-y-1">
                    <div>
                      card: {selectedTheme.preset.style.cardStyle} · nav: {selectedTheme.preset.style.navStyle}
                    </div>
                    <div>
                      sidebar: {selectedTheme.preset.style.sidebarStyle} · button: {selectedTheme.preset.style.buttonStyle}
                    </div>
                    <div>
                      backdrop: {selectedTheme.preset.backdrop.type} · shadow: {selectedTheme.preset.style.shadow}
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-xs text-slate-500">WCAG &amp; Validator</div>
                  <div className="mt-1.5 text-xs">
                    {selectedValidation.valid ? (
                      <div className="text-emerald-700 font-medium">
                        Bestanden ({selectedValidation.contrastChecks.length} Kontrastpaare OK)
                      </div>
                    ) : (
                      <div className="text-red-700 font-medium tabular-nums">
                        {selectedValidation.errors.length} Validator-Fehler offen
                      </div>
                    )}
                    <div className="font-mono tabular-nums text-slate-500 mt-1">
                      Dateigröße: {(selectedValidation.byteSize / 1024).toFixed(2)} KB / 64 KB
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeView === 'editor' && (
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-500 font-mono">
                    themes/{selectedTheme.preset.id}.json
                  </div>
                  <h1 className="text-2xl font-bold tracking-tight text-slate-900 mt-0.5">
                    {selectedTheme.preset.name}
                  </h1>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveView('preview')}
                  className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg whitespace-nowrap shrink-0 transition-colors"
                >
                  Vollbild-Vorschau öffnen
                </button>
              </div>

              <ThemeEditor
                theme={selectedTheme}
                validation={selectedValidation}
                onChange={(updated) => handleUpdateTheme(selectedTheme.preset.id, updated)}
              />
            </div>
          )}

          {activeView === 'repo' && (
            <RepoExplorer
              files={builtRepo?.files ?? []}
              catalog={builtRepo?.catalog ?? null}
              validation={validation}
              settings={settings}
              onDownloadZip={handleDownloadZip}
            />
          )}
        </main>
      </div>
    </div>
  );
}
