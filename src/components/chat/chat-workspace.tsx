"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import {
  ArrowUp,
  FileText,
  Layers,
  PanelLeft,
  RotateCcw,
  Sparkles,
  Square,
} from "lucide-react";
import { ChatMarkdown } from "@/components/chat-markdown";
import {
  ConversationSidebar,
  type ConversationSummary,
} from "@/components/chat/conversation-sidebar";
import { useLanguage } from "@/components/language-provider";
import { getUiCopy } from "@/lib/ui-copy";
import { cn } from "@/lib/utils";

type ChatRole = "user" | "assistant";

type ChatSource = { source: string; heading: string };

type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
  error?: boolean;
  sources?: ChatSource[];
};

type Conversation = {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: number;
  updatedAt: number;
};

type HealthState = "unknown" | "ready" | "offline";

const STORAGE_KEY = "mavrii-conversations-v1";
const MAX_CONVERSATIONS = 30;

function makeId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function isMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== "object") return false;
  const message = value as Record<string, unknown>;
  return (
    typeof message.id === "string" &&
    (message.role === "user" || message.role === "assistant") &&
    typeof message.content === "string"
  );
}

function isConversation(value: unknown): value is Conversation {
  if (!value || typeof value !== "object") return false;
  const conversation = value as Record<string, unknown>;
  return (
    typeof conversation.id === "string" &&
    typeof conversation.title === "string" &&
    typeof conversation.createdAt === "number" &&
    typeof conversation.updatedAt === "number" &&
    Array.isArray(conversation.messages) &&
    conversation.messages.every(isMessage)
  );
}

function loadConversations(): Conversation[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(isConversation)
      .filter((conversation) => conversation.messages.length > 0)
      .sort((a, b) => b.updatedAt - a.updatedAt)
      .slice(0, MAX_CONVERSATIONS);
  } catch {
    return [];
  }
}

function parseEvent(block: string) {
  const data = block
    .split("\n")
    .filter((line) => line.startsWith("data:"))
    .map((line) => line.slice(5).trim())
    .join("\n");
  if (!data) return null;
  try {
    return JSON.parse(data) as {
      type?: string;
      value?: string;
      message?: string;
      sources?: ChatSource[];
    };
  } catch {
    return null;
  }
}

function sourceName(source: string) {
  const file = source.split("/").pop() ?? source;
  return file.replace(/\.md$/i, "");
}

function TypingDots({ label }: { label: string }) {
  return (
    <span className="flex items-center gap-1 py-1">
      <span className="sr-only">{label}</span>
      {[0, 1, 2].map((index) => (
        <span
          key={index}
          aria-hidden="true"
          className="size-1.5 animate-bounce rounded-full bg-muted"
          style={{ animationDelay: `${index * 140}ms` }}
        />
      ))}
    </span>
  );
}

function AssistantMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "mt-0.5 grid size-7 shrink-0 place-items-center rounded-md border border-line bg-ink text-paper",
        className,
      )}
    >
      <Sparkles className="size-3.5" />
    </span>
  );
}

const EMPTY_MESSAGES: ChatMessage[] = [];

function timestamp() {
  return Date.now();
}

function readQuestionFromLocation() {
  if (typeof window === "undefined") return "";
  try {
    return (
      new URLSearchParams(window.location.search).get("q")?.slice(0, 2000) ??
      ""
    );
  } catch {
    return "";
  }
}

const noopSubscribe = () => () => {};

function useHydrated() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

