import { writeFileSync, mkdirSync, existsSync, copyFileSync, readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import type { Locale } from '@/locales/types';
import { LOCALES } from '@/locales/types';
import en from '@/locales/en';
import kk from '@/locales/kk';
import ru from '@/locales/ru';
import ja from '@/locales/ja';
import { baseShell, PAGES, pagePath, type PageId } from '@/builder/shell';
import { PAGE_RENDERERS } from '@/builder/pages';

const localeMap: Record<string, Locale> = { en, kk, ru, ja };

const OUT_DIR = resolve(process.cwd(), 'release');
const ASSETS_DIR = resolve(OUT_DIR, 'assets');

const cssSource = resolve(process.cwd(), 'src/builder/site.css');
if (!existsSync(cssSource)) {
  throw new Error(`Missing required stylesheet: ${cssSource}`);
}
const CSS = readFileSync(cssSource, 'utf8');
const PUBLIC_ASSETS = [
  'nurdana-portrait.webp',
  'diastolic-blood-pressure.webp',
  'magazine-cover.webp',
  'team-photo.webp',
  'chapter-13-slide.webp',
  'genius-cup-poster.webp',
  'twin-peaks.webp',
  'blue-rose.webp',
  'swans.webp',
  'textures.webp',
];

function write(relPath: string, content: string): void {
  const target = resolve(OUT_DIR, relPath);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, content, 'utf8');
}

mkdirSync(ASSETS_DIR, { recursive: true });
write('assets/site.css', CSS);

const availableAssets = new Set<string>();
for (const asset of PUBLIC_ASSETS) {
  const source = resolve(process.cwd(), 'public', asset);
  if (existsSync(source)) {
    copyFileSync(source, resolve(ASSETS_DIR, asset));
    availableAssets.add(asset);
  }
}

for (const code of LOCALES) {
  const locale = localeMap[code];
  for (const page of PAGES) {
    const body = PAGE_RENDERERS[page as PageId](locale, availableAssets);
    const meta = locale.meta[page];
    const html = baseShell(locale, page, meta.title, meta.description, body);
    write(pagePath(page, code).replace(/^\//, ''), html);
  }
}

console.log(`Static site written to ${OUT_DIR}`);
