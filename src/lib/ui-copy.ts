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
  story: {
    chapterSky: string;
    chapterGrove: string;
    chapterRoots: string;
    chapterCanopy: string;
    chapterClearing: string;
    chapterHorizon: string;
    growthLead: string;
    growthAccent: string;
    growthTail: string;
    scrollHint: string;
    workNote: string;
    rootsNote: string;
    canopyNote: string;
    clearingNote: string;
    horizonTitle: string;
    horizonBody: string;
    fieldNote: string;
  };
  console: {
    panelTitle: string;
    panelFile: string;
    statusRunning: string;
    statusDone: string;
    statusStatic: string;
    stepLabel: string;
    replay: string;
    replaying: string;
    staticNote: string;
    trace: {
      prompt: string;
      plan: string;
      planDetail: string;
      tools: { name: string; arg: string; result: string }[];
      answer: string;
      citations: string[];
    };
    loop: {
      kicker: string;
      title: string;
      intro: string;
      footnote: string;
      stages: { label: string; title: string; body: string; signal: string }[];
    };
    systems: {
      kicker: string;
      title: string;
      intro: string;
      allProjects: string;
    };
    stack: {
      kicker: string;
      title: string;
      intro: string;
      note: string;
    };
    contact: {
      kicker: string;
      title: string;
      intro: string;
      availability: string;
    };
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
  story: {
    chapterSky: "01 · Sky",
    chapterGrove: "02 · Grove",
    chapterRoots: "03 · Roots",
    chapterCanopy: "04 · Canopy",
    chapterClearing: "05 · Clearing",
    chapterHorizon: "06 · Horizon",
    growthLead: "Every system starts",
    growthAccent: "as a single seed.",
    growthTail: "Then it grows.",
    scrollHint: "Scroll to enter the grove",
    workNote:
      "Six projects. Each one a branch of the same practice: build the whole loop, keep it running.",
    rootsNote: "Between model behaviour and product.",
    canopyNote: "The tools that hold the canopy up.",
    clearingNote: "A portfolio you can question.",
    horizonTitle: "Let's grow something useful.",
    horizonBody:
      "I'm open to AI engineering work, collaborations, and projects where the problem is specific. Email is the fastest route.",
    fieldNote: "Field note",
  },
  console: {
    panelTitle: "AURA — agent run",
    panelFile: "aura/agent_run.log",
    statusRunning: "running",
    statusDone: "idle",
    statusStatic: "static",
    stepLabel: "step",
    replay: "Replay run",
    replaying: "Replaying",
    staticNote: "trace shown as a static summary",
    trace: {
      prompt: "What is AURA, and how does it remember things?",
      plan: "Decompose into 3 steps",
      planDetail: "plan → retrieve → synthesize",
      tools: [
        {
          name: "web_search",
          arg: 'query="AURA langgraph agent"',
          result: "12 results · 2.1s",
        },
        {
          name: "read_document",
          arg: "notes/aura.md",
          result: "3,182 tokens · 6 chunks",
        },
        {
          name: "sql_query",
          arg: "memory.sqlite",
          result: "12 rows · previous session",
        },
      ],
      answer:
        "AURA is a LangGraph agent running inside a PyQt5 desktop window. Chat history is checkpointed to SQLite, and local documents are embedded with fastembed so the agent can retrieve passages before it answers.",
      citations: ["notes/aura.md", "memory.sqlite"],
    },
    loop: {
      kicker: "How the loop runs",
      title: "Four steps, every single time.",
      intro:
        "AURA is not a prompt with a personality. It is a state machine that decides, looks things up, calls tools, and writes an answer it can point at.",
      footnote:
        "The same four steps run for every question. That is the part worth getting right.",
      stages: [
        {
          label: "plan",
          title: "Decompose instead of improvising",
          body: "LangGraph routes each turn through a typed state object, so a request becomes explicit steps instead of one long prompt chain.",
          signal: "state.schema → steps[]",
        },
        {
          label: "retrieve",
          title: "Ground before answering",
          body: "Local documents are chunked and embedded with fastembed. The top matching passages are pulled into context before the model writes a word.",
          signal: "fastembed · top-k = 6",
        },
        {
          label: "act",
          title: "Call tools through a schema",
          body: "Tools are invoked with typed arguments. Results return to the graph as tool messages, and the loop runs again if the model needs more.",
          signal: "15 tools · typed arguments",
        },
        {
          label: "synthesize",
          title: "Answer, cite, checkpoint",
          body: "The final answer is written and cited. Chat state is checkpointed to SQLite, so the next session resumes instead of restarting.",
          signal: "sqlite · checkpoint",
        },
      ],
    },
    systems: {
      kicker: "Systems",
      title: "Things that run, not things that demo.",
      intro:
        "Two of these run on my machine every day. The rest are focused tools built to test one specific idea.",
      allProjects: "All projects",
    },
    stack: {
      kicker: "Toolchain",
      title: "What I reach for.",
      intro:
        "Python for the systems, TypeScript where the interface has to be fast, and the unglamorous infrastructure that keeps an agent honest.",
      note: "Tooling is a means. The measurable part is retrieval quality and evaluation.",
    },
    contact: {
      kicker: "Contact",
      title: "Let's build something that keeps running.",
      intro:
        "I take AI engineering work and collaborations where the problem is specific. Email is the fastest route.",
      availability: "Available for work",
    },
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
  story: {
    chapterSky: "01 · 天空",
    chapterGrove: "02 · 树林",
    chapterRoots: "03 · 根系",
    chapterCanopy: "04 · 树冠",
    chapterClearing: "05 · 林间空地",
    chapterHorizon: "06 · 地平线",
    growthLead: "每个系统都始于",
    growthAccent: "一颗种子。",
    growthTail: "然后生长。",
    scrollHint: "向下滚动，进入树林",
    workNote: "六个项目，都是同一种实践的分支：构建完整闭环，并让它持续运行。",
    rootsNote: "介于模型行为与产品之间。",
    canopyNote: "撑起树冠的工具。",
    clearingNote: "一个可以被追问的作品集。",
    horizonTitle: "一起种下有用的东西。",
    horizonBody:
      "我接受 AI 工程合作、开源协作，以及问题定义清晰的实验。邮件是最快的联系方式。",
    fieldNote: "现场笔记",
  },
  console: {
    panelTitle: "AURA — 智能体运行",
    panelFile: "aura/agent_run.log",
    statusRunning: "运行中",
    statusDone: "空闲",
    statusStatic: "静态",
    stepLabel: "步骤",
    replay: "重新运行",
    replaying: "重跑中",
    staticNote: "以静态摘要显示执行轨迹",
    trace: {
      prompt: "AURA 是什么？它是怎么记住东西的？",
      plan: "拆解为 3 个步骤",
      planDetail: "规划 → 检索 → 生成",
      tools: [
        {
          name: "web_search",
          arg: 'query="AURA langgraph agent"',
          result: "12 条结果 · 2.1s",
        },
        {
          name: "read_document",
          arg: "notes/aura.md",
          result: "3,182 tokens · 6 个分块",
        },
        {
          name: "sql_query",
          arg: "memory.sqlite",
          result: "12 行 · 上一轮会话",
        },
      ],
      answer:
        "AURA 是一个运行在 PyQt5 桌面窗口里的 LangGraph 智能体。对话历史会 checkpoint 进 SQLite，本地文档用 fastembed 做成向量索引，智能体先检索出相关段落再作答。",
      citations: ["notes/aura.md", "memory.sqlite"],
    },
    loop: {
      kicker: "循环如何运行",
      title: "每次都是同样的四步。",
      intro:
        "AURA 不是一段带人格的提示词，而是一个状态机：它做判断、查资料、调用工具，然后写下一个能指得出出处的答案。",
      footnote: "每一个问题都走这四步。这才是值得做对的部分。",
      stages: [
        {
          label: "plan",
          title: "先拆解，而不是临场发挥",
          body: "LangGraph 用带类型的状态对象路由每一轮对话，把一个请求变成明确的步骤，而不是一条很长的提示词链。",
          signal: "state.schema → steps[]",
        },
        {
          label: "retrieve",
          title: "先落地，再作答",
          body: "本地文档会被切块并用 fastembed 做成向量索引，最相关的几段会先进入上下文，模型才开始写。",
          signal: "fastembed · top-k = 6",
        },
        {
          label: "act",
          title: "用明确的 schema 调用工具",
          body: "工具通过带类型的参数调用，结果作为 tool message 回到图里；如果模型还需要信息，循环会再跑一轮。",
          signal: "15 个工具 · 带类型参数",
        },
        {
          label: "synthesize",
          title: "作答、标注出处、写入记忆",
          body: "最终答案会写出来并附上出处。对话状态 checkpoint 到 SQLite，下一轮会话是继续，而不是重来。",
          signal: "sqlite · checkpoint",
        },
      ],
    },
    systems: {
      kicker: "系统",
      title: "能一直跑下去的东西。",
      intro:
        "其中两个每天都在我的机器上运行。其余是为了验证某一个具体想法而做的小工具。",
      allProjects: "全部项目",
    },
    stack: {
      kicker: "工具链",
      title: "我实际在用的。",
      intro:
        "系统用 Python，界面需要快的时候用 TypeScript，再加上那些让智能体保持诚实的、不显眼的基础设施。",
      note: "工具只是手段。能被衡量的是检索质量和评测结果。",
    },
    contact: {
      kicker: "联系",
      title: "一起做点能一直跑下去的东西。",
      intro:
        "我接受 AI 工程合作，以及问题定义清晰的工作。邮件是最快的联系方式。",
      availability: "目前可接工作",
    },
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
