
export type Locale = "en" | "zh";

export const locales: readonly Locale[] = ["en", "zh"];

export const storageKey = "mavrii-lang";

export const defaultLocale: Locale = "en";

// ---------------------------------------------------------------------------
// Dictionary
// ---------------------------------------------------------------------------

const en = {
  nav: {
    work: "Work",
    lab: "Lab",
    about: "About",
    stack: "Stack",
    contact: "Contact",
  },
  hero: {
    badge: "Open to collaborations & internships",
    eyebrow: "AI / ML · building in public",
    hey: "Hey, I'm",
    bio:
      "I explore AI, build software, and experiment with ideas that might become something bigger.",
    currently:
      "Currently exploring machine learning, LLMs, and autonomous AI systems — one project at a time.",
    exploreWork: "Explore the work",
    sayHello: "Say hello",
    scroll: "Scroll to explore",
    portfolio: "Portfolio / 2026",
  },
  about: {
    label: "About",
    titleBefore: "Still early. ",
    titleEmphasis: "Building anyway.",
    titleAfter: "",
    quote: "Just a normal teen with not so normal interests.",
    figcaption: "— from the Recreating Neural Networks README",
    p1:
      "I'm an AI/ML enthusiast and intermediate developer who learns by building. Most of what I know came from opening a blank file, getting it wrong, and trying again.",
    p2:
      "I'm interested in how intelligent systems actually work — not just how to call them. That's why I rebuilt neural networks from scratch in NumPy, and why I keep taking agents apart to see where they break.",
    p3:
      "Right now I'm going deeper on machine learning, LLMs and autonomous agents. I like the messy middle between a demo and something people would actually use.",
    p4:
      "Long term, I want to build an AI company. Short term, I want to keep shipping things that teach me something. If that sounds like your kind of thing, we should talk.",
    facts: [
      { label: "Focus", value: "AI/ML · LLMs · agents" },
      { label: "Primary language", value: "Python" },
      { label: "Currently", value: "Learning in public" },
      { label: "Open to", value: "Collabs, internships, good problems" },
    ],
    cta: "Open to collabs, internships & interesting problems",
  },
  work: {
    label: "Selected work",
    titleBefore: "Things I ",
    titleEmphasis: "built",
    titleAfter: " to learn.",
    intro:
      "Some are polished. Some are experiments that got out of hand. All of them taught me something.",
    moreLabel: "07 / more",
    moreTitle: "There's more where that came from.",
    moreDesc:
      "Older experiments, half-finished ideas, and whatever I'm building next.",
    allRepos: "All repositories on GitHub",
    statusNote:
      "Statuses reflect the repositories right now. Unfinished things are labelled unfinished.",
  },
  lab: {
    label: "The lab",
    titleBefore: "Experiments, ",
    titleEmphasis: "not products.",
    titleAfter: "",
    intro:
      "Smaller things I poke at when an idea won't leave me alone. Some work. Some are half-finished. That's the point.",
    alsoOnGitHub: "Also on GitHub",
  },
  contact: {
    label: "Contact",
    titleBefore: "Got something ",
    titleEmphasis: "worth building?",
    titleAfter: "",
    intro:
      "I'm open to developer collaborations, open-source work, internships, and AI projects with an interesting problem. If you're building something and think I could help, my inbox is open.",
    emailMe: "Email me",
    replies: "Replies when I'm not deep in a bug",
    sayHi: "say hi.",
  },
  stack: {
    label: "Stack",
    titleBefore: "Tools I ",
    titleEmphasis: "actually",
    titleAfter: " reach for.",
    intro:
      "No percentage bars. I'm still learning most of this, and the list changes as projects demand it.",
    goingDeeper: "Going deeper",
    goingDeeperDesc: "agent architectures, fine-tuning, and evaluation.",
    notSkillBar: "The list is not a skill bar",
    groups: [
      { label: "Core", items: ["Python", "TypeScript / JavaScript", "C++"] },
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
      { label: "Workflow", items: ["Git", "Linux", "uv", "Groq / Cohere APIs"] },
    ],
  },
  footer: {
    about:
      "AI/ML builder. Learning in public, shipping in small batches.",
    copyright: "© Mavrii. Built with Next.js.",
    noFake: "No fake metrics. Just projects.",
    backToTop: "Back to top ↑",
  },
  socials: {
    github: "GitHub",
    huggingface: "Hugging Face",
    email: "Email",
  },
  copyEmail: {
    copy: "Copy email",
    copied: "Copied",
  },
  introLoader: {
    loading: "loading the good stuff",
  },
  marquee: {
    label: "Learn by building, break things, read the source, ship small, stay curious, ask why",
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
  },
  backToTop: {
    label: "Back to top",
  },
  notFound: {
    title: "This page doesn't exist. Yet.",
    intro:
      "Maybe it's still an experiment. The good stuff is back home.",
    back: "Back to the portfolio",
  },
  projectCard: {
    viewRepository: "View repository",
    liveDemo: "Live demo",
    openSource: "Open source",
    fig: (index: string) => `fig. ${index}`,
  },
  projects: {
    aura: {
      name: "AURA",
      tagline: "A desktop assistant that actually does things.",
      description:
        "A desktop AI assistant with a LangGraph agent underneath. It searches the web, reads your documents, manages tasks and reminders, remembers context, and can act on your computer — all from one chat window.",
      bullets: [
        "15 LangChain tools behind a single agent loop",
        "Local memory, chat history and document search with SQLite + fastembed",
        "Streaming UI, vision attachments, image generation and a GNOME hotkey",
      ],
      status: "Active",
    },
    orbit: {
      name: "Orbit",
      tagline: "A daily digest for developers who read too much.",
      description:
        "Pulls activity from GitHub, Hugging Face, Reddit, Dev.to and GitHub Trending, then turns it into one readable digest and delivers it where you want.",
      bullets: [
        "Plugin architecture with parallel fetching and rate-limit handling",
        "Multi-LLM summaries via LiteLLM: Groq, OpenAI, Anthropic or Ollama",
        "Email, Slack and Discord delivery with preview and digest history",
      ],
      status: "Active · v0.2",
    },
    reelforge: {
      name: "ReelForge",
      tagline: "Script in. Vertical explainer reel out.",
      description:
        "A local-first pipeline that turns a script or topic into a finished vertical reel: research, script approval, narration, word-timed captions, animated scenes and a final render. It stops before publishing.",
      bullets: [
        "Whisper captions, an SVG avatar and motion-graphic scenes",
        "Remotion + FFmpeg render with validation and a contact sheet",
        "Resumable stages, claim checks and human approval gates",
      ],
      status: "In development",
    },
    "text-to-sql": {
      name: "Data Agent",
      tagline: "Plain English in. A safe SQL query out.",
      description:
        "Ask a question in plain English. A LangGraph agent inspects the SQLite schema, writes a read-only query, runs it, and explains the answer in a sentence.",
      bullets: [
        "Two independent read-only safety layers",
        "Schema introspection works with any SQLite file",
        "Offline tests plus a 20-question evaluation harness",
      ],
      status: "Demo",
    },
    "neural-network": {
      name: "NeuralNetworkFromScratch",
      tagline: "No frameworks. Just NumPy and the math.",
      description:
        "A two-layer neural network built from first principles: forward pass, backpropagation, Kaiming initialization and L2 regularization. Written to understand what .fit() hides.",
      bullets: [
        "ReLU and softmax on a non-linear spiral dataset",
        "Decision-boundary plots and training metrics",
        "Built for understanding, not for shipping a model",
      ],
      status: "Complete",
    },
    byte: {
      name: "Byte Restaurant Chatbot",
      tagline: "A waiter that never forgets an order.",
      description:
        "A conversational ordering assistant for a restaurant, with a live order dashboard behind it. Built as a client-style demo with Flask and Groq.",
      bullets: [
        "Menu Q&A, dietary guidance and conversational order taking",
        "Order status dashboard with JSON persistence",
        "Prompt and context handling for a real service flow",
      ],
      status: "Prototype",
    },
  },
  experiments: {
    "01": {
      name: "Recreating Neural Networks",
      description:
        "Working through Neural Networks from Scratch chapter by chapter, then rebuilding it as a small Keras-style library. All 22 chapters are done.",
      status: "Complete",
    },
    "02": {
      name: "LLM Fine-tuning",
      description:
        "Fine-tuning experiments, including a Qwen2.5-0.5B LoRA for Python that is published on Hugging Face.",
      status: "Ongoing",
    },
    "03": {
      name: "groq-coding-agent",
      description:
        "A small coding agent with four tools: read files, write files, run Python and list directories. An exercise in agent loops and guardrails.",
      status: "Experiment",
    },
    "04": {
      name: "Munaf Studios",
      description:
        "A Streamlit studio for AI product images: packshots, lifestyle scenes, generative fill and object erase through the Bria API.",
      status: "Prototype",
    },
    "05": {
      name: "Moodline",
      description:
        "A notebook-first exploration. No README yet — the code is the documentation for now.",
      status: "Exploratory",
    },
    "06": {
      name: "Job-Hunter-Agent",
      description:
        "An autonomous job scout that filters remote listings with Cohere and emails the matches. Archived, but it taught me scheduling and API plumbing.",
      status: "Archived",
    },
  },
  extraExperiments: {
    TodoNano: {
      name: "TodoNano",
      note: "C++ / Arduino",
    },
    "System Prompts": {
      name: "System Prompts",
      note: "AI prompt collection",
    },
  },
} satisfies Record<string, unknown>;

