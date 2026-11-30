import { extraExperiments, experiments, projects } from "@/data/projects";
import type { Copy } from "./types";

// English copy for projects, experiments and extra repos is derived from the
// source data so there is a single place to edit it.
const projectCopy = Object.fromEntries(
  projects.map((project) => [
    project.id,
    {
      tagline: project.tagline,
      description: project.description,
      bullets: project.bullets,
      status: project.status,
    },
  ]),
);

const experimentCopy = Object.fromEntries(
  experiments.map((experiment) => [
    experiment.id,
    { description: experiment.description, status: experiment.status },
  ]),
);

const extraNoteCopy = Object.fromEntries(
  extraExperiments.map((experiment) => [experiment.name, experiment.note]),
);

export const en: Copy = {
  meta: {
    title: "Mavrii — AI/ML builder & experimenter",
    description:
      "Mavrii explores AI, builds software, and experiments with ideas that might become something bigger. Machine learning, LLMs, and autonomous agents — one project at a time.",
    ogDescription:
      "Exploring machine learning, LLMs, and autonomous AI systems — one project at a time.",
  },
  site: {
    role: "AI/ML enthusiast & builder",
    description:
      "Mavrii explores AI, builds software, and experiments with ideas that might become something bigger. Machine learning, LLMs, and autonomous agents — one project at a time.",
    mascotAlt:
      "Mavrii's mascot: a round white character wearing black sunglasses and a wide smile",
    menuNote: "Open to collabs, internships & interesting problems",
    skipToContent: "Skip to content",
    social: {
      github: "GitHub",
      huggingface: "Hugging Face",
      email: "Email",
    },
    nav: {
      work: "Work",
      lab: "Lab",
      about: "About",
      stack: "Stack",
      contact: "Contact",
    },
  },
  hero: {
    badge: "Open to collaborations & internships",
    eyebrow: "AI / ML · building in public",
    greeting: "Hey, I'm",
    lede: "I explore AI, build software, and experiment with ideas that might become something bigger.",
    now: "Currently exploring machine learning, LLMs, and autonomous AI systems — one project at a time.",
    ctaWork: "Explore the work",
    ctaContact: "Say hello",
    scroll: "Scroll to explore",
    portfolio: "Portfolio / 2026",
  },
  mascot: {
    status: "status — building",
    fig: "fig. 01 — the mascot",
    id: "mavrii / 001",
    portraitLabel: "status — learning",
    phrases: [
      "building agents",
      "breaking things",
      "reading the source",
      "shipping small",
      "still learning",
    ],
    circleText: "learn by building · break things ·",
  },
  marquee: {
    items: [
      "Learn by building",
      "Break things",
      "Read the source",
      "Ship small",
      "Stay curious",
      "Ask why",
    ],
    secondary: [
      "Take it apart",
      "Write it down",
      "Read the docs",
      "Iterate",
      "Stay humble",
      "Build the thing",
    ],
    ariaLabel:
      "Learn by building, break things, read the source, ship small, stay curious, ask why",
  },
  work: {
    label: "Selected work",
    title: {
      lead: "Things I ",
      accent: "built",
      tail: " to learn.",
    },
    intro:
      "Some are polished. Some are experiments that got out of hand. All of them taught me something.",
    moreIndex: "07 / more",
    moreTitle: "There's more where that came from.",
    moreBody:
      "Older experiments, half-finished ideas, and whatever I'm building next.",
    footnote:
      "Statuses reflect the repositories right now. Unfinished things are labelled unfinished.",
    allRepos: "All repositories on GitHub",
  },
  card: {
    viewRepository: "View repository",
    liveDemo: "Live demo",
    openSource: "Open source",
  },
  lab: {
    label: "The lab",
    title: {
      lead: "Experiments, ",
      accent: "not products.",
      tail: "",
    },
    intro:
      "Smaller things I poke at when an idea won't leave me alone. Some work. Some are half-finished. That's the point.",
    alsoOnGithub: "Also on GitHub",
  },
  about: {
    label: "About",
    title: {
      lead: "Still early. ",
      accent: "Building anyway.",
      tail: "",
    },
    quote: "Just a normal teen with not so normal interests.",
    quoteSource: "— from the Recreating Neural Networks README",
    lead: "I'm an AI/ML enthusiast and intermediate developer who learns by building. Most of what I know came from opening a blank file, getting it wrong, and trying again.",
    body: [
      "I'm interested in how intelligent systems actually work — not just how to call them. That's why I rebuilt neural networks from scratch in NumPy, and why I keep taking agents apart to see where they break.",
      "Right now I'm going deeper on machine learning, LLMs and autonomous agents. I like the messy middle between a demo and something people would actually use.",
      "Long term, I want to build an AI company. Short term, I want to keep shipping things that teach me something. If that sounds like your kind of thing, we should talk.",
    ],
    facts: [
      { label: "Focus", value: "AI/ML · LLMs · agents" },
      { label: "Primary language", value: "Python" },
      { label: "Currently", value: "Learning in public" },
      { label: "Open to", value: "Collabs, internships, good problems" },
    ],
  },
  stack: {
    label: "Stack",
    title: {
      lead: "Tools I ",
      accent: "actually",
      tail: " reach for.",
    },
    intro:
      "No percentage bars. I'm still learning most of this, and the list changes as projects demand it.",
    groups: [
      {
        label: "Core",
        items: ["Python", "TypeScript / JavaScript", "C++"],
      },
      {
        label: "AI / ML",
        items: [
          "PyTorch",
          "NumPy",
          "LangChain",
          "LangGraph",
          "Hugging Face",
          "OpenCV",
        ],
      },
      {
        label: "Build",
        items: [
          "Flask",
          "Streamlit",
          "PyQt5 / PyQt6",
          "Remotion",
          "SQLite",
          "FFmpeg",
        ],
      },
      {
        label: "Workflow",
        items: ["Git", "Linux", "uv", "Groq / Cohere APIs"],
      },
    ],
    deeperLead: "Going deeper",
    deeperBody: "agent architectures, fine-tuning, and evaluation.",
    deeperNote: "The list is not a skill bar",
  },
  contact: {
    label: "Contact",
    title: {
      lead: "Got something ",
      accent: "worth building?",
      tail: "",
    },
    intro:
      "I'm open to developer collaborations, open-source work, internships, and AI projects with an interesting problem. If you're building something and think I could help, my inbox is open.",
    emailMe: "Email me",
    copyEmail: "Copy email",
    copied: "Copied",
    replies: "Replies when I'm not deep in a bug",
    mascotLabel: "status — say hi",
    sayHi: "say hi.",
  },
  footer: {
    tagline:
      "AI/ML builder. Learning in public, shipping in small batches.",
    copyright: "© Mavrii. Built with Next.js.",
    noFake: "No fake metrics. Just projects.",
    backToTop: "Back to top ↑",
    github: "GitHub",
    huggingface: "Hugging Face",
  },
  intro: {
    loading: "loading the good stuff",
  },
  notFound: {
    title: "This page doesn't exist. Yet.",
    body: "Maybe it's still an experiment. The good stuff is back home.",
    back: "Back to the portfolio",
  },
  toggle: {
    toEnglish: "Switch to English",
    toChinese: "Switch to Chinese",
    englishLabel: "EN",
    chineseLabel: "中",
  },
  chat: {
    trigger: "Ask Mavrii",
    title: "Ask Mavrii",
    subtitle: "AI guide to Ali's work",
    greeting:
      "Hey — I'm Ask Mavrii, the AI assistant for this portfolio. Ask me about Ali's projects, how he learns, or what he's working on next.",
    placeholder: "Ask about Ali's projects, skills, or journey…",
    send: "Send",
    stop: "Stop",
    clear: "Clear conversation",
    thinking: "Thinking…",
    suggestionsLabel: "Try asking",
    suggestions: [
      "What is Ali building right now?",
      "Which project best shows how he thinks?",
      "How did Ali get into AI?",
      "What tools does Ali actually use?",
    ],
    error: "I couldn't answer that just now. Please try again.",
    offline: "Assistant offline",
    online: "Online",
    unavailable: "The assistant isn't available right now.",
    disclaimer:
      "Answers come from what Ali has written here. If something isn't covered, I'll say so.",
    you: "You",
    assistant: "Mavrii",
    sourceLabel: "Read from",
    open: "Open Ask Mavrii chat",
    close: "Close Ask Mavrii chat",
  },
  projects: projectCopy,
  experiments: experimentCopy,
  extraNotes: extraNoteCopy,
};
