# Project memory

## Product intent & audience

- Personal portfolio for Nurdana Turlybekova, built as KBTU Software Engineering TSIS #01 deliverable.
- Primary audiences: course instructor and prospective internship reviewers.
- Five pages: Home, About, Projects (Sanelia, «Ғақлия ғаламы»), Collages (incl. Genius Cup poster), Contact.
- Static-only release: no login, database, or contact form. Target hosting: InfinityFree subdomain over HTTPS.
- Content boundary: no invented projects, achievements, or personal details; no grades, participant-level data, or credentials on the public site.

## Brand personality & voice

- Personal, earnest, academic-but-warm early-2000s personal-site vibe.
- Analytical tone for project write-ups: Sanelia results framed as descriptive only, no causal claims.

## Visual design & UX direction

- Palette: lavender #C8A6F4, pink #FF9DCE, charcoal #17151E, silver gray #A7A4B0.
- Early-2000s styling with purikura-inspired photo strips; marquee ribbon, dashed photo-strip frames.
- Desktop: portrait beside intro, two featured cards side by side. Mobile: stacked intro → portrait → cards.
- Charts get light backgrounds; project text optimized for readability.
- Accessibility: visible keyboard focus, readable contrast, no horizontal overflow at 360 px or 1280 px.

## Decisions, constraints & rationale

- Localization: four locales (kk, ru, en, ja) with separate URLs — English at root, others under `/kk/`, `/ru/`, `/ja/`. Locale content lives in separate files; shared template generates all pages. Language switcher preserves current page; correct `lang`/`hreflang`/UTF-8.
- Static site generator (`npm run site`) produces output in `release/` (upload contents to InfinityFree `htdocs`). Vite React dev scaffolding kept out of the release; typecheck (`npm run typecheck`) and `npm run build` both pass.
- Missing assets rendered as clearly labeled styled text slots to avoid broken image requests (real portrait, Sanelia chart, Genius Cup poster not yet provided).
- Only supplied artwork/photos used; lucide-react for icons per `.bolt/prompt`.

## Open questions & assumptions

- Real assets (portrait, Sanelia BP chart, Genius Cup poster) not yet supplied — slots await files; chart light-background must be rechecked once real image is added.
- InfinityFree HTTPS deployment not yet verified.
- Whether `robots noindex` should stay removed (deliberately made site findable).