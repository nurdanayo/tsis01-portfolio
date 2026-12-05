export interface Fact {
  label: string;
  value: string;
}

export interface Locale {
  code: 'en' | 'kk' | 'ru' | 'ja';
  label: string;
  htmlLang: string;
  meta: { siteTitle: string } & Record<
    'home' | 'about' | 'projects' | 'sanelia' | 'gakliya' | 'collages' | 'contact',
    { title: string; description: string }
  >;
  nav: Record<'home' | 'about' | 'projects' | 'collages' | 'contact' | 'language' | 'primary', string>;
  common: {
    backHome: string;
    backProjects: string;
    skipToContent: string;
    figureCaption: string;
    assetSlotNote: string;
    footer: string;
  };
  home: {
    greeting: string;
    intro: string;
    viewSanelia: string;
    viewCollages: string;
    featuredTitle: string;
    saneliaCard: string;
    collagesCard: string;
    open: string;
  };
  about: {
    heading: string;
    paragraphs: string[];
    factsTitle: string;
    facts: Fact[];
  };
  projects: {
    heading: string;
    sanelia: {
      name: string;
      role: string;
      paragraphs: string[];
      chartCaption: string;
      toolsLabel: string;
      tools: string[];
      openCase: string;
    };
    gakliya: {
      name: string;
      role: string;
      paragraphs: string[];
      toolsLabel: string;
      tools: string[];
      openCase: string;
    };
    figureCaption: string;
  };
  collages: {
    heading: string;
    paragraphs: string[];
    geniusCupTitle: string;
    geniusCupText: string;
    galleryLabel: string;
    stripCaption: string;
  };
  contact: {
    heading: string;
    intro: string;
    github: string;
    linkedin: string;
    privacyTitle: string;
    privacyText: string;
  };
  a11y: {
    portraitAlt: string;
    portraitCaption: string;
    saneliaChartAlt: string;
    saneliaChartCaption: string;
    gakliyaCoverAlt: string;
    gakliyaCoverCaption: string;
    gakliyaTeamAlt: string;
    gakliyaTeamCaption: string;
    gakliyaSlideAlt: string;
    gakliyaSlideCaption: string;
    geniusCupAlt: string;
    geniusCupCaption: string;
    twinPeaksAlt: string;
    twinPeaksCaption: string;
    blueRoseAlt: string;
    blueRoseCaption: string;
    swansAlt: string;
    swansCaption: string;
    texturesAlt: string;
    texturesCaption: string;
  };
}

export const LOCALES = ['en', 'kk', 'ru', 'ja'] as const;
export type LocaleCode = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: LocaleCode = 'en';
