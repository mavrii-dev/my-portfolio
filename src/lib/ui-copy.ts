import type { Locale } from "@/lib/i18n";

export type UiCopy = {
  nav: { projects: string; about: string; contact: string; ask: string };
  header: { openMenu: string; closeMenu: string; menuLabel: string };
  common: {
    viewProject: string;
    allProjects: string;
    backToProjects: string;
    repository: string;
    liveDemo: string;
    status: string;
    stack: string;
    nextProject: string;
    email: string;
    copied: string;
    copyEmail: string;
    available: string;
    backToTop: string;
  };
  home: {
    kicker: string;
    titleA: string;
    titleB: string;
    titleC: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    promptPlaceholder: string;
    promptHint: string;
    promptSend: string;
    proofLabel: string;
    proof: { value: string; label: string }[];
    featured: string;
    featuredTitle: string;
    featuredIntro: string;
    interests: string;
    interestsTitle: string;
    interestsIntro: string;
    askKicker: string;
    askTitle: string;
    askIntro: string;
    askCta: string;
    askPoints: string[];
  };
  projects: {
    kicker: string;
    title: string;
    intro: string;
    count: string;
    featured: string;
    experiments: string;
    experimentsIntro: string;
    filterAll: string;
    filterActive: string;
    filterComplete: string;
    filterExperimental: string;
  };
  detail: {
    back: string;
    overview: string;
    highlights: string;
    stack: string;
    evidence: string;
    links: string;
    next: string;
    notFoundTitle: string;
    notFoundBody: string;
  };
  about: {
    kicker: string;
    title: string;
    intro: string;
    approach: string;
    principles: { title: string; body: string }[];
    stackTitle: string;
    cta: string;
  };
  contact: {
    kicker: string;
    title: string;
    intro: string;
    emailCta: string;
    availability: string;
    channels: string;
    collaborations: string;
    collaborationItems: string[];
    note: string;
  };
  ask: {
    newChat: string;
    history: string;
    today: string;
    earlier: string;
    deleteChat: string;
    untitled: string;
    emptyTitle: string;
    emptyBody: string;
    suggestions: string[];
    sources: string;
    modelLabel: string;
    sidebarOpen: string;
    sidebarClose: string;
    noHistory: string;
    thinking: string;
    disclaimer: string;
    inputHint: string;
    clearHistory: string;
    confirmClear: string;
  };
  footer: {
    description: string;
    navigate: string;
    elsewhere: string;
    ask: string;
    rights: string;
    status: string;
  };
};

