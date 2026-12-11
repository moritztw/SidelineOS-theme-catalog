import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Download,
  Edit3,
  Eye,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import { MAX_KATALOG_BYTES, MAX_THEMES_PRO_KATALOG } from '../lib/validator';
import type {
  CatalogIndexV1,
  CatalogValidationResult,
  ManagedTheme,
  RepoSettings,
} from '../types/catalog';

interface CatalogOverviewProps {
  themes: ManagedTheme[];
  catalog: CatalogIndexV1 | null;
  validation: CatalogValidationResult;
  settings: RepoSettings;
  onSettingsChange: (next: RepoSettings) => void;
  onSelectPreview: (id: string) => void;
  onSelectEdit: (id: string) => void;
  onDuplicateTheme: (id: string) => void;
  onDeleteTheme: (id: string) => void;
  onCreateTheme: () => void;
  onImportThemeJson: (rawJson: string) => { ok: boolean; message: string };
  onResetDefaults: () => void;
  onDownloadZip: () => void;
  onOpenRepoFiles: () => void;
}

export const CatalogOverview: React.FC<CatalogOverviewProps> = ({
  themes,
  catalog,
  validation,
  settings,
  onSettingsChange,
  onSelectPreview,
  onSelectEdit,
  onDuplicateTheme,
  onDeleteTheme,
  onCreateTheme,
  onImportThemeJson,
  onResetDefaults,
  onDownloadZip,
  onOpenRepoFiles,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [importFeedback, setImportFeedback] = useState<{ ok: boolean; message: string } | null>(
    null
  );
  const [copiedUrl, setCopiedUrl] = useState(false);

  const liveCatalogUrl = `https://raw.githubusercontent.com/${settings.owner}/${settings.repoName}/${settings.branch}/catalog.json`;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(liveCatalogUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = onImportThemeJson(text);
    setImportFeedback(res);
    e.target.value = '';
  };

  const hashById = new Map((catalog?.themes ?? []).map((t) => [t.id, t.sha256]));

  return (
    <div className="flex flex-col gap-6">
      {/* Page Title & Primary Summary Strip */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            SidelineOS Theme-Katalog Repository
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Statisches Katalog-Repository nach den Vorgaben von SidelineOS-themepack (Schema v1, Theme Engine 2.0, 38 Pflicht-Tokens, WCAG-Prüfung und GitHub-Actions-CI).
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenRepoFiles}
            className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg whitespace-nowrap shrink-0 transition-colors"
          >
            Alle Repo-Dateien prüfen
          </button>
          <button
            type="button"
            onClick={onDownloadZip}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg whitespace-nowrap shrink-0 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Komplettes Repo (.zip) laden
          </button>
        </div>
      </div>

      {/* 4-Column Flat Metric Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        <div className="p-4">
          <div className="text-xs text-slate-500">Registrierte Themes</div>
          <div className="text-xl font-semibold text-slate-900 font-mono tabular-nums mt-1">
            {themes.length} / {MAX_THEMES_PRO_KATALOG}
          </div>
          <div className="text-xs text-slate-500 mt-0.5">
            {themes.filter((t) => t.preset.colorScheme === 'light').length} Hell ·{' '}
            {themes.filter((t) => t.preset.colorScheme === 'dark').length} Dunkel
          </div>
        </div>

        <div className="p-4">
          <div className="text-xs text-slate-500">Katalog-Validierung</div>
          <div className="mt-1 flex items-center gap-1.5">
            {validation.valid ? (
              <>
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="text-xl font-semibold text-emerald-700">Gültig</span>
              </>
            ) : (
              <>
                <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                <span className="text-xl font-semibold text-red-700 tabular-nums">
                  {validation.errors.length} Fehler
                </span>
              </>
            )}
          </div>
          <div className="text-xs text-slate-500 mt-0.5">
            WCAG, 38 Tokens &amp; SHA-256
          </div>
        </div>

        <div className="p-4">
          <div className="text-xs text-slate-500">catalog.json Größe</div>
          <div className="text-xl font-semibold text-slate-900 font-mono tabular-nums mt-1">
            {(validation.catalogByteSize / 1024).toFixed(2)} KB
          </div>
          <div className="text-xs text-slate-500 mt-0.5 tabular-nums">
            Limit {(MAX_KATALOG_BYTES / 1024).toFixed(0)} KB
          </div>
        </div>

        <div className="p-4">
          <div className="text-xs text-slate-500">Ziel-Spezifikation</div>
          <div className="text-xl font-semibold text-slate-900 font-mono tabular-nums mt-1">
            Engine 2.0
          </div>
          <div className="text-xs text-slate-500 mt-0.5">
            catalog schemaVersion 1
          </div>
        </div>
      </div>

      {/* Repository Metadata & Live URL */}
      <section className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Repository-Konfiguration</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Aktualisiert automatisch README.md, die Live-Katalog-URL für SidelineOS und den GitHub-Actions-Branch.
            </p>
          </div>
          <button
            type="button"
            onClick={onResetDefaults}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg whitespace-nowrap shrink-0 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Standard-Katalog laden
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              GitHub-Benutzer / Organisation
            </label>
            <input
              type="text"
              value={settings.owner}
              onChange={(e) => onSettingsChange({ ...settings, owner: e.target.value.trim() })}
              className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Repository-Name
            </label>
            <input
              type="text"
              value={settings.repoName}
              onChange={(e) => onSettingsChange({ ...settings, repoName: e.target.value.trim() })}
              className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Standard-Branch
            </label>
            <input
              type="text"
              value={settings.branch}
              onChange={(e) => onSettingsChange({ ...settings, branch: e.target.value.trim() })}
              className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
            />
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="text-xs text-slate-500 mb-0.5">
              Live-Katalog-URL für /admin/system/theme-catalog
            </div>
            <div className="text-xs font-mono text-slate-800 truncate">{liveCatalogUrl}</div>
          </div>
          <button
            type="button"
            onClick={handleCopyUrl}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg whitespace-nowrap shrink-0 transition-colors"
          >
            {copiedUrl ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedUrl ? 'Kopiert' : 'URL kopieren'}
          </button>
        </div>
      </section>

      {/* Theme Inventory Table */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-slate-200">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Enthaltene Themes (themes/)</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Jedes Theme wird automatisch in catalog.json eingetragen und mit seinem exakten UTF-8 SHA-256-Hash signiert.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg whitespace-nowrap shrink-0 transition-colors"
            >
              <Upload className="w-3.5 h-3.5" />
              Theme-JSON importieren
            </button>
            <button
              type="button"
              onClick={onCreateTheme}
              disabled={themes.length >= MAX_THEMES_PRO_KATALOG}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-50 rounded-lg whitespace-nowrap shrink-0 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Neues Theme aus Vorlage
            </button>
          </div>
        </div>

        {importFeedback && (
          <div
            className={`px-5 py-2.5 text-xs border-b ${
              importFeedback.ok
                ? 'bg-emerald-50/70 text-emerald-800 border-emerald-200'
                : 'bg-red-50/70 text-red-800 border-red-200'
            }`}
          >
            {importFeedback.message}
          </div>
        )}

        {themes.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-sm text-slate-600">
              Noch keine Themes im Katalog registriert. Erstelle dein erstes Theme aus der offiziellen Vorlage.
            </p>
            <button
              type="button"
              onClick={onCreateTheme}
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg"
            >
              <Plus className="w-3.5 h-3.5" />
              Erstes Theme erstellen
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <th className="py-2.5 px-5 font-medium">Theme</th>
                  <th className="py-2.5 px-3 font-medium">Palette</th>
                  <th className="py-2.5 px-3 font-medium">Stil &amp; Schrift</th>
                  <th className="py-2.5 px-3 font-medium">SHA-256 (Präfix)</th>
                  <th className="py-2.5 px-3 font-medium text-right">Status</th>
                  <th className="py-2.5 px-5 font-medium text-right">Aktionen</th>
                </tr>
              </thead>
              <tbody>
                {themes.map((item) => {
                  const res = validation.themeResults[item.preset.id];
                  const sha = hashById.get(item.preset.id) ?? '';
                  return (
                    <tr
                      key={item.preset.id}
                      className="border-t border-slate-100 hover:bg-slate-50/70 transition-colors"
                    >
                      <td className="py-3 px-5">
                        <div className="font-semibold text-slate-900">{item.preset.name}</div>
                        <div className="text-slate-500 mt-0.5">
                          <span className="font-mono">themes/{item.preset.id}.json</span>
                          <span className="mx-1.5 text-slate-300" aria-hidden="true">·</span>
                          <span>{item.preset.colorScheme === 'light' ? 'Hell' : 'Dunkel'}</span>
                          <span className="mx-1.5 text-slate-300" aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">v{item.version}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-1">
                          {[
                            item.preset.tokens['--sl-bg-canvas'],
                            item.preset.tokens['--sl-bg-surface'],
                            item.preset.tokens['--sl-accent'],
                            item.preset.tokens['--sl-text-heading'],
                          ].map((hex, i) => (
                            <span
                              key={i}
                              title={hex}
                              className="w-5 h-5 rounded border border-slate-300 inline-block shrink-0"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-slate-600">
                        <div>
                          {item.preset.style.cardStyle} / {item.preset.backdrop.type}
                        </div>
                        <div className="font-mono text-[11px] text-slate-500 mt-0.5">
                          {item.preset.typography.display} · {item.preset.typography.sans}
                        </div>
                      </td>
                      <td className="py-3 px-3 font-mono tabular-nums text-[11px] text-slate-600">
                        {sha ? `${sha.slice(0, 12)}…` : 'Berechne…'}
                      </td>
                      <td className="py-3 px-3 text-right whitespace-nowrap">
                        {res?.valid ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                            <Check className="w-3.5 h-3.5" />
                            Gültig
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-red-700 font-medium tabular-nums">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            {res?.errors.length ?? 0} Fehler
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => onSelectPreview(item.preset.id)}
                            title="Live-Vorschau öffnen"
                            className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onSelectEdit(item.preset.id)}
                            title="Theme bearbeiten"
                            className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDuplicateTheme(item.preset.id)}
                            title="Theme duplizieren"
                            className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteTheme(item.preset.id)}
                            disabled={themes.length <= 1}
                            title="Theme entfernen"
                            className="p-1.5 text-slate-500 hover:text-red-700 hover:bg-red-50 disabled:opacity-30 rounded-md transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
