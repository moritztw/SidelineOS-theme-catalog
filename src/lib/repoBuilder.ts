import JSZip from 'jszip';
import {
  AI_HANDSHAKE_MD,
  buildReadmeMd,
  buildValidateWorkflowYml,
  LICENSE_TEXT,
  THEME_VORLAGE,
  VALIDATE_CATALOG_MJS,
} from '../data/repoTemplates';
import type {
  CatalogIndexV1,
  GeneratedRepoFile,
  ManagedTheme,
  RepoSettings,
} from '../types/catalog';
import { buildCatalogIndex, serializeJsonFile, utf8ByteLength } from './validator';

export interface BuiltRepository {
  catalog: CatalogIndexV1;
  files: GeneratedRepoFile[];
}

function makeFile(
  path: string,
  content: string,
  language: GeneratedRepoFile['language'],
  description: string
): GeneratedRepoFile {
  return {
    path,
    content,
    language,
    description,
    byteSize: utf8ByteLength(content),
  };
}

export async function buildRepositoryFiles(
  themes: ManagedTheme[],
  settings: RepoSettings,
  generatedAt: string
): Promise<BuiltRepository> {
  const catalog = await buildCatalogIndex(themes, generatedAt);
  const catalogContent = serializeJsonFile(catalog);
  const vorlageContent = serializeJsonFile(THEME_VORLAGE);

  const files: GeneratedRepoFile[] = [
    makeFile(
      'catalog.json',
      catalogContent,
      'json',
      'Katalog-Index (schemaVersion: 1) mit SHA-256-Prüfsummen aller Themes'
    ),
    makeFile(
      'README.md',
      buildReadmeMd(settings, themes),
      'markdown',
      'Dokumentation, Live-Katalog-URL und Einreichungsanleitung'
    ),
    makeFile(
      'AI_HANDSHAKE.md',
      AI_HANDSHAKE_MD,
      'markdown',
      'Kompakte Spezifikation für Contributoren und KI-Assistenten'
    ),
    makeFile(
      'LICENSE',
      LICENSE_TEXT,
      'text',
      `Lizenzdatei (${settings.license})`
    ),
    makeFile(
      '.github/workflows/validate.yml',
      buildValidateWorkflowYml(settings.branch),
      'yaml',
      'GitHub-Actions-CI zur automatischen Katalog-, Token-, WCAG- und SHA-256-Prüfung'
    ),
    makeFile(
      'scripts/validate-catalog.mjs',
      VALIDATE_CATALOG_MJS,
      'javascript',
      'Abhängigkeitsfreier Node.js-Validator (>= 20) inkl. --update-hashes'
    ),
    makeFile(
      'themes/_vorlage.json',
      vorlageContent,
      'json',
      'Offizielle Vorlage für neue SidelineOS Theme-Engine-2.0-Presets'
    ),
  ];

  for (const item of themes) {
    const json = serializeJsonFile(item.preset);
    files.push(
      makeFile(
        `themes/${item.preset.id}.json`,
        json,
        'json',
        `${item.preset.name} — ${item.preset.colorScheme === 'light' ? 'Hell' : 'Dunkel'} (v${item.version})`
      )
    );
  }

  return { catalog, files };
}

export async function downloadRepositoryZip(
  files: GeneratedRepoFile[],
  repoName: string
): Promise<void> {
  const zip = new JSZip();
  for (const file of files) {
    zip.file(file.path, file.content);
  }
  const blob = await zip.generateAsync({ type: 'blob' });
  const safeName = repoName.trim().replace(/[^a-zA-Z0-9._-]/g, '-') || 'SidelineOS-theme-catalog';
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${safeName}.zip`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadSingleFile(file: GeneratedRepoFile): void {
  const blob = new Blob([file.content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = file.path.split('/').pop() || 'file.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