const en: UiCopy = {
  nav: {
    projects: "Projects",
    about: "About",
    contact: "Contact",
    ask: "Ask Mavrii",
  },
  header: {
    openMenu: "Open navigation",
    closeMenu: "Close navigation",
    menuLabel: "Menu",
  },
  common: {
    viewProject: "View project",
    allProjects: "All projects",
    backToProjects: "Back to projects",
    repository: "Repository",
    liveDemo: "Live demo",
    status: "Status",
    stack: "Stack",
    nextProject: "Next project",
    email: "Email",
    copied: "Copied",
    copyEmail: "Copy email",
    available: "Available for work",
    backToTop: "Back to top",
  },
  home: {
    kicker: "Independent AI engineer",
    titleA: "I build AI systems",
    titleB: "that do real work",
    titleC: ".",
    intro:
      "I'm Ali, Mavrii online. I design and ship agents, retrieval pipelines and the interfaces that make them usable — mostly in Python.",
    primaryCta: "Explore projects",
    secondaryCta: "Ask about my work",
    promptPlaceholder: "Ask about AURA, retrieval, fine-tuning or how I build…",
    promptHint: "Answers from my knowledge base",
    promptSend: "Ask",
    proofLabel: "Currently",
    proof: [
      { value: "AURA", label: "LangGraph desktop agent with 15 tools" },
      { value: "ReelForge", label: "Script-to-video rendering pipeline" },
      { value: "Python", label: "Primary language, from tools to models" },
    ],
    featured: "Selected work",
    featuredTitle: "Systems I keep running.",
    featuredIntro:
      "Two of these run on my machine every day. The rest are focused tools built to test a specific idea.",
    interests: "Technology & interests",
    interestsTitle: "Close to the metal, practical by default.",
    interestsIntro:
      "I care about the unglamorous parts that make AI useful: tool calls, memory, retrieval quality, evaluation and the interface around the model.",
    askKicker: "Ask Mavrii",
    askTitle: "A portfolio you can question.",
    askIntro:
      "Ask Mavrii is a retrieval assistant over my projects, background and notes. It streams answers from a FastAPI service backed by Groq, Cohere and ChromaDB.",
    askCta: "Open Ask Mavrii",
    askPoints: [
      "Grounded in my actual project notes",
      "Streaming responses with Markdown and code",
      "Conversation history kept on your device",
    ],
  },
  projects: {
    kicker: "Projects",
    title: "Things I build, break and keep.",
    intro:
      "A working directory of agents, developer tools, models and experiments. Every project below is real and links to its source.",
    count: "projects",
    featured: "Featured",
    experiments: "Experiments",
    experimentsIntro:
      "Smaller repositories I open when testing a specific idea — agent loops, fine-tuning, image tooling and notebooks.",
    filterAll: "All",
    filterActive: "Active",
    filterComplete: "Complete",
    filterExperimental: "Experimental",
  },
  detail: {
    back: "All projects",
    overview: "Overview",
    highlights: "What it does",
    stack: "Technology",
    evidence: "At a glance",
    links: "Links",
    next: "Next project",
    notFoundTitle: "Project not found",
    notFoundBody: "That project doesn't exist in this directory.",
  },
  about: {
    kicker: "About",
    title: "I build agents and the tools they use.",
    intro:
      "I'm Ali — an independent developer working on AI systems and the software around them. My work sits between model behaviour and product: tools, memory, retrieval and the interface that ties them together.",
    approach: "How I work",
    principles: [
      {
        title: "Build the whole loop",
        body: "A model is one part of a system. I care about tool design, state, failure modes and what the person on the other side actually sees.",
      },
      {
        title: "Go one level down",
        body: "When something is unclear I rebuild it: neural networks in NumPy, a Keras-style library from scratch, a retrieval pipeline without the framework.",
      },
      {
        title: "Ship something usable",
        body: "Prototypes are a means, not the end. I keep projects running on my own machine so the rough edges show up before anyone else finds them.",
      },
    ],
    stackTitle: "Tools I reach for",
    cta: "Work with me",
  },
  contact: {
    kicker: "Contact",
    title: "Have a specific problem?",
    intro:
      "I'm open to AI engineering work, open-source collaboration and experiments where the problem is well defined. Email is the fastest route.",
    emailCta: "Send an email",
    availability: "Open to selected work and collaborations",
    channels: "Find me",
    collaborations: "Good reasons to reach out",
    collaborationItems: [
      "AI agents, tooling and retrieval systems",
      "Python services and developer tools",
      "Open-source collaboration or a focused experiment",
    ],
    note: "I usually reply within a couple of days.",
  },
  ask: {
    newChat: "New conversation",
    history: "Conversations",
    today: "Today",
    earlier: "Earlier",
    deleteChat: "Delete conversation",
    untitled: "New conversation",
    emptyTitle: "What would you like to know?",
    emptyBody:
      "Ask about my projects, how I work, the stack I use, or anything technical. Answers are grounded in the notes behind this site.",
    suggestions: [
      "What is AURA and what can it do?",
      "Which project best shows how you work?",
      "How do you approach retrieval and evaluation?",
      "What are you building right now?",
    ],
    sources: "Sources",
    modelLabel: "RAG assistant",
    sidebarOpen: "Open conversation history",
    sidebarClose: "Close conversation history",
    noHistory: "Your conversations will appear here.",
    thinking: "Thinking",
    disclaimer:
      "Ask Mavrii answers from what I've written here. It will say when it doesn't know.",
    inputHint: "Enter to send · Shift + Enter for a new line",
    clearHistory: "Clear all",
    confirmClear: "Clear all conversations?",
  },
  footer: {
    description:
      "Independent developer building AI systems, developer tools and experiments in Python.",
    navigate: "Navigate",
    elsewhere: "Elsewhere",
    ask: "Ask Mavrii",
    rights: "Mavrii. All rights reserved.",
    status: "Built with Next.js and FastAPI",
  },
};

