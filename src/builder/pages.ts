import type { Locale } from '@/locales/types';
import type { PageId } from '@/builder/shell';
import { pagePath, GITHUB_URL, LINKEDIN_URL } from '@/builder/shell';

const ASSET_DIMENSIONS: Record<string, { width: number; height: number }> = {
  'nurdana-portrait.webp': { width: 1200, height: 800 },
  'diastolic-blood-pressure.webp': { width: 966, height: 605 },
  'magazine-cover.webp': { width: 952, height: 1440 },
  'team-photo.webp': { width: 1440, height: 1080 },
  'chapter-13-slide.webp': { width: 1024, height: 577 },
  'genius-cup-poster.webp': { width: 1152, height: 1440 },
  'twin-peaks.webp': { width: 819, height: 1024 },
  'blue-rose.webp': { width: 742, height: 1024 },
  'swans.webp': { width: 761, height: 1024 },
  'textures.webp': { width: 718, height: 1024 },
};

interface ImageOptions {
  lazy?: boolean;
}

function imageFigure(
  source: string,
  alt: string,
  caption: string,
  className = '',
  options: ImageOptions = {},
): string {
  const filename = source.split('/').pop() ?? '';
  const dims = ASSET_DIMENSIONS[filename];
  const dimAttrs = dims ? ` width="${dims.width}" height="${dims.height}"` : '';
  const lazyAttr = options.lazy ? ' loading="lazy"' : '';
  return `      <figure class="portfolio-figure${className ? ` ${className}` : ''}">
        <img class="portfolio-image" src="${source}" alt="${alt}"${dimAttrs}${lazyAttr} decoding="async">
        <figcaption>${caption}</figcaption>
      </figure>`;
}

function assetFigure(
  l: Locale,
  availableAssets: ReadonlySet<string>,
  filename: string,
  alt: string,
  caption: string,
  className = '',
  wideSlot = false,
  options: ImageOptions = {},
): string {
  if (availableAssets.has(filename)) {
    return imageFigure(`/assets/${filename}`, alt, caption, className, options);
  }
  const slotClass = wideSlot ? 'asset-slot asset-slot--wide' : 'asset-slot';
  return `      <figure class="portfolio-figure${className ? ` ${className}` : ''}">
        <div class="${slotClass}" role="img" aria-label="${alt}">
          <div>
            <span class="asset-slot__label">${caption}</span>
            <p>${l.common.assetSlotNote} (${filename})</p>
          </div>
        </div>
        <figcaption>${caption}</figcaption>
      </figure>`;
}

export function renderHome(l: Locale): string {
  const { home, a11y } = l;
  return `    <section class="hero" aria-labelledby="home-heading">
      <div class="hero__text">
        <p class="hero__greeting">${home.greeting}</p>
        <h1 id="home-heading" class="hero__name"><span>Nurdana Turlybekova</span></h1>
        <p>${home.intro}</p>
        <div class="hero__buttons">
          <a class="btn" href="${pagePath('sanelia', l.code)}">${home.viewSanelia}</a>
          <a class="btn" href="${pagePath('collages', l.code)}">${home.viewCollages}</a>
        </div>
      </div>
      <aside class="purikura" aria-label="${a11y.portraitAlt}">
        <div class="purikura__frame">
${imageFigure('/assets/nurdana-portrait.webp', a11y.portraitAlt, a11y.portraitCaption, 'portfolio-figure--portrait')}
        </div>
      </aside>
    </section>
    <section class="featured" id="featured" aria-labelledby="featured-heading">
      <h2 id="featured-heading" class="sr-only">${home.featuredTitle}</h2>
      <article class="card card--lavender">
        <span class="badge">Sanelia</span>
        <h3>Sanelia</h3>
        <p>${home.saneliaCard}</p>
        <a class="btn" href="${pagePath('sanelia', l.code)}">${home.open}</a>
      </article>
      <article class="card card--pink">
        <span class="badge">${l.collages.heading}</span>
        <h3>${l.collages.heading}</h3>
        <p>${home.collagesCard}</p>
        <a class="btn" href="${pagePath('collages', l.code)}">${home.open}</a>
      </article>
    </section>
`;
}