type TranslationShape = typeof en;

const zh: TranslationShape = {
  nav: {
    work: "作品",
    lab: "实验室",
    about: "关于",
    stack: "技术栈",
    contact: "联系",
  },
  hero: {
    badge: "开放合作与实习",
    eyebrow: "AI / ML · 公开构建",
    hey: "你好，我是",
    bio:
      "我探索 AI，构建软件，并实验那些可能变得更有意义的想法。",
    currently:
      "目前探索机器学习、大语言模型和自主 AI 系统，一次一个项目。",
    exploreWork: "查看作品",
    sayHello: "打个招呼",
    scroll: "滚动探索",
    portfolio: "作品集 / 2026",
  },
  about: {
    label: "关于",
    titleBefore: "尚早，但",
    titleEmphasis: "仍在建设。",
    titleAfter: "",
    quote: "只是个有点不寻常兴趣的普通少年。",
    figcaption: "—— 摘自《从零重建神经网络》README",
    p1:
      "我是一个 AI/ML 爱好者和中级开发者，通过构建来学习。我所知道的大部分，都来自打开一个空白文件，搞砸它，然后再试一次。",
    p2:
      "我关心智能系统实际如何运作，而不仅仅是如何调用它们。这就是为什么我用 NumPy 从零重建了神经网络，也一直在拆解代理，看看它们在哪里会断裂。",
    p3:
      "目前我在机器学习、大语言模型和自主代理方面深入钻研。我喜欢 demo 与实际可用产品之间那段混乱的中间过程。",
    p4:
      "长期，我想建立一家 AI 公司。短期，我想继续发货那些能教会我东西的作品。如果这听起来像你感兴趣的事，我们应该聊聊。",
    facts: [
      { label: "专注", value: "AI/ML · 大语言模型 · 代理" },
      { label: "主要语言", value: "Python" },
      { label: "目前", value: "公开学习" },
      { label: "开放", value: "合作、实习、有趣的问题" },
    ],
    cta: "开放合作、实习与有趣的问题",
  },
  work: {
    label: "精选作品",
    titleBefore: "我为学习而",
    titleEmphasis: "构建",
    titleAfter: "的东西。",
    intro:
      "有些已打磨，有些是失控的实验。它们都教会了我一些东西。",
    moreLabel: "07 / 更多",
    moreTitle: "远不止这些。",
    moreDesc: "旧实验、半成品想法，以及我接下来要构建的东西。",
    allRepos: "GitHub 上的全部仓库",
    statusNote: "状态反映当前仓库情况。未完成的项目标注为未完成。",
  },
  lab: {
    label: "实验室",
    titleBefore: "实验，",
    titleEmphasis: "而非产品。",
    titleAfter: "",
    intro:
      "当一个想法挥之不去时，我会捣腾些小东西。有些可行，有些是半成品。这便是重点。",
    alsoOnGitHub: "GitHub 上也有",
  },
  contact: {
    label: "联系",
    titleBefore: "有值得",
    titleEmphasis: "构建的东西吗？",
    titleAfter: "",
    intro:
      "我开放开发者合作、开源工作、实习，以及有有趣问题的 AI 项目。如果你在构建什么，并觉得我能帮上忙，我的收件箱始终敞开。",
    emailMe: "给我写邮件",
    replies: "不在深究 Bug 时会回复",
    sayHi: "打个招呼。",
  },
  stack: {
    label: "技术栈",
    titleBefore: "我实际",
    titleEmphasis: "会伸手去用",
    titleAfter: "的工具。",
    intro:
      "没有百分比条。我还在学习其中的大部分，列表会随项目需求变化。",
    goingDeeper: "深入方向",
    goingDeeperDesc: "代理架构、微调与评估。",
    notSkillBar: "列表并非技能条",
    groups: [
      { label: "核心", items: ["Python", "TypeScript / JavaScript", "C++"] },
      {
        label: "AI / 机器学习",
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
        label: "构建",
        items: [
          "Flask",
          "Streamlit",
          "PyQt5 / PyQt6",
          "Remotion",
          "SQLite",
          "FFmpeg",
        ],
      },
      { label: "工作流", items: ["Git", "Linux", "uv", "Groq / Cohere APIs"] },
    ],
  },
  footer: {
    about: "AI/ML 构建者。公开学习，小批量发货。",
    copyright: "© Mavrii。使用 Next.js 构建。",
    noFake: "无虚假数据。只有项目。",
    backToTop: "返回顶部 ↑",
  },
  socials: {
    github: "GitHub",
    huggingface: "Hugging Face",
    email: "电子邮件",
  },
  copyEmail: {
    copy: "复制邮箱",
    copied: "已复制",
  },
  introLoader: {
    loading: "加载好内容中",
  },
  marquee: {
    label: "通过构建学习，打破事物，阅读源码，小步快跑，保持好奇，追问为什么",
    items: [
      "通过构建学习",
      "打破事物",
      "阅读源码",
      "小步快跑",
      "保持好奇",
      "追问为什么",
    ],
    secondary: [
      "拆解它",
      "记录下来",
      "阅读文档",
      "迭代",
      "保持谦逊",
      "构建它",
    ],
  },
  backToTop: {
    label: "返回顶部",
  },
  notFound: {
    title: "此页面还未出现。",
    intro:
      "也许它仍是个实验。好东西回主页看看。",
    back: "返回作品集",
  },
  projectCard: {
    viewRepository: "查看仓库",
    liveDemo: "在线演示",
    openSource: "开源",
    fig: (index: string) => `图 ${index}`,
  },
  projects: {
    aura: {
      name: "AURA",
      tagline: "一款真正能落地执行的桌面助手",
      description:
        "一款内置 LangGraph 代理的桌面 AI 助手。它能联网搜索、读取你的文档、管理任务和提醒、记住上下文，甚至能在你的电脑上执行操作——全部在一个聊天窗口里完成。",
      bullets: [
        "15 个 LangChain 工具，单一代理循环",
        "SQLite + fastembed 的本地记忆、聊天历史与文档检索",
        "流式 UI、视觉附件、图片生成和 GNOME 热键",
      ],
      status: "活跃",
    },
    orbit: {
      name: "Orbit",
      tagline: "给读得太多的开发者的每日摘要",
      description:
        "抓取 GitHub、Hugging Face、Reddit、Dev.to 和 GitHub Trending 的活动，将其整合成一份可读摘要，并送到你指定的地方。",
      bullets: [
        "带并行抓取与速率限制处理的插件架构",
        "通过 LiteLLM 的多模型摘要：Groq、OpenAI、Anthropic 或 Ollama",
        "邮件、Slack 和 Discord 投送，带预览与摘要历史",
      ],
      status: "活跃 · v0.2",
    },
    reelforge: {
      name: "ReelForge",
      tagline: "输入脚本，输出竖屏解说短片",
      description:
        "一个本地优先的流水线，把脚本或话题变成完成的竖屏短片：调研、脚本审核、旁白、逐字幕、动画场景和最终渲染。它在发布前停止。",
      bullets: [
        "Whisper 字幕、SVG 头像和动画图形场景",
        "Remotion + FFmpeg 渲染，带验证和接触单",
        "可恢复阶段、认领检查和人工审核门禁",
      ],
      status: "开发中",
    },
    "text-to-sql": {
      name: "Data Agent",
      tagline: "用自然语言提问，得到安全的 SQL 查询",
      description:
        "用平白英文提问。一个 LangGraph 代理检查 SQLite 架构，编写只读查询，执行它，并用一句话解释答案。",
      bullets: [
        "两个独立的只读安全层",
        "适用于任何 SQLite 文件的架构自省",
        "离线测试加 20 道题的评估集",
      ],
      status: "演示版",
    },
    "neural-network": {
      name: "NeuralNetworkFromScratch",
      tagline: "无框架。只有 NumPy 和数学。",
      description:
        "从第一原理构建的双层神经网络：前向传播、反向传播、Kaiming 初始化和 L2 正则化。为了理解 .fit() 隐藏的内容而编写。",
      bullets: [
        "非线性螺旋数据集上的 ReLU 和 softmax",
        "决策边界图和训练指标",
        "为了理解而构建，而非为了交付模型",
      ],
      status: "已完成",
    },
    byte: {
      name: "Byte Restaurant Chatbot",
      tagline: "从不遗漏订单的服务员",
      description:
        "面向餐厅的对话式点餐助手，背后有一个实时订单看板。用 Flask 和 Groq 构建的客户风格演示。",
      bullets: [
        "菜单问答、饮食指导和对话式点餐",
        "带 JSON 持久化的订单状态看板",
        "面向真实服务流的提示词和上下文处理",
      ],
      status: "原型",
    },
  },
  experiments: {
    "01": {
      name: "从零重建神经网络",
      description:
        "逐章学习《从零开始构建神经网络》，并将其重建为一个小型 Keras 风格库。全部 22 章已完成。",
      status: "已完成",
    },
    "02": {
      name: "LLM 微调",
      description:
        "微调实验，包括已发布至 Hugging Face 的 Python 版 Qwen2.5-0.5B LoRA。",
      status: "进行中",
    },
    "03": {
      name: "groq-coding-agent",
      description:
        "一个带有四个工具的小型代码代理：读文件、写文件、运行 Python、列目录。代理循环与护栏的练习。",
      status: "实验",
    },
    "04": {
      name: "Munaf Studios",
      description:
        "一个用于 AI 产品图的 Streamlit 工作室：实物拍摄、生活方式场景、生成式填充和通过 Bria API 的对象擦除。",
      status: "原型",
    },
    "05": {
      name: "Moodline",
      description:
        "以笔记本为主的探索。暂无 README——代码即文档。",
      status: "探索中",
    },
    "06": {
      name: "Job-Hunter-Agent",
      description:
        "一个自主求职侦察员，用 Cohere 筛选远程职位并发送匹配结果的邮件。已归档，但让我学会了调度和 API 管道。",
      status: "已归档",
    },
  },
  extraExperiments: {
    TodoNano: {
      name: "TodoNano",
      note: "C++ / Arduino",
    },
    "System Prompts": {
      name: "System Prompts",
      note: "AI 提示词集",
    },
  },
} as TranslationShape;

export const translations = { en, zh } as const;

export type ProjectId = keyof typeof en.projects;
export type ExperimentIndex = keyof typeof en.experiments;
export type ExtraExperimentName = keyof typeof en.extraExperiments;

