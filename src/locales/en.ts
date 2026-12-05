import type { Locale } from './types';

const en: Locale = {
  code: 'en',
  label: 'English',
  htmlLang: 'en',
  meta: {
    siteTitle: 'Nurdana Turlybekova — Portfolio',
    home: {
      title: 'Nurdana Turlybekova — Home',
      description:
        'Portfolio of Nurdana Turlybekova, Information Systems in Business student at KBTU. Introduction, projects Sanelia and «Ғақлия ғаламы», and digital collages.',
    },
    about: {
      title: 'About — Nurdana Turlybekova',
      description:
        'Third-year KBTU student in Information Systems in Business. Interests in bioinformatics, Abai studies and statistical analysis of vaccine research data.',
    },
    projects: {
      title: 'Projects — Nurdana Turlybekova',
      description:
        'Sanelia coursework project in R and R Markdown, and «Ғақлия ғаламы», a team magazine project led by Nurdana Turlybekova.',
    },
    sanelia: {
      title: 'Sanelia — Nurdana Turlybekova',
      description:
        'A dedicated Sanelia case: an educational-data coursework project using R and R Markdown in RStudio to compare diastolic blood pressure descriptively at baseline and day 28.',
    },
    gakliya: {
      title: '«Ғақлия ғаламы» — Nurdana Turlybekova',
      description:
        'A dedicated case for «Ғақлия ғаламы», an Abai studies magazine project where Nurdana Turlybekova led a team of 12 and hosted the presentation.',
    },
    collages: {
      title: 'Collages — Nurdana Turlybekova',
      description:
        'Digital collage work in Canva and Picsart, influenced by David Lynch and Twin Peaks. Includes the Genius Cup poster for a StudEx detective quiz.',
    },
    contact: {
      title: 'Contact — Nurdana Turlybekova',
      description: 'GitHub and LinkedIn profiles of Nurdana Turlybekova, and a short privacy statement.',
    },
  },
  nav: {
    home: 'Home',
    about: 'About',
    projects: 'Projects',
    collages: 'Collages',
    contact: 'Contact',
    language: 'Language',
    primary: 'Primary navigation',
  },
  common: {
    backHome: 'Back to home',
    backProjects: 'Back to projects',
    skipToContent: 'Skip to content',
    figureCaption: 'Photo strip',
    assetSlotNote:
      'This is a reserved image slot. The actual file has not been added yet, so no image is loaded here.',
    footer: '© 2026 Nurdana Turlybekova · KBTU Software Engineering · TSIS #01',
  },
  home: {
    greeting: 'Hello, I am',
    intro:
      'I’m a third-year Information Systems in Business student at KBTU. I like tidy data, quiet design and magazines that people actually read.',
    viewSanelia: 'View Sanelia',
    viewCollages: 'View Collages',
    featuredTitle: 'Featured',
    saneliaCard: 'Sanelia — a coursework project in R with educational data.',
    collagesCard: 'Collages — digital photo collages in Canva and Picsart.',
    open: 'Open',
  },
  about: {
    heading: 'About me',
    paragraphs: [
      'I am Nurdana Turlybekova, a third-year student at KBTU studying Information Systems in Business.',
      'Before university I attended Akhmet Baitursynuly School in Zhetysai.',
      'Outside my main coursework, I am interested in bioinformatics and in Abai studies.',
      'Looking ahead, I would like to work on statistical analysis of vaccine research data.',
    ],
    factsTitle: 'At a glance',
    facts: [
      { label: 'University', value: 'KBTU (Kazakh-British Technical University)' },
      { label: 'Programme', value: 'Information Systems in Business, third year' },
      { label: 'School', value: 'Akhmet Baitursynuly School, Zhetysai' },
      { label: 'Interests', value: 'Bioinformatics, Abai studies, statistical analysis of vaccine research data' },
    ],
  },
  projects: {
    heading: 'Projects',
    sanelia: {
      name: 'Sanelia',
      role: 'Coursework project',
      paragraphs: [
        'Sanelia was a coursework project built with educational data.',
        'I used R and R Markdown in RStudio to visualise diastolic blood pressure at baseline and at day 28.',
        'The comparison is presented as descriptive only; no causal claims are made.',
      ],
      chartCaption: 'Diastolic blood pressure: baseline vs day 28 (descriptive comparison)',
      toolsLabel: 'Tools',
      tools: ['R', 'R Markdown', 'RStudio'],
      openCase: 'Read the Sanelia case',
    },
    gakliya: {
      name: '«Ғақлия ғаламы»',
      role: 'Team magazine project',
      paragraphs: [
        'I led a team of 12 on this magazine project.',
        'I planned the magazine content and assigned work based on each teammate’s strengths.',
        'I also wrote the launch script and hosted the presentation.',
      ],
      toolsLabel: 'My role',
      tools: ['Team lead (12 people)', 'Content planning', 'Task assignment', 'Launch script', 'Presenter'],
      openCase: 'Read the magazine case',
    },
    figureCaption: 'Chart',
  },
  collages: {
    heading: 'Collages',
    paragraphs: [
      'I make digital collages in Canva and Picsart.',
      'My work is influenced by David Lynch and Twin Peaks: quiet frames, sudden colour, strange calm.',
      'The Genius Cup poster below was designed for a StudEx detective quiz.',
    ],
    geniusCupTitle: 'Genius Cup',
    geniusCupText: 'Poster designed for a StudEx detective quiz.',
    galleryLabel: 'Collage gallery',
    stripCaption: 'Purikura-style photo strip',
  },
  contact: {
    heading: 'Contact',
    intro: 'The best way to reach me is through my profiles below.',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    privacyTitle: 'Privacy statement',
    privacyText:
      'This is a static website with no login, no database and no contact form. It does not collect, store or transmit any personal data. The only links on this page lead to my public GitHub and LinkedIn profiles, which have their own privacy policies.',
  },
  a11y: {
    portraitAlt: 'Portrait of Nurdana Turlybekova',
    portraitCaption: 'Self-portrait of Nurdana Turlybekova',
    saneliaChartAlt: 'Chart comparing diastolic blood pressure distributions at baseline and day 28 in the Sanelia coursework project',
    saneliaChartCaption: 'Sanelia chart: diastolic blood pressure at baseline and day 28 (descriptive comparison)',
    gakliyaCoverAlt: 'Cover of the «Ғақлия ғаламы» magazine, an Abai studies team project',
    gakliyaCoverCaption: '«Ғақлия ғаламы» magazine cover',
    gakliyaTeamAlt: 'Team photo from the «Ғақлия ғаламы» magazine project',
    gakliyaTeamCaption: 'The «Ғақлия ғаламы» team after the presentation',
    gakliyaSlideAlt:
      'Starry night presentation slide for «Ғақлия ғаламы» showing twelve numbered chapter cards from 01 to 12 above a gold card titled 13 Оқырманның ісі, reading Авторы — осы залда отырған әр адам',
    gakliyaSlideCaption: '«Ғақлия ғаламы» — Chapter 13 presentation slide («Оқырманның ісі»)',
    geniusCupAlt: 'Genius Cup poster designed for a StudEx detective quiz',
    geniusCupCaption: 'Genius Cup poster for a StudEx detective quiz',
    twinPeaksAlt:
      'Crimson halftone digital collage titled Twin Peaks featuring a screaming portrait of Laura Palmer with a red rose cutout over one eye, repeated cursive Laura Palmer lettering, and a dark halftone figure at the bottom left',
    twinPeaksCaption: 'Twin Peaks — crimson halftone collage',
    blueRoseAlt:
      'Surreal mixed-media portrait collage on a white background featuring a stylized face with red lips, a skull and blue rose at the top, a yellow WARNING You are being WATCHED sign, pink flowers, crystals, striped top, star socks, framed silver eye, and a green hunting frieze',
    blueRoseCaption: 'Blue Rose — surreal portrait collage',
    swansAlt:
      'Digital scrapbook collage centered on a pink card with two facing white swans and affirmative text, surrounded by a jeweled butterfly, black-and-white photo strip, reading figure, white kitten, stack of books, apple slice, unicorn, and golden scrollwork',
    swansCaption: 'Swans — pink scrapbook collage',
    texturesAlt:
      'Digital texture collage with pink ornamental flourishes, three top swatches of zebra stripes, feathers, and dalmatian spots, layered purple, black, and brown watercolor bands, an ornate rose mirror, stacked jeweled bangles, and a red raspberry',
    texturesCaption: 'Textures — watercolor and tactile collage',
  },
};

export default en;
