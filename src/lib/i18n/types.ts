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
    status: string;
    eyebrow: string;
    greeting: string;
    lede: string;
    now: string;
    ctaWork: string;
    ctaContact: string;
    scroll: string;
  };
  work: {
    label: string;
    title: Localized;
    intro: string;
    featuredLabel: string;
    listLabel: string;
    evidenceLabel: string;
    allRepos: string;
  };
  card: {
    viewRepository: string;
    liveDemo: string;
  };
  lab: {
    label: string;
    title: Localized;
    intro: string;
  };
  about: {
    label: string;
    title: Localized;
    lead: string;
    body: string[];
    facts: { label: string; value: string }[];
    snippetLabel: string;
    snippetCaption: string;
  };
  stack: {
    label: string;
    title: Localized;
    groups: { label: string; items: string[] }[];
  };
  contact: {
    label: string;
    title: Localized;
    intro: string;
    emailMe: string;
    copyEmail: string;
    copied: string;
  };
  footer: {
    tagline: string;
    copyright: string;
    backToTop: string;
    builtWith: string;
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
};