export function ChatWorkspace() {
  const { locale, t } = useLanguage();
  const ui = getUiCopy(locale);
  const hydrated = useHydrated();
  const [initialQuestion] = useState(readQuestionFromLocation);

  const [conversations, setConversations] =
    useState<Conversation[]>(loadConversations);
  const [activeId, setActiveId] = useState<string | null | undefined>(
    undefined,
  );
  const [input, setInput] = useState(initialQuestion);
  const [streaming, setStreaming] = useState(false);
  const [streamingId, setStreamingId] = useState<string | null>(null);
  const [health, setHealth] = useState<HealthState>("unknown");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const autoSentRef = useRef(false);
  const sendRef = useRef<(question: string) => Promise<void>>(async () => {});

  const resolvedActiveId =
    activeId === undefined ? (conversations[0]?.id ?? null) : activeId;
  const active = conversations.find(
    (conversation) => conversation.id === resolvedActiveId,
  );
  const messages = active?.messages ?? EMPTY_MESSAGES;
  const hasConversation = messages.length > 0;

  useEffect(() => {
    fetch("/api/chat", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("offline");
        const data = (await response.json()) as { ready?: boolean };
        setHealth(data.ready ? "ready" : "offline");
      })
      .catch(() => setHealth("offline"));
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const timer = window.setTimeout(() => {
      try {
        if (conversations.length > 0) {
          window.localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(conversations.slice(0, MAX_CONVERSATIONS)),
          );
        } else {
          window.localStorage.removeItem(STORAGE_KEY);
        }
      } catch {
        // Storage can be unavailable; the in-memory session still works.
      }
    }, 350);
    return () => window.clearTimeout(timer);
  }, [conversations, hydrated]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const frame = window.requestAnimationFrame(() => {
      viewport.scrollTo({
        top: viewport.scrollHeight,
        behavior: streaming ? "auto" : "smooth",
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [messages, streaming]);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  function resize(element: HTMLTextAreaElement) {
    element.style.height = "auto";
    element.style.height = `${Math.min(element.scrollHeight, 168)}px`;
  }

  function focusComposer() {
    window.setTimeout(() => textareaRef.current?.focus(), 0);
  }

  function patchConversation(
    id: string,
    updater: (conversation: Conversation) => Conversation,
  ) {
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === id ? updater(conversation) : conversation,
      ),
    );
  }

  async function send(raw: string) {
    const question = raw.trim();
    if (!question || abortRef.current) return;

    const history = (active?.messages ?? EMPTY_MESSAGES)
      .filter((message) => !message.error && message.content.trim())
      .slice(-12)
      .map((message) => ({ role: message.role, content: message.content }));

    const conversationId = resolvedActiveId ?? makeId();
    const assistantId = makeId();
    const now = timestamp();
    const userMessage: ChatMessage = {
      id: makeId(),
      role: "user",
      content: question,
    };
    const assistantMessage: ChatMessage = {
      id: assistantId,
      role: "assistant",
      content: "",
    };

    setConversations((current) => {
      const existing = current.find(
        (conversation) => conversation.id === conversationId,
      );
      if (!existing) {
        const conversation: Conversation = {
          id: conversationId,
          title: question.replace(/\s+/g, " ").slice(0, 56),
          messages: [userMessage, assistantMessage],
          createdAt: now,
          updatedAt: now,
        };
        return [conversation, ...current].slice(0, MAX_CONVERSATIONS);
      }
      return current.map((conversation) =>
        conversation.id === conversationId
          ? {
              ...conversation,
              updatedAt: now,
              messages: [
                ...conversation.messages,
                userMessage,
                assistantMessage,
              ],
            }
          : conversation,
      );
    });

    setActiveId(conversationId);
    setInput("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
    setStreaming(true);
    setStreamingId(assistantId);

    const controller = new AbortController();
    abortRef.current = controller;
    let accumulated = "";
    let offline = false;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ message: question, history, locale }),
        signal: controller.signal,
      });

      if (!response.ok) {
        offline = response.status === 502 || response.status === 503;
        let detail = "";
        try {
          const data = (await response.json()) as {
            error?: string;
            detail?: string;
          };
          detail = data.detail ?? data.error ?? "";
        } catch {
          detail = "";
        }
        throw new Error(
          detail || (offline ? t.chat.unavailable : t.chat.error),
        );
      }

      if (!response.body) throw new Error(t.chat.error);
      setHealth("ready");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      const handle = (block: string) => {
        const event = parseEvent(block);
        if (!event) return;
        if (event.type === "token" && typeof event.value === "string") {
          accumulated += event.value;
          patchConversation(conversationId, (conversation) => ({
            ...conversation,
            updatedAt: timestamp(),
            messages: conversation.messages.map((message) =>
              message.id === assistantId
                ? { ...message, content: accumulated }
                : message,
            ),
          }));
        } else if (event.type === "done" && Array.isArray(event.sources)) {
          const sources = event.sources;
          patchConversation(conversationId, (conversation) => ({
            ...conversation,
            messages: conversation.messages.map((message) =>
              message.id === assistantId ? { ...message, sources } : message,
            ),
          }));
        } else if (event.type === "error") {
          throw new Error(event.message || t.chat.error);
        }
      };

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const blocks = buffer.split("\n\n");
        buffer = blocks.pop() ?? "";
        for (const block of blocks) handle(block);
      }

      buffer += decoder.decode();
      if (buffer.trim()) handle(buffer);

      if (!accumulated.trim()) throw new Error(t.chat.error);
    } catch (error) {
      if (controller.signal.aborted) {
        patchConversation(conversationId, (conversation) => ({
          ...conversation,
          messages: conversation.messages.filter(
            (message) =>
              message.id !== assistantId ||
              message.content.trim().length > 0,
          ),
        }));
      } else {
        const message =
          error instanceof Error && error.message
            ? error.message
            : t.chat.error;
        if (offline) setHealth("offline");
        patchConversation(conversationId, (conversation) => ({
          ...conversation,
          messages: conversation.messages.map((item) =>
            item.id === assistantId
              ? {
                  ...item,
                  content: item.content.trim() ? item.content : message,
                  error: true,
                }
              : item,
          ),
        }));
      }
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
      setStreaming(false);
      setStreamingId(null);
    }
  }

  useEffect(() => {
    sendRef.current = send;
  });

  useEffect(() => {
    const question = initialQuestion.trim();
    if (!hydrated || !question || autoSentRef.current) return;
    autoSentRef.current = true;
    window.history.replaceState({}, "", "/ask");
    void sendRef.current(question);
  }, [hydrated, initialQuestion]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send(input);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      if (!streaming) void send(input);
    }
  }

  function stop() {
    abortRef.current?.abort();
  }

  function newConversation() {
    abortRef.current?.abort();
    setActiveId(null);
    setInput("");
    setSidebarOpen(false);
    focusComposer();
  }

  function selectConversation(id: string) {
    if (id === resolvedActiveId) {
      setSidebarOpen(false);
      return;
    }
    abortRef.current?.abort();
    setActiveId(id);
    setSidebarOpen(false);
  }

  function deleteConversation(id: string) {
    if (id === resolvedActiveId) {
      abortRef.current?.abort();
      setActiveId(null);
    }
    setConversations((current) =>
      current.filter((conversation) => conversation.id !== id),
    );
  }

  function clearAll() {
    if (!window.confirm(ui.ask.confirmClear)) return;
    abortRef.current?.abort();
    setConversations([]);
    setActiveId(null);
    setInput("");
    setSidebarOpen(false);
  }

  if (!hydrated) {
    return <div aria-hidden="true" className="h-[calc(100svh-4rem)]" />;
  }

  const summaries: ConversationSummary[] = conversations.map((conversation) => ({
    id: conversation.id,
    title: conversation.title || ui.ask.untitled,
    updatedAt: conversation.updatedAt,
  }));

  return (
    <div className="flex h-[calc(100svh-4rem)] overflow-hidden bg-paper">
      <aside className="hidden w-[276px] shrink-0 border-r border-line bg-card/30 lg:block">
        <ConversationSidebar
          conversations={summaries}
          activeId={resolvedActiveId}
          onNew={newConversation}
          onSelect={selectConversation}
          onDelete={deleteConversation}
          onClear={clearAll}
          ui={ui}
        />
      </aside>

      {sidebarOpen ? (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            aria-label={ui.ask.sidebarClose}
            onClick={() => setSidebarOpen(false)}
            className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
          />
          <div className="absolute inset-y-0 left-0 w-[85vw] max-w-[320px] border-r border-line bg-paper shadow-2xl">
            <ConversationSidebar
              conversations={summaries}
              activeId={resolvedActiveId}
              onNew={newConversation}
              onSelect={selectConversation}
              onDelete={deleteConversation}
              onClear={clearAll}
              onClose={() => setSidebarOpen(false)}
              ui={ui}
            />
          </div>
        </div>
      ) : null}

      <section className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-line px-4 sm:px-6">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label={ui.ask.sidebarOpen}
            className="grid size-8 place-items-center rounded-md border border-line text-muted transition-colors hover:bg-raise hover:text-ink lg:hidden"
          >
            <PanelLeft className="size-4" aria-hidden="true" />
          </button>

          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <AssistantMark className="hidden sm:grid" />
            <div className="min-w-0">
              <h1 className="truncate text-[0.86rem] font-medium">
                {active?.title || "Ask Mavrii"}
              </h1>
              <p className="flex items-center gap-1.5 text-[0.66rem] text-muted">
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-1.5 rounded-full",
                    health === "ready"
                      ? "bg-accent"
                      : health === "offline"
                        ? "bg-muted"
                        : "bg-muted/60",
                  )}
                />
                {health === "offline" ? t.chat.offline : t.chat.subtitle}
              </p>
            </div>
          </div>

          <span className="hidden items-center gap-1.5 rounded-full border border-line bg-card px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted sm:inline-flex">
            <Layers className="size-3" aria-hidden="true" />
            {ui.ask.modelLabel}
          </span>

          <button
            type="button"
            onClick={newConversation}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line px-2.5 text-[0.72rem] font-medium text-muted transition-colors hover:bg-raise hover:text-ink lg:hidden"
          >
            <RotateCcw className="size-3" aria-hidden="true" />
            {ui.ask.newChat}
          </button>
        </div>

        <div
          ref={viewportRef}
          className="flex-1 overflow-y-auto overscroll-contain"
        >
          {!hasConversation ? (
            <div className="mx-auto flex min-h-full max-w-3xl flex-col justify-center px-5 py-12 sm:px-8">
              <div className="animate-fade-up">
                <span className="grid size-11 place-items-center rounded-xl border border-line bg-card">
                  <Sparkles className="size-5 text-accent" aria-hidden="true" />
                </span>
                <h2 className="mt-5 text-balance text-[clamp(1.7rem,3.4vw,2.3rem)] font-medium tracking-[-0.035em]">
                  {ui.ask.emptyTitle}
                </h2>
                <p className="mt-3 max-w-xl text-pretty text-[0.92rem] leading-relaxed text-muted">
                  {ui.ask.emptyBody}
                </p>

                <div className="mt-7 grid gap-2 sm:grid-cols-2">
                  {ui.ask.suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => void send(suggestion)}
                      className="group flex items-center justify-between gap-3 rounded-lg border border-line bg-card px-4 py-3 text-left text-[0.84rem] leading-relaxed text-ink/85 transition-colors hover:border-muted/40 hover:bg-raise/40"
                    >
                      <span>{suggestion}</span>
                      <ArrowUp
                        className="size-3.5 shrink-0 rotate-45 text-muted transition-colors group-hover:text-accent"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl space-y-7 px-4 py-8 sm:px-6">
              {messages.map((message, index) => {
                const assistant = message.role === "assistant";
                const isStreaming = streaming && streamingId === message.id;
                const previous = messages[index - 1];

                if (!assistant) {
                  return (
                    <div
                      key={message.id}
                      className={cn(
                        "flex justify-end",
                        previous?.role === "user" ? "mt-3" : "",
                      )}
                    >
                      <div className="max-w-[85%] rounded-xl rounded-br-sm bg-raise px-4 py-3">
                        <p className="whitespace-pre-wrap break-words text-[0.9rem] leading-relaxed text-ink">
                          {message.content}
                        </p>
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={message.id} className="flex gap-3">
                    <AssistantMark />
                    <div className="min-w-0 flex-1">
                      {message.content ? (
                        <div
                          className={cn(
                            "rounded-xl border px-4 py-3",
                            message.error
                              ? "border-accent/35 bg-accent-soft"
                              : "border-line bg-card",
                          )}
                        >
                          <ChatMarkdown
                            content={message.content}
                            streaming={isStreaming}
                          />
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-4 py-2.5">
                          <span className="text-[0.8rem] text-muted">
                            {ui.ask.thinking}
                          </span>
                          <TypingDots label={ui.ask.thinking} />
                        </div>
                      )}

                      {message.sources && message.sources.length > 0 ? (
                        <div className="mt-2 flex flex-wrap items-center gap-1.5">
                          <span className="font-mono text-[0.56rem] uppercase tracking-[0.1em] text-muted/70">
                            {ui.ask.sources}
                          </span>
                          {message.sources.map((source) => (
                            <span
                              key={`${source.source}-${source.heading}`}
                              className="inline-flex items-center gap-1 rounded border border-line bg-raise/50 px-1.5 py-0.5 font-mono text-[0.58rem] text-muted"
                              title={`${source.source} — ${source.heading}`}
                            >
                              <FileText className="size-2.5" aria-hidden="true" />
                              {sourceName(source.source)}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="shrink-0 border-t border-line bg-paper/95 px-3 pb-3 pt-3 sm:px-6 sm:pb-4">
          <form onSubmit={handleSubmit} className="mx-auto max-w-3xl">
            <div className="rounded-xl border border-line bg-card p-2 transition-colors focus-within:border-muted/50">
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(event) => {
                  setInput(event.target.value);
                  resize(event.currentTarget);
                }}
                onKeyDown={handleKeyDown}
                rows={1}
                maxLength={2000}
                placeholder={t.chat.placeholder}
                aria-label={t.chat.placeholder}
                enterKeyHint="send"
                className="max-h-[168px] min-h-[38px] w-full resize-none bg-transparent px-2.5 py-1.5 text-[0.9rem] leading-relaxed text-ink outline-none placeholder:text-muted/70"
              />
              <div className="flex items-center justify-between gap-2 px-1 pb-0.5 pt-1">
                <span className="hidden text-[0.62rem] text-muted/70 sm:inline">
                  {ui.ask.inputHint}
                </span>
                <span className="sm:hidden" />
                {streaming ? (
                  <button
                    type="button"
                    onClick={stop}
                    aria-label={t.chat.stop}
                    title={t.chat.stop}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line px-3 text-[0.75rem] font-medium text-ink transition-colors hover:bg-raise"
                  >
                    <Square className="size-3 fill-current" aria-hidden="true" />
                    {t.chat.stop}
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!input.trim()}
                    aria-label={t.chat.send}
                    title={t.chat.send}
                    className="grid size-8 place-items-center rounded-lg bg-ink text-paper transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <ArrowUp className="size-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
            <p className="mt-2 px-1 text-[0.62rem] leading-relaxed text-muted/75">
              {ui.ask.disclaimer}
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}