const zh: UiCopy = {
  nav: {
    projects: "项目",
    about: "关于",
    contact: "联系",
    ask: "问问 Mavrii",
  },
  header: {
    openMenu: "打开导航",
    closeMenu: "关闭导航",
    menuLabel: "菜单",
  },
  common: {
    viewProject: "查看项目",
    allProjects: "全部项目",
    backToProjects: "返回项目",
    repository: "仓库",
    liveDemo: "在线演示",
    status: "状态",
    stack: "技术栈",
    nextProject: "下一个项目",
    email: "邮件",
    copied: "已复制",
    copyEmail: "复制邮箱",
    available: "可接受合作",
    backToTop: "回到顶部",
  },
  home: {
    kicker: "独立 AI 工程师",
    titleA: "我构建真正干活的",
    titleB: "AI 系统",
    titleC: "。",
    intro:
      "我是 Ali，网上叫 Mavrii。我设计并交付智能体、检索流水线，以及让它们真正好用的界面，主要用 Python。",
    primaryCta: "浏览项目",
    secondaryCta: "聊聊我的工作",
    promptPlaceholder: "问问 AURA、检索、微调，或者我平时怎么构建…",
    promptHint: "答案来自我的知识库",
    promptSend: "提问",
    proofLabel: "目前在做的",
    proof: [
      { value: "AURA", label: "带 15 个工具的 LangGraph 桌面智能体" },
      { value: "ReelForge", label: "从脚本到成片的渲染流水线" },
      { value: "Python", label: "从工具到模型的主要语言" },
    ],
    featured: "精选项目",
    featuredTitle: "我持续在用的系统。",
    featuredIntro:
      "其中两个每天都在我的机器上运行。其余是为验证具体想法而做的工具。",
    interests: "技术与兴趣",
    interestsTitle: "贴近底层，默认务实。",
    interestsIntro:
      "我关注让 AI 真正有用的那些不显眼的部分：工具调用、记忆、检索质量、评估，以及模型外面的界面。",
    askKicker: "Ask Mavrii",
    askTitle: "一个可以被追问的作品集。",
    askIntro:
      "Ask Mavrii 是覆盖我的项目、经历和笔记的检索助手。答案由 FastAPI 服务流式返回，背后是 Groq、Cohere 和 ChromaDB。",
    askCta: "打开 Ask Mavrii",
    askPoints: [
      "基于真实的项目笔记回答",
      "流式输出，支持 Markdown 与代码",
      "对话记录保存在你的设备上",
    ],
  },
  projects: {
    kicker: "项目",
    title: "我构建、拆解并留下的东西。",
    intro:
      "这里是智能体、开发工具、模型和实验的工作目录。下面每个项目都真实存在，并可跳转到源码。",
    count: "个项目",
    featured: "精选",
    experiments: "实验",
    experimentsIntro:
      "为验证具体想法而打开的小仓库：智能体循环、微调、图像工具和 notebook。",
    filterAll: "全部",
    filterActive: "进行中",
    filterComplete: "已完成",
    filterExperimental: "实验性",
  },
  detail: {
    back: "全部项目",
    overview: "概览",
    highlights: "它做什么",
    stack: "技术",
    evidence: "一眼看懂",
    links: "链接",
    next: "下一个项目",
    notFoundTitle: "找不到项目",
    notFoundBody: "这个项目不在当前目录中。",
  },
  about: {
    kicker: "关于",
    title: "我构建智能体，以及它们使用的工具。",
    intro:
      "我是 Ali，一名独立开发者，专注 AI 系统及其配套软件。我的工作介于模型行为与产品之间：工具、记忆、检索，以及把它们串起来的界面。",
    approach: "我的工作方式",
    principles: [
      {
        title: "构建完整闭环",
        body: "模型只是系统的一部分。我在意工具设计、状态、失败模式，以及屏幕另一端的人真正看到什么。",
      },
      {
        title: "向下多走一层",
        body: "遇到不清楚的地方就重写一遍：用 NumPy 写神经网络、从零做 Keras 风格库、不依赖框架搭检索流水线。",
      },
      {
        title: "交付可用的东西",
        body: "原型不是终点。我会让项目在自己的机器上持续运行，这样粗糙的地方会先被自己发现。",
      },
    ],
    stackTitle: "常用的工具",
    cta: "一起做点东西",
  },
  contact: {
    kicker: "联系",
    title: "有一个具体的问题？",
    intro:
      "我接受 AI 工程合作、开源协作，以及问题定义清晰的实验。邮件是最快的联系方式。",
    emailCta: "发送邮件",
    availability: "开放部分合作与协作",
    channels: "找到我",
    collaborations: "适合联系我的事情",
    collaborationItems: [
      "AI 智能体、工具与检索系统",
      "Python 服务与开发工具",
      "开源协作或一个聚焦的实验",
    ],
    note: "通常几天内回复。",
  },
  ask: {
    newChat: "新对话",
    history: "对话记录",
    today: "今天",
    earlier: "更早",
    deleteChat: "删除对话",
    untitled: "新对话",
    emptyTitle: "你想了解什么？",
    emptyBody:
      "可以问我的项目、工作方式、技术栈，或任何技术问题。答案基于这个站点背后的笔记。",
    suggestions: [
      "AURA 是什么，能做什么？",
      "哪个项目最能体现你的工作方式？",
      "你怎么做检索和评估？",
      "你现在在构建什么？",
    ],
    sources: "来源",
    modelLabel: "RAG 助手",
    sidebarOpen: "打开对话记录",
    sidebarClose: "关闭对话记录",
    noHistory: "你的对话会显示在这里。",
    thinking: "思考中",
    disclaimer:
      "Ask Mavrii 只根据这里写过的内容回答，不知道时会直接说明。",
    inputHint: "Enter 发送 · Shift + Enter 换行",
    clearHistory: "全部清空",
    confirmClear: "清空全部对话？",
  },
  footer: {
    description:
      "独立开发者，用 Python 构建 AI 系统、开发工具和实验。",
    navigate: "导航",
    elsewhere: "其他位置",
    ask: "Ask Mavrii",
    rights: "Mavrii. 保留所有权利。",
    status: "使用 Next.js 与 FastAPI 构建",
  },
};

export const uiCopies: Record<Locale, UiCopy> = { en, zh };

export function getUiCopy(locale: Locale): UiCopy {
  return uiCopies[locale] ?? uiCopies.en;
}
