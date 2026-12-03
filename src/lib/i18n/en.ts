import { experiments, projects } from "@/data/projects";
import type { Copy } from "./types";

// English copy for projects and experiments is derived from the source data so
// there is a single place to edit it.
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

export const en: Copy = {
  meta: {
    title: "Mavrii — Independent AI engineer",
    description:
      "Ali (Mavrii) is an independent developer building AI agents, retrieval systems and developer tools in Python. Explore AURA, ReelForge and Ask Mavrii.",
    ogDescription:
      "AI agents, retrieval systems and developer tools built in Python by Mavrii.",
  },
  site: {
    role: "AI engineer",
    description:
      "Ali (Mavrii) builds AI agents and developer tools in Python: AURA, ReelForge, and smaller tools for retrieval, fine-tuning and agents.",
    mascotAlt:
      "Mavrii's mascot: a round white character wearing black sunglasses and a wide smile",
    menuNote: "Email is the fastest way to reach me.",
    skipToContent: "Skip to content",
    social: {
      github: "GitHub",
      huggingface: "Hugging Face",
      email: "Email",
    },
    nav: {
      work: "Work",
      lab: "Experiments",
      about: "About",
      stack: "Stack",
      contact: "Contact",
    },
  },
  hero: {
    status: "Building AURA, a LangGraph desktop agent",
    eyebrow: "AI engineering · Python",
    greeting: "I'm",
    lede: "I build AI agents and the tools around them. AURA is a desktop assistant with 15 tools; ReelForge turns a script into a captioned vertical video.",
    now: "Currently building AURA and ReelForge. I also train small models and rebuild the math when I need to understand it.",
    ctaWork: "See the work",
    ctaContact: "Email me",
    scroll: "Scroll",
  },
  work: {
    label: "Selected work",
    title: {
      lead: "Projects I ",
      accent: "use and maintain",
      tail: ".",
    },
    intro:
      "Two of these run on my machine every day. The rest are smaller tools I built to test an idea.",
    featuredLabel: "Featured",
    listLabel: "More projects",
    evidenceLabel: "Evidence",
    allRepos: "All repositories",
  },
  card: {
    viewRepository: "Repository",
    liveDemo: "Live demo",
  },
  lab: {
    label: "Experiments",
    title: {
      lead: "Smaller ",
      accent: "experiments",
      tail: ".",
    },
    intro:
      "Repositories I open when I want to test a specific idea: agent loops, fine-tuning, image tooling and notebooks.",
  },
  about: {
    label: "About",
    title: {
      lead: "I build agents ",
      accent: "and the tools they use",
      tail: ".",
    },
    lead: "I built AURA, a desktop AI assistant that runs a LangGraph agent with 15 tools and handles web search, local documents, reminders and image generation.",
    body: [
      "I'm Ali, Mavrii online. I work in Python on the parts that make an agent usable: tool calls, memory, retrieval and the interface around it. AURA started as a chat window and now handles web search, local documents, reminders and image generation.",
      "I also train and fine-tune small models. I rebuilt neural networks in NumPy to understand backprop, then worked through Neural Networks from Scratch chapter by chapter and turned it into a small Keras-style library.",
      "Right now I'm tightening ReelForge's render pipeline and testing a Qwen2.5-0.5B LoRA for Python. Email is the fastest way to reach me.",
    ],
    facts: [
      { label: "Focus", value: "Agents, retrieval, fine-tuning" },
      { label: "Primary language", value: "Python" },
      { label: "Building now", value: "AURA · ReelForge" },
    ],
    snippetLabel: "AURA",
    snippetCaption: "Tool wiring, simplified.",
  },
  stack: {
    label: "Stack",
    title: {
      lead: "What I ",
      accent: "actually use",
      tail: ".",
    },
    groups: [
      {
        label: "Languages",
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
          "FastAPI",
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
  },
  contact: {
    label: "Contact",
    title: {
      lead: "Send me a ",
      accent: "problem",
      tail: ".",
    },
    intro:
      "I'm open to AI engineering work, collaborations, and projects where the problem is specific. Email is the fastest route.",
    emailMe: "Email me",
    copyEmail: "Copy email",
    copied: "Copied",
  },
  footer: {
    tagline: "AI engineer. Agents, tools and small models in Python.",
    copyright: "© 2026 Mavrii. All rights reserved.",
    backToTop: "Back to top ↑",
    builtWith: "Built with Next.js",
  },
  notFound: {
    title: "This page doesn't exist.",
    body: "The link may be wrong, or the page may not have been built yet.",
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
      "I'm Ask Mavrii, the assistant for this portfolio. Ask about Ali's projects, how he works, or what he's building now.",
    placeholder: "Ask about Ali's projects, skills or experience…",
    send: "Send",
    stop: "Stop",
    clear: "Clear conversation",
    thinking: "Thinking…",
    suggestionsLabel: "Try asking",
    suggestions: [
      "What is Ali building right now?",
      "Which project best shows how he works?",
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
};
