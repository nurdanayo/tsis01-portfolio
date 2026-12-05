# Nurdana Turlybekova — Personal Portfolio

A fully static, four-locale personal portfolio built for **KBTU Software Engineering TSIS #01**.
No login, no database, no contact form — just clean, semantic HTML you can upload to any
static host (for example an InfinityFree subdomain) and serve over HTTPS.

## Locales

The site is fully localised (navigation, buttons, captions, alt text and page metadata) in:

- Kazakh (`kk`)
- Russian (`ru`)
- English (`en`, default)
- Japanese (`ja`)

Each locale gets its own URL prefix so URLs stay shareable and indexable:

```
/index.html            (English home, default)
/about.html            (English about)
/kk/home.html          (Kazakh home)
/ru/projects.html      (Russian projects)
/ja/collages.html      (Japanese collages)
... etc
```

A language bar on every page links to the **same page** in the other languages, and each
document carries `hreflang` alternates plus the correct `lang` attribute.

## Pages

| Page | Contents |
| --- | --- |
| Home | Short introduction, purikura-style portrait area, two featured cards (Sanelia, Collages) |
| About | Third-year KBTU student (Information Systems in Business), Akhmet Baitursynuly School in Zhetysai, interests in bioinformatics and Abai studies, future interest in statistical analysis of vaccine research data |
| Projects | Index linking to dedicated Sanelia and «Ғақлия ғаламы» case pages |
| Sanelia | R / R Markdown in RStudio, supplied diastolic blood pressure chart, descriptive baseline vs day-28 comparison — no causal claims |
| «Ғақлия ғаламы» | Supplied magazine cover and team photo; led a 12-person team, planned content, assigned work by strengths, wrote the launch script, hosted the presentation |
| Collages | Digital collage work in Canva and Picsart, influenced by David Lynch and Twin Peaks; supplied Genius Cup poster for a StudEx detective quiz |
| Contact | GitHub and LinkedIn links plus a short privacy statement matching the static, form-free implementation |

## Build commands

```bash
npm install          # install dependencies
npm run site         # generate the static site into ./release
npm run typecheck    # optional: verify TypeScript types
npm run build        # optional: verify the default Vite app still builds
```

The generator script is `src/builder/generate.ts`. It writes one HTML file per page per
locale into `./release`, plus a shared stylesheet at `release/assets/site.css`.

## Release directory

Upload the **contents of `release/`** to your web host's public folder (on InfinityFree that
is usually the `htdocs` directory of your subdomain). After uploading, visit
`https://<your-subdomain>/index.html` over HTTPS to confirm it loads.

### Supplied assets

The five supplied WebP files are copied into `release/assets/` by `npm run site` and used as
real local images with localized captions and meaningful alt text:

- `nurdana-portrait.webp` — Home portrait
- `diastolic-blood-pressure.webp` — Sanelia case chart
- `magazine-cover.webp` — «Ғақлия ғаламы» case cover
- `team-photo.webp` — «Ғақлия ғаламы» case team photo
- `genius-cup-poster.webp` — Genius Cup gallery entry

No remote image requests or placeholder image slots remain for these entries.

### Deployment note for InfinityFree

InfinityFree serves files as-is, so `/kk/home.html` works out of the box. If your host
needs a "default document" setting, point it at `index.html`.

## Privacy

The site is static: no cookies, no analytics, no forms, no data collection. The only
outbound links are public GitHub and LinkedIn profiles. Personal identifiers, grades,
participant-level data and credentials are intentionally kept off the site.

## Verification checklist

- [ ] All 4 locales render with correct `<html lang>`
- [ ] Language switcher keeps the current page
- [ ] No horizontal overflow at 360 px and 1280 px
- [x] Supplied portrait, chart, magazine cover, team photo and poster are present in `release/assets/` and referenced by the right pages
- [ ] Sanelia text is descriptive only, no causal language
- [ ] Upload `release/` contents to InfinityFree and confirm HTTPS loads
