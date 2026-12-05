import type { Locale } from '@/locales/types';
import { LOCALES, DEFAULT_LOCALE, type LocaleCode } from '@/locales/types';

export const PAGES = ['home', 'about', 'projects', 'sanelia', 'gakliya', 'collages', 'contact'] as const;
export const NAV_PAGES = ['home', 'about', 'projects', 'collages', 'contact'] as const;
export type PageId = (typeof PAGES)[number];

const GITHUB_URL = 'https://github.com/nurdanayo';
const LINKEDIN_URL = 'https://www.linkedin.com/in/nurdana-turlybekova-b32919301/';

export function pagePath(page: PageId, locale: LocaleCode): string {
  if (locale === DEFAULT_LOCALE) {
    return page === 'home' ? '/index.html' : `/${page}.html`;
  }
  return `/${locale}/${page === 'home' ? 'home' : `${page}`}.html`;
}

export function localeSwitchUrl(currentPage: PageId, target: LocaleCode): string {
  return pagePath(currentPage, target);
}

export function hrefLangAlternates(currentPage: PageId): string {
  return LOCALES.map((code) => {
    const href = pagePath(currentPage, code);
    const xDefault = code === DEFAULT_LOCALE ? ' x-default' : '';
    return `    <link rel="alternate" hreflang="${code}" href="${href}"${xDefault}>`;
  }).join('\n');
}

export function baseShell(
  locale: Locale,
  page: PageId,
  docTitle: string,
  description: string,
  bodyHtml: string,
): string {
  const nav = NAV_PAGES.map((p) => {
    const active = p === page;
    const cls = active ? 'nav-link nav-link--active' : 'nav-link';
    return `        <a class="${cls}" href="${pagePath(p, locale.code)}" ${
      active ? 'aria-current="page"' : ''
    }>${locale.nav[p]}</a>`;
  }).join('\n');

  const langLinks = LOCALES.map((code) => {
    const active = code === locale.code;
    return `        <a class="lang-link${active ? ' lang-link--active' : ''}" ${
      active ? 'aria-current="true"' : ''
    } hreflang="${code}" href="${localeSwitchUrl(page, code)}">${code.toUpperCase()}</a>`;
  }).join('\n');

  return `<!DOCTYPE html>
<html lang="${locale.htmlLang}">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${docTitle}</title>
    <meta name="description" content="${description}">
    <meta name="author" content="Nurdana Turlybekova">
    <meta name="generator" content="static site builder">
${hrefLangAlternates(page)}
    <link rel="stylesheet" href="/assets/site.css">
  </head>
  <body>
    <a class="skip-link" href="#main">${locale.common.skipToContent}</a>
    <div class="marquee" aria-hidden="true">
      <span>✿ ✿ ✿ &nbsp; ${locale.meta.siteTitle} &nbsp; ✿ ✿ ✿ &nbsp; ✿ ✿ ✿ &nbsp; ${locale.meta.siteTitle} &nbsp; ✿ ✿ ✿</span>
    </div>
    <header class="site-header">
      <div class="wrap header-inner">
        <a class="brand" href="${pagePath('home', locale.code)}">
          <span class="brand__mark" aria-hidden="true">NT</span>
          <span class="brand__text">Nurdana Turlybekova</span>
        </a>
        <nav class="site-nav" aria-label="${locale.nav.primary}">
${nav}
        </nav>
      </div>
    </header>
    <div class="lang-bar">
      <div class="wrap lang-bar__inner">
        <span class="lang-bar__label">${locale.nav.language}:</span>
        <nav class="lang-list" aria-label="${locale.nav.language}">
${langLinks}
        </nav>
      </div>
    </div>
    <main id="main" class="wrap">
${bodyHtml}
    </main>
    <footer class="site-footer">
      <div class="wrap footer-inner">
        <p>${locale.common.footer}</p>
        <p class="footer-links">
          <a href="${GITHUB_URL}" rel="noopener noreferrer" target="_blank">GitHub</a>
          <span aria-hidden="true">·</span>
          <a href="${LINKEDIN_URL}" rel="noopener noreferrer" target="_blank">LinkedIn</a>
        </p>
      </div>
    </footer>
  </body>
</html>
`;
}

export { GITHUB_URL, LINKEDIN_URL };