export function renderAbout(l: Locale): string {
  const { about } = l;
  const paragraphs = about.paragraphs.map((p) => `        <p>${p}</p>`).join('\n');
  const facts = about.facts
    .map((f) => `          <li><span class="label">${f.label}</span><span>${f.value}</span></li>`)
    .join('\n');
  return `    <section class="card" aria-labelledby="about-heading">
      <h1 id="about-heading" class="page-title"><span class="underline">${about.heading}</span></h1>
${paragraphs}
    </section>
    <section class="card card--lavender" aria-labelledby="about-facts">
      <h2 id="about-facts">${about.factsTitle}</h2>
      <ul class="facts">
${facts}
      </ul>
    </section>
`;
}

export function renderProjects(l: Locale): string {
  const { projects } = l;
  const saneliaParas = projects.sanelia.paragraphs.map((p) => `            <p>${p}</p>`).join('\n');
  const saneliaTools = projects.sanelia.tools.map((t) => `              <li>${t}</li>`).join('\n');
  const gakliyaParas = projects.gakliya.paragraphs.map((p) => `            <p>${p}</p>`).join('\n');
  const gakliyaTools = projects.gakliya.tools.map((t) => `              <li>${t}</li>`).join('\n');
  return `    <h1 class="page-title"><span class="underline">${projects.heading}</span></h1>
    <div class="case-index-grid">
      <article class="card" aria-labelledby="sanelia-heading">
        <span class="badge">${projects.sanelia.role}</span>
        <h2 id="sanelia-heading">${projects.sanelia.name}</h2>
${saneliaParas}
        <h3>${projects.sanelia.toolsLabel}</h3>
        <ul class="chips">
${saneliaTools}
        </ul>
        <a class="btn" href="${pagePath('sanelia', l.code)}">${projects.sanelia.openCase}</a>
      </article>
      <article class="card card--pink" aria-labelledby="gakliya-heading">
        <span class="badge">${projects.gakliya.role}</span>
        <h2 id="gakliya-heading">${projects.gakliya.name}</h2>
${gakliyaParas}
        <h3>${projects.gakliya.toolsLabel}</h3>
        <ul class="chips chips--pink">
${gakliyaTools}
        </ul>
        <a class="btn" href="${pagePath('gakliya', l.code)}">${projects.gakliya.openCase}</a>
      </article>
    </div>
`;
}

export function renderSanelia(l: Locale): string {
  const { projects, a11y, common } = l;
  const paragraphs = projects.sanelia.paragraphs.map((p) => `        <p>${p}</p>`).join('\n');
  const tools = projects.sanelia.tools.map((t) => `          <li>${t}</li>`).join('\n');
  return `    <a class="back-link" href="${pagePath('projects', l.code)}">← ${common.backProjects}</a>
    <section class="card" aria-labelledby="sanelia-case-heading">
      <span class="badge">${projects.sanelia.role}</span>
      <h1 id="sanelia-case-heading" class="page-title"><span class="underline">${projects.sanelia.name}</span></h1>
${paragraphs}
      <h2>${projects.sanelia.toolsLabel}</h2>
      <ul class="chips">
${tools}
      </ul>
    </section>
    <section class="card card--lavender" aria-labelledby="sanelia-chart-heading">
      <h2 id="sanelia-chart-heading">${a11y.saneliaChartCaption}</h2>
${imageFigure('/assets/diastolic-blood-pressure.webp', a11y.saneliaChartAlt, a11y.saneliaChartCaption, 'portfolio-figure--chart')}
    </section>
`;
}

