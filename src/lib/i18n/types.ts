export type Locale = "en" | "zh";

export type Localized = {
  lead: string;
  accent: string;
  tail: string;
};

export type ProjectCopy = {
  tagline: string;
  description: string;
  bullets: string[];
  status: string;
};

export type ExperimentCopy = {
  description: string;
  status: string;
};

export type Copy = {
  meta: {
    title: string;
    description: string;
    ogDescription: string;
  };
  site: {
    role: string;
    description: string;
    mascotAlt: string;
    menuNote: string;
    skipToContent: string;
    social: { github: string; huggingface: string; email: string };
    nav: Record<"work" | "lab" | "about" | "stack" | "contact", string>;
  };
  hero: {
    badge: string;
    eyebrow: string;
    greeting: string;
    lede: string;
    now: string;
    ctaWork: string;
    ctaContact: string;
    scroll: string;
    portfolio: string;
  };
  mascot: {
    status: string;
    fig: string;
    id: string;
    portraitLabel: string;
    phrases: string[];
    circleText: string;
  };
  marquee: {
    items: string[];
    secondary: string[];
    ariaLabel: string;
  };
  work: {
    label: string;
    title: Localized;
    intro: string;
    moreIndex: string;
    moreTitle: string;
    moreBody: string;
    footnote: string;
    allRepos: string;
  };
  card: {
    viewRepository: string;
    liveDemo: string;
    openSource: string;
  };
  lab: {
    label: string;
    title: Localized;
    intro: string;
    alsoOnGithub: string;
  };
  about: {
    label: string;
    title: Localized;
    quote: string;
    quoteSource: string;
    lead: string;
    body: string[];
    facts: { label: string; value: string }[];
  };
  stack: {
    label: string;
    title: Localized;
    intro: string;
    groups: { label: string; items: string[] }[];
    deeperLead: string;
    deeperBody: string;
    deeperNote: string;
  };
  contact: {
    label: string;
    title: Localized;
    intro: string;
    emailMe: string;
    copyEmail: string;
    copied: string;
    replies: string;
    mascotLabel: string;
    sayHi: string;
  };
  footer: {
    tagline: string;
    copyright: string;
    noFake: string;
    backToTop: string;
    github: string;
    huggingface: string;
  };
  intro: {
    loading: string;
  };
  notFound: {
    title: string;
    body: string;
    back: string;
  };
  toggle: {
    toEnglish: string;
    toChinese: string;
    englishLabel: string;
    chineseLabel: string;
  };
  chat: {
    trigger: string;
    title: string;
    subtitle: string;
    greeting: string;
    placeholder: string;
    send: string;
    stop: string;
    clear: string;
    thinking: string;
    suggestionsLabel: string;
    suggestions: string[];
    error: string;
    offline: string;
    online: string;
    unavailable: string;
    disclaimer: string;
    you: string;
    assistant: string;
    sourceLabel: string;
    open: string;
    close: string;
  };
  projects: Record<string, ProjectCopy>;
  experiments: Record<string, ExperimentCopy>;
  extraNotes: Record<string, string>;
};
