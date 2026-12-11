import React, { useEffect, useState } from 'react';
import { Check, Copy, Download, FileCode2, FileJson, FileText, Terminal } from 'lucide-react';
import { downloadSingleFile } from '../lib/repoBuilder';
import type {
  CatalogIndexV1,
  CatalogValidationResult,
  GeneratedRepoFile,
  RepoSettings,
} from '../types/catalog';

interface RepoExplorerProps {
  files: GeneratedRepoFile[];
  catalog: CatalogIndexV1 | null;
  validation: CatalogValidationResult;
  settings: RepoSettings;
  onDownloadZip: () => void;
}

function fileIcon(file: GeneratedRepoFile) {
  if (file.language === 'json') return <FileJson className="w-3.5 h-3.5 text-sky-700 shrink-0" />;
  if (file.language === 'javascript' || file.language === 'yaml') {
    return <FileCode2 className="w-3.5 h-3.5 text-slate-600 shrink-0" />;
  }
  return <FileText className="w-3.5 h-3.5 text-slate-500 shrink-0" />;
}

export const RepoExplorer: React.FC<RepoExplorerProps> = ({
  files,
  catalog,
  validation,
  settings,
  onDownloadZip,
}) => {
  const [selectedPath, setSelectedPath] = useState<string>(files[0]?.path ?? 'catalog.json');
  const [copiedFile, setCopiedFile] = useState(false);
  const [copiedGit, setCopiedGit] = useState(false);

  useEffect(() => {
    if (!files.some((f) => f.path === selectedPath) && files.length > 0) {
      setSelectedPath(files[0].path);
    }
  }, [files, selectedPath]);

  const activeFile = files.find((f) => f.path === selectedPath) ?? files[0];
  const totalBytes = files.reduce((sum, f) => sum + f.byteSize, 0);

  const gitCommands = `unzip ${settings.repoName}.zip -d ${settings.repoName}
cd ${settings.repoName}
node scripts/validate-catalog.mjs
git init -b ${settings.branch}
git add .
git commit -m "chore: initial SidelineOS theme catalog (Theme Engine 2.0)"
git remote add origin https://github.com/${settings.owner}/${settings.repoName}.git
git push -u origin ${settings.branch}`;

  const copyText = async (text: string, setter: (v: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(text);
      setter(true);
      window.setTimeout(() => setter(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Generierte Repository-Struktur
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {files.length} statische Dateien · {(totalBytes / 1024).toFixed(2)} KB gesamt · Kein Build-Schritt, keine node_modules.
          </p>
        </div>
        <button
          type="button"
          onClick={onDownloadZip}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg whitespace-nowrap shrink-0 transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          {settings.repoName}.zip herunterladen
        </button>
      </div>

      {/* File Tree + Code Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-[270px_1fr] bg-white border border-slate-200 rounded-xl overflow-hidden">
        {/* File Tree */}
        <aside className="border-b lg:border-b-0 lg:border-r border-slate-200 bg-slate-50/70 p-3 flex flex-col gap-1">
          <div className="px-2 py-1 text-xs font-semibold text-slate-700">
            {settings.owner}/{settings.repoName}
          </div>
          {files.map((file) => {
            const active = activeFile?.path === file.path;
            return (
              <button
                key={file.path}
                type="button"
                onClick={() => setSelectedPath(file.path)}
                className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 text-left rounded-lg text-xs transition-colors ${
                  active
                    ? 'bg-white text-slate-900 font-medium border border-slate-200 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-transparent'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  {fileIcon(file)}
                  <span className="font-mono truncate">{file.path}</span>
                </span>
                <span className="font-mono tabular-nums text-[11px] text-slate-400 shrink-0">
                  {(file.byteSize / 1024).toFixed(1)}k
                </span>
              </button>
            );
          })}
        </aside>

        {/* Code Viewer */}
        {activeFile && (
          <div className="flex flex-col min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 bg-white">
              <div className="min-w-0">
                <div className="text-xs font-mono font-semibold text-slate-900 truncate">
                  {activeFile.path}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">{activeFile.description}</div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => copyText(activeFile.content, setCopiedFile)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg whitespace-nowrap shrink-0 transition-colors"
                >
                  {copiedFile ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copiedFile ? 'Kopiert' : 'Kopieren'}
                </button>
                <button
                  type="button"
                  onClick={() => downloadSingleFile(activeFile)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg whitespace-nowrap shrink-0 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Datei laden
                </button>
              </div>
            </div>

            <div className="overflow-auto max-h-[540px] bg-slate-950 text-slate-100 p-4 text-xs font-mono leading-relaxed">
              <pre className="m-0">
                {activeFile.content.split('\n').map((line, i) => (
                  <div key={i} className="table-row">
                    <span className="table-cell pr-4 text-right select-none text-slate-500 tabular-nums w-9">
                      {i + 1}
                    </span>
                    <span className="table-cell whitespace-pre">{line}</span>
                  </div>
                ))}
              </pre>
            </div>
          </div>
        )}
      </div>

      {/* SHA-256 Verification & Git Push Commands */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <section className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="text-sm font-semibold text-slate-900">SHA-256 Prüfsummen (UTF-8)</h2>
            <span className="text-xs text-slate-500">
              {validation.valid ? 'Validator OK' : `${validation.errors.length} Fehler offen`}
            </span>
          </div>
          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <th className="py-2 px-3 font-medium">Pfad</th>
                  <th className="py-2 px-3 font-medium">SHA-256</th>
                </tr>
              </thead>
              <tbody>
                {(catalog?.themes ?? []).map((entry) => (
                  <tr key={entry.id} className="border-t border-slate-100">
                    <td className="py-2 px-3 font-mono text-slate-800 whitespace-nowrap">
                      {entry.themePath}
                    </td>
                    <td className="py-2 px-3 font-mono text-[11px] text-slate-600 break-all">
                      {entry.sha256}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-slate-600" />
              <h2 className="text-sm font-semibold text-slate-900">Direkt zu GitHub pushen</h2>
            </div>
            <button
              type="button"
              onClick={() => copyText(gitCommands, setCopiedGit)}
              className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg whitespace-nowrap shrink-0 transition-colors"
            >
              {copiedGit ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedGit ? 'Kopiert' : 'Befehle kopieren'}
            </button>
          </div>
          <pre className="flex-1 bg-slate-950 text-slate-100 rounded-lg p-4 text-xs font-mono leading-relaxed overflow-x-auto m-0">
            {gitCommands}
          </pre>
        </section>
      </div>
    </div>
  );
};
