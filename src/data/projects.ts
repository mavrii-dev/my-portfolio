export type VisualId = "aura" | "orbit" | "reelforge" | "sql" | "neural" | "byte";

export type Project = {
  id: string;
  index: string;
  name: string;
  tagline: string;
  description: string;
  bullets: string[];
  tech: string[];
  status: string;
  evidence: string;
  repo: string;
  demo?: string;
  visual: VisualId;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "aura",
    index: "01",
    name: "AURA",
    tagline: "A LangGraph agent in a desktop chat window.",
    description:
      "A desktop AI assistant with a LangGraph agent underneath. It searches the web, reads local documents, manages tasks and reminders, keeps context in SQLite, and generates images. One chat window, 15 tools.",
    bullets: [
      "15 LangChain tools behind a single agent loop",
      "SQLite chat history and local document search with fastembed",
      "Streaming PyQt5 interface, vision attachments and a GNOME hotkey",
    ],
    tech: ["Python", "LangGraph", "LangChain", "Groq", "PyQt5", "SQLite"],
    status: "Active",
    evidence: "15 tools · SQLite memory · PyQt5 interface",
    repo: "https://github.com/mavrii-dev/AURA",
    visual: "aura",
    featured: true,
  },
  {
    id: "orbit",
    index: "02",
    name: "Orbit",
    tagline: "One daily digest from five developer sources.",
    description:
      "Collects activity from GitHub, Hugging Face, Reddit, Dev.to and GitHub Trending, then turns it into one readable digest and sends it to email, Slack or Discord.",
    bullets: [
      "Plugin architecture with parallel fetching and rate-limit handling",
      "Multi-model summaries through LiteLLM: Groq, OpenAI, Anthropic or Ollama",
      "Email, Slack and Discord delivery with preview and digest history",
    ],
    tech: ["Python", "PyQt6", "LiteLLM", "Groq", "PyGithub"],
    status: "Active · v0.2",
    evidence: "5 sources · 3 delivery channels",
    repo: "https://github.com/mavrii-dev/Orbit",
    visual: "orbit",
  },
  {
    id: "reelforge",
    index: "03",
    name: "ReelForge",
    tagline: "A script in, a captioned vertical video out.",
    description:
      "A local-first pipeline that turns a script or topic into a finished vertical reel: research, script approval, narration, word-timed captions, animated scenes and a final render. It stops before publishing.",
    bullets: [
      "Whisper captions, an SVG avatar and motion-graphic scenes",
      "Remotion + FFmpeg render with validation and a contact sheet",
      "Resumable stages, claim checks and human approval gates",
    ],
    tech: ["Python", "TypeScript", "Remotion", "FFmpeg", "Whisper", "PyTorch"],
    status: "In development",
    evidence: "5-stage pipeline · Remotion + FFmpeg",
    repo: "https://github.com/mavrii-dev/reelforge",
    visual: "reelforge",
  },
  {
    id: "text-to-sql",
    index: "04",
    name: "Data Agent",
    tagline: "Ask a SQLite database in plain English.",
    description:
      "Ask a question in plain English. A LangGraph agent inspects the SQLite schema, writes a read-only query, runs it, and explains the answer in a sentence.",
    bullets: [
      "Two independent read-only safety layers",
      "Schema introspection works with any SQLite file",
      "Offline tests plus a 20-question evaluation harness",
    ],
    tech: ["Python", "LangGraph", "LangChain", "Groq", "SQLite"],
    status: "Demo",
    evidence: "20-question eval · 2 read-only guards",
    repo: "https://github.com/mavrii-dev/text-to-sql-agent",
    visual: "sql",
  },
  {
    id: "neural-network",
    index: "05",
    name: "NeuralNetworkFromScratch",
    tagline: "A two-layer neural network in NumPy.",
    description:
      "Forward pass, backpropagation, Kaiming initialization and L2 regularization written from first principles on a non-linear spiral dataset. No ML framework involved.",
    bullets: [
      "ReLU and softmax on a non-linear spiral dataset",
      "Decision-boundary plots and training metrics",
      "Written to understand what .fit() hides",
    ],
    tech: ["Python", "NumPy", "Matplotlib"],
    status: "Complete",
    evidence: "2 layers · 0 ML frameworks",
    repo: "https://github.com/mavrii-dev/NeuralNetworkFromScratch",
    visual: "neural",
  },
  {
    id: "byte",
    index: "06",
    name: "Byte Restaurant Chatbot",
    tagline: "A restaurant ordering chatbot with a live dashboard.",
    description:
      "A conversational ordering assistant for a restaurant, with a live order dashboard behind it. Built as a client-style demo with Flask and Groq.",
    bullets: [
      "Menu Q&A, dietary guidance and conversational order taking",
      "Order status dashboard with JSON persistence",
      "Prompt and context handling for a real service flow",
    ],
    tech: ["Python", "Flask", "Groq", "JavaScript"],
    status: "Prototype",
    evidence: "2 stars · Flask + Groq",
    repo: "https://github.com/mavrii-dev/Byte-Restaurant-Chatbot",
    visual: "byte",
  },
];