export function renderGakliya(l: Locale, availableAssets: ReadonlySet<string> = new Set()): string {
  const { projects, a11y, common } = l;
  const paragraphs = projects.gakliya.paragraphs.map((p) => `        <p>${p}</p>`).join('\n');
  const tools = projects.gakliya.tools.map((t) => `          <li>${t}</li>`).join('\n');
  return `    <a class="back-link" href="${pagePath('projects', l.code)}">← ${common.backProjects}</a>
    <section class="card card--pink" aria-labelledby="gakliya-case-heading">
      <span class="badge">${projects.gakliya.role}</span>
      <h1 id="gakliya-case-heading" class="page-title"><span class="underline">${projects.gakliya.name}</span></h1>
${paragraphs}
      <h2>${projects.gakliya.toolsLabel}</h2>
      <ul class="chips chips--pink">
${tools}
      </ul>
    </section>
    <section class="case-gallery" aria-label="${projects.gakliya.name}">
      <div class="card">
${imageFigure('/assets/magazine-cover.webp', a11y.gakliyaCoverAlt, a11y.gakliyaCoverCaption, 'portfolio-figure--cover')}
      </div>
      <div class="card card--lavender">
${imageFigure('/assets/team-photo.webp', a11y.gakliyaTeamAlt, a11y.gakliyaTeamCaption, 'portfolio-figure--team', { lazy: true })}
      </div>
      <div class="card card--wide">
${assetFigure(l, availableAssets, 'chapter-13-slide.webp', a11y.gakliyaSlideAlt, a11y.gakliyaSlideCaption, 'portfolio-figure--slide', true, { lazy: true })}
      </div>
    </section>
`;
}

export function renderCollages(l: Locale, availableAssets: ReadonlySet<string> = new Set()): string {
  const { collages, a11y } = l;
  const paragraphs = collages.paragraphs.map((p) => `        <p>${p}</p>`).join('\n');
  return `    <section class="card" aria-labelledby="collages-heading">
      <h1 id="collages-heading" class="page-title"><span class="underline">${collages.heading}</span></h1>
${paragraphs}
    </section>
    <section class="card card--lavender" aria-labelledby="genius-cup-heading">
      <h2 id="genius-cup-heading">${collages.geniusCupTitle}</h2>
      <p>${collages.geniusCupText}</p>
${imageFigure('/assets/genius-cup-poster.webp', a11y.geniusCupAlt, a11y.geniusCupCaption, 'portfolio-figure--poster')}
    </section>
    <section class="case-gallery" aria-label="${collages.galleryLabel}">
      <div class="card card--pink">
${assetFigure(l, availableAssets, 'twin-peaks.webp', a11y.twinPeaksAlt, a11y.twinPeaksCaption, 'portfolio-figure--collage', false, { lazy: true })}
      </div>
      <div class="card card--lavender">
${assetFigure(l, availableAssets, 'blue-rose.webp', a11y.blueRoseAlt, a11y.blueRoseCaption, 'portfolio-figure--collage', false, { lazy: true })}
      </div>
      <div class="card">
${assetFigure(l, availableAssets, 'swans.webp', a11y.swansAlt, a11y.swansCaption, 'portfolio-figure--collage', false, { lazy: true })}
      </div>
      <div class="card card--pink">
${assetFigure(l, availableAssets, 'textures.webp', a11y.texturesAlt, a11y.texturesCaption, 'portfolio-figure--collage', false, { lazy: true })}
      </div>
    </section>
`;
}

export function renderContact(l: Locale): string {
  const { contact } = l;
  return `    <section class="card" aria-labelledby="contact-heading">
      <h1 id="contact-heading" class="page-title"><span class="underline">${contact.heading}</span></h1>
      <p>${contact.intro}</p>
      <div class="contact-links">
        <a class="btn" href="${GITHUB_URL}" rel="noopener noreferrer" target="_blank">${contact.github}</a>
        <a class="btn" href="${LINKEDIN_URL}" rel="noopener noreferrer" target="_blank">${contact.linkedin}</a>
      </div>
    </section>
    <section class="privacy" aria-labelledby="privacy-heading">
      <h2 id="privacy-heading">${contact.privacyTitle}</h2>
      <p>${contact.privacyText}</p>
    </section>
`;
}

export const PAGE_RENDERERS: Record<PageId, (l: Locale, availableAssets?: ReadonlySet<string>) => string> = {
  home: renderHome,
  about: renderAbout,
  projects: renderProjects,
  sanelia: renderSanelia,
  gakliya: renderGakliya,
  collages: renderCollages,
  contact: renderContact,
};
