import type { Copy } from "./types";

export const zh: Copy = {
  meta: {
    title: "Mavrii — 独立 AI 工程师",
    description:
      "Ali（Mavrii）是一名独立开发者，用 Python 构建 AI 智能体、检索系统和开发工具。了解 AURA、ReelForge 与 Ask Mavrii。",
    ogDescription: "Mavrii 用 Python 构建的 AI 智能体、检索系统与开发工具。",
  },
  site: {
    role: "AI 工程师",
    description:
      "Ali（Mavrii）用 Python 构建 AI 智能体和开发工具：AURA、ReelForge，以及围绕检索、微调和智能体的小工具。",
    mascotAlt:
      "Mavrii 的吉祥物：一个戴着黑色墨镜、笑容满面的白色圆脸角色",
    menuNote: "邮件是最快的联系方法。",
    skipToContent: "跳到主要内容",
    social: {
      github: "GitHub",
      huggingface: "Hugging Face",
      email: "邮箱",
    },
    nav: {
      work: "作品",
      lab: "实验",
      about: "关于",
      stack: "技术栈",
      contact: "联系",
    },
  },
  hero: {
    status: "正在构建 AURA，一个 LangGraph 桌面智能体",
    eyebrow: "AI 工程 · Python",
    greeting: "我是",
    lede: "我构建 AI 智能体和配套工具。AURA 是一个带 15 个工具的桌面助手；ReelForge 把脚本变成带字幕的竖版视频。",
    now: "目前在做 AURA 和 ReelForge。我也会训练小模型，并在需要时从零重写底层数学。",
    ctaWork: "看看作品",
    ctaContact: "给我发邮件",
    scroll: "向下滚动",
  },
  work: {
    label: "精选作品",
    title: {
      lead: "我每天在用的",
      accent: "项目",
      tail: "。",
    },
    intro: "其中两个每天都在我的机器上跑。其余是我为了验证某个想法而做的小工具。",
    featuredLabel: "主要项目",
    listLabel: "更多项目",
    evidenceLabel: "依据",
    allRepos: "全部仓库",
  },
  card: {
    viewRepository: "仓库",
    liveDemo: "在线演示",
  },
  lab: {
    label: "实验",
    title: {
      lead: "一些更小的",
      accent: "实验",
      tail: "。",
    },
    intro:
      "这些仓库来自具体的尝试：智能体循环、微调、图像工具和 notebook。",
  },
  about: {
    label: "关于",
    title: {
      lead: "我构建智能体，",
      accent: "以及它们使用的工具",
      tail: "。",
    },
    lead: "我做过 AURA —— 一个运行 LangGraph 智能体、带 15 个工具的桌面 AI 助手，能搜索网页、读取本地文档、管理提醒和生成图片。",
    body: [
      "我是 Ali，网上叫 Mavrii。我用 Python 做智能体真正能用起来的部分：工具调用、记忆、检索，以及外面的界面。AURA 一开始只是一个聊天窗口，现在能搜索网页、读本地文档、管理提醒和生成图片。",
      "我也训练和微调小模型。我用 NumPy 从零重写神经网络来理解反向传播，然后逐章做完 Neural Networks from Scratch，并把它整理成一个小型 Keras 风格的库。",
      "现在我在完善 ReelForge 的渲染流水线，同时测试一个面向 Python 的 Qwen2.5-0.5B LoRA。邮件是最快的联系方式。",
    ],
    facts: [
      { label: "方向", value: "智能体、检索、微调" },
      { label: "主要语言", value: "Python" },
      { label: "正在构建", value: "AURA · ReelForge" },
    ],
    snippetLabel: "AURA",
    snippetCaption: "简化后的工具连接方式。",
  },
  stack: {
    label: "技术栈",
    title: {
      lead: "我",
      accent: "实际在用",
      tail: "的工具。",
    },
    groups: [
      {
        label: "语言",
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
        label: "构建",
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
        label: "工作流",
        items: ["Git", "Linux", "uv", "Groq / Cohere APIs"],
      },
    ],
  },
  contact: {
    label: "联系",
    title: {
      lead: "给我一个",
      accent: "具体问题",
      tail: "。",
    },
    intro:
      "我接受 AI 工程相关的工作、合作，以及问题本身足够具体的项目。邮件是最快的联系方式。",
    emailMe: "给我发邮件",
    copyEmail: "复制邮箱",
    copied: "已复制",
  },
  footer: {
    tagline: "AI 工程师。用 Python 做智能体、工具和小模型。",
    copyright: "© 2026 Mavrii. 保留所有权利。",
    backToTop: "回到顶部 ↑",
    builtWith: "使用 Next.js 构建",
  },
  notFound: {
    title: "这个页面不存在。",
    body: "链接可能不对，或者页面还没有做出来。",
    back: "回到作品集",
  },
  toggle: {
    toEnglish: "切换到英文",
    toChinese: "切换到中文",
    englishLabel: "EN",
    chineseLabel: "中",
  },
  chat: {
    trigger: "问问 Mavrii",
    title: "问问 Mavrii",
    subtitle: "了解 Ali 的作品与经历",
    greeting:
      "我是 Ask Mavrii，这个作品集的助手。可以问我 Ali 做过什么、他怎么工作，或者现在在做什么。",
    placeholder: "问问 Ali 的项目、技能或经历…",
    send: "发送",
    stop: "停止",
    clear: "清空对话",
    thinking: "思考中…",
    suggestionsLabel: "可以这样问",
    suggestions: [
      "Ali 现在在做什么项目？",
      "哪个项目最能代表他的工作方式？",
      "Ali 是怎么开始做 AI 的？",
      "Ali 实际会用到哪些工具？",
    ],
    error: "刚刚没能回答上来，请再试一次。",
    offline: "助手暂时离线",
    online: "在线",
    unavailable: "助手暂时不可用。",
    disclaimer: "回答只基于 Ali 在这里写下的内容。没有覆盖到的，我会直接说不知道。",
    you: "你",
    assistant: "Mavrii",
    sourceLabel: "参考",
    open: "打开 Ask Mavrii 对话",
    close: "关闭 Ask Mavrii 对话",
  },
  projects: {
    aura: {
      tagline: "一个运行在桌面聊天窗口里的 LangGraph 智能体。",
      description:
        "一个内建 LangGraph 智能体的桌面 AI 助手。它能搜索网页、读取本地文档、管理任务与提醒，用 SQLite 保存上下文，还能生成图片。一个聊天窗口，15 个工具。",
      bullets: [
        "单个智能体循环背后有 15 个 LangChain 工具",
        "SQLite 聊天历史，以及基于 fastembed 的本地文档搜索",
        "流式 PyQt5 界面、视觉附件，以及一个 GNOME 快捷键",
      ],
      status: "进行中",
    },
    orbit: {
      tagline: "把五个开发者信息源汇总成一份每日摘要。",
      description:
        "从 GitHub、Hugging Face、Reddit、Dev.to 和 GitHub Trending 收集动态，整理成一份可读的摘要，再发送到邮件、Slack 或 Discord。",
      bullets: [
        "插件化架构，支持并行抓取与限流处理",
        "通过 LiteLLM 调用多家模型生成摘要：Groq、OpenAI、Anthropic 或 Ollama",
        "支持邮件、Slack 与 Discord 投递，带预览和历史摘要",
      ],
      status: "进行中 · v0.2",
    },
    reelforge: {
      tagline: "输入脚本，输出带字幕的竖版视频。",
      description:
        "一条本地优先的流水线，把脚本或选题变成一条成型的竖版视频：资料调研、脚本确认、配音、逐字字幕、动态场景与最终渲染。它会停在发布之前。",
      bullets: [
        "Whisper 字幕、SVG 头像与动态图形场景",
        "Remotion + FFmpeg 渲染，带校验与画面缩略图",
        "阶段可断点续跑、结果校验与人工确认关卡",
      ],
      status: "开发中",
    },
    "text-to-sql": {
      tagline: "用日常英语查询 SQLite 数据库。",
      description:
        "用日常英语提问。LangGraph 智能体会检查 SQLite 表结构，写出一条只读查询，执行它，并用一句话解释结果。",
      bullets: [
        "两层相互独立的只读安全防护",
        "表结构探查适用于任意 SQLite 文件",
        "离线测试，外加一套 20 题的评测工具",
      ],
      status: "演示",
    },
    "neural-network": {
      tagline: "用 NumPy 写的两层神经网络。",
      description:
        "从第一性原理实现前向传播、反向传播、Kaiming 初始化与 L2 正则化，并在非线性螺旋数据集上训练。没有使用任何机器学习框架。",
      bullets: [
        "在非线性螺旋数据集上实现 ReLU 与 softmax",
        "决策边界图与训练指标",
        "为了搞懂 .fit() 背后藏了什么而写",
      ],
      status: "已完成",
    },
    byte: {
      tagline: "带实时看板的餐厅点单聊天机器人。",
      description:
        "为餐厅打造的多轮对话点单助手，背后还有一个实时订单看板。用 Flask 与 Groq 以客户提案的形式实现。",
      bullets: [
        "菜单问答、饮食建议与多轮点单",
        "带 JSON 持久化的订单状态看板",
        "面向真实服务流程的提示词与上下文处理",
      ],
      status: "原型",
    },
  },
  experiments: {
    "recreating-neural-networks": {
      description:
        "逐章跟着《Neural Networks from Scratch》做一遍，然后把它重写成一个小型 Keras 风格的库。22 章全部完成。",
      status: "已完成",
    },
    "llm-finetune": {
      description:
        "微调实验，包括一个为 Python 训练的 Qwen2.5-0.5B LoRA，已发布在 Hugging Face 上。",
      status: "进行中",
    },
    "groq-coding-agent": {
      description:
        "一个带四个工具的小型编码智能体：读取文件、写入文件、运行 Python、列出目录。用来练习智能体循环与护栏。",
      status: "实验",
    },
    "munaf-studios": {
      description:
        "一个用于 AI 商品图的 Streamlit 工作台：白底图、场景图、生成式填充与物体擦除，走 Bria API。",
      status: "原型",
    },
    moodline: {
      description:
        "一个以 notebook 为先的探索。目前还没有 README，notebook 暂时就是文档。",
      status: "探索中",
    },
    "job-hunter-agent": {
      description:
        "一个自主求职智能体，用 Cohere 筛选远程岗位并把匹配结果邮件发出去。已归档，但它让我学会了调度与 API 串联。",
      status: "已归档",
    },
  },
};