export type Experiment = {
  id: string;
  index: string;
  name: string;
  description: string;
  tech: string[];
  status: string;
  repo: string;
  linkLabel?: string;
};

export const experiments: Experiment[] = [
  {
    id: "recreating-neural-networks",
    index: "01",
    name: "Recreating Neural Networks",
    description:
      "Working through Neural Networks from Scratch chapter by chapter, then rebuilding it as a small Keras-style library. All 22 chapters are done.",
    tech: ["NumPy", "OpenCV", "Jupyter"],
    status: "Complete",
    repo: "https://github.com/mavrii-dev/Recreating-Neural-Networks",
  },
  {
    id: "llm-finetune",
    index: "02",
    name: "LLM Fine-tuning",
    description:
      "Fine-tuning experiments, including a Qwen2.5-0.5B LoRA for Python that is published on Hugging Face.",
    tech: ["PyTorch", "PEFT", "Hugging Face"],
    status: "Ongoing",
    repo: "https://github.com/mavrii-dev/LLM-Finetune",
  },
  {
    id: "groq-coding-agent",
    index: "03",
    name: "groq-coding-agent",
    description:
      "A small coding agent with four tools: read files, write files, run Python and list directories. An exercise in agent loops and guardrails.",
    tech: ["Python", "Groq", "Agents"],
    status: "Experiment",
    repo: "https://github.com/mavrii-dev/groq-coding-agent",
  },
  {
    id: "munaf-studios",
    index: "04",
    name: "Munaf Studios",
    description:
      "A Streamlit studio for AI product images: packshots, lifestyle scenes, generative fill and object erase through the Bria API.",
    tech: ["Streamlit", "Bria", "Pillow"],
    status: "Prototype",
    repo: "https://github.com/mavrii-dev/Munaf_Studios",
  },
  {
    id: "moodline",
    index: "05",
    name: "Moodline",
    description:
      "A notebook-first exploration. No README yet; the notebooks are the documentation.",
    tech: ["Jupyter", "Python"],
    status: "Exploratory",
    repo: "https://github.com/mavrii-dev/Moodline",
  },
  {
    id: "job-hunter-agent",
    index: "06",
    name: "Job-Hunter-Agent",
    description:
      "An autonomous job scout that filters remote listings with Cohere and emails the matches. Archived, but it taught me scheduling and API plumbing.",
    tech: ["Python", "Cohere", "SMTP"],
    status: "Archived",
    repo: "https://github.com/mavrii-dev/Job-Hunter-Agent",
  },
];

export const fineTuneModel =
  "https://huggingface.co/mavrii-dev/qwen2.5-0.5b-instruct-python-lora";
