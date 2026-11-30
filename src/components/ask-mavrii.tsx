"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUp,
  MessageCircle,
  RotateCcw,
  Sparkles,
  Square,
  X,
} from "lucide-react";
import { ChatMarkdown } from "@/components/chat-markdown";
import { LanguageToggle } from "@/components/language-toggle";
import { useLanguage } from "@/components/language-provider";
import { cn } from "@/lib/utils";

type ChatRole = "user" | "assistant";

type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
  error?: boolean;
};

type HealthState = "unknown" | "ready" | "offline";

const STORAGE_KEY = "mavrii-chat-messages";
const MAX_STORED = 40;

function makeId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function isStoredMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== "object") return false;
  const message = value as Record<string, unknown>;
  return (
    typeof message.id === "string" &&
    (message.role === "user" || message.role === "assistant") &&
    typeof message.content === "string" &&
    message.content.trim().length > 0 &&
    message.error !== true
  );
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
    };
  } catch {
    return null;
  }
}

function TypingDots({ label }: { label: string }) {
  return (
    <span className="flex items-center gap-1 px-0.5 py-1.5">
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
        "mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-ink text-paper",
        className,
      )}
    >
      <Sparkles className="size-3.5" />
    </span>
  );
}

export function AskMavrii() {
  const { locale, t } = useLanguage();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter(isStoredMessage).slice(-MAX_STORED)
        : [];
    } catch {
      return [];
    }
  });
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [streamingId, setStreamingId] = useState<string | null>(null);
  const [health, setHealth] = useState<HealthState>("unknown");

  const triggerRef = useRef<HTMLButtonElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    try {
      const persistable = messages
        .filter((message) => message.content.trim() && !message.error)
        .slice(-MAX_STORED);
      if (persistable.length > 0) {
        window.sessionStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(persistable),
        );
      } else {
        window.sessionStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Storage may be full or disabled; the in-memory chat still works.
    }
  }, [messages, streaming]);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(
      () => textareaRef.current?.focus(),
      reduce ? 0 : 220,
    );
    return () => window.clearTimeout(timer);
  }, [open, reduce]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    fetch("/api/chat", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("offline");
        const data = (await response.json()) as { ready?: boolean };
        if (!cancelled) setHealth(data.ready ? "ready" : "offline");
      })
      .catch(() => {
        if (!cancelled) setHealth("offline");
      });
    return () => {
      cancelled = true;
    };
  }, [open]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    viewport.scrollTo({
      top: viewport.scrollHeight,
      behavior: reduce || streaming ? "auto" : "smooth",
    });
  }, [messages, streaming, reduce, open]);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  const resize = useCallback((element: HTMLTextAreaElement) => {
    element.style.height = "auto";
    element.style.height = `${Math.min(element.scrollHeight, 132)}px`;
  }, []);

  const stop = useCallback(() => {
    abortRef.current?.abort();
  }, []);

  const clear = useCallback(() => {
    abortRef.current?.abort();
    setMessages([]);
    setStreaming(false);
    setStreamingId(null);
    setInput("");
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage failures.
    }
    window.setTimeout(() => textareaRef.current?.focus(), 0);
  }, []);

  const send = useCallback(
    async (raw: string) => {
      const question = raw.trim();
      if (!question || streaming) return;

      const history = messages
        .filter((message) => !message.error && message.content.trim())
        .slice(-12)
        .map((message) => ({
          role: message.role,
          content: message.content,
        }));

      const userMessage: ChatMessage = {
        id: makeId(),
        role: "user",
        content: question,
      };
      const assistantId = makeId();
      const assistantMessage: ChatMessage = {
        id: assistantId,
        role: "assistant",
        content: "",
      };

      setMessages((current) => [...current, userMessage, assistantMessage]);
      setInput("");
      setStreaming(true);
      setStreamingId(assistantId);
      if (textareaRef.current) textareaRef.current.style.height = "auto";

      const controller = new AbortController();
      abortRef.current = controller;
      let accumulated = "";
      let offline = false;

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            message: question,
            history,
            locale,
          }),
          signal: controller.signal,
        });

        if (!response.ok) {
          offline = response.status === 502 || response.status === 503;
          const fallback = offline ? t.chat.unavailable : t.chat.error;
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
          throw new Error(detail || fallback);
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
            setMessages((current) =>
              current.map((message) =>
                message.id === assistantId
                  ? { ...message, content: accumulated }
                  : message,
              ),
            );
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

        if (!accumulated.trim()) {
          throw new Error(t.chat.error);
        }
      } catch (error) {
        if (controller.signal.aborted) {
          setMessages((current) =>
            current.filter(
              (message) =>
                message.id !== assistantId || message.content.trim().length > 0,
            ),
          );
        } else {
          const message =
            error instanceof Error && error.message
              ? error.message
              : t.chat.error;
          if (offline) setHealth("offline");
          setMessages((current) =>
            current.map((item) =>
              item.id === assistantId
                ? {
                    ...item,
                    content: item.content.trim() ? item.content : message,
                    error: true,
                  }
                : item,
            ),
          );
        }
      } finally {
        setStreaming(false);
        setStreamingId(null);
        abortRef.current = null;
      }
    },
    [locale, messages, streaming, t],
  );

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

  const hasConversation = messages.length > 0;
  const suggestionVisible = !hasConversation;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? t.chat.close : t.chat.open}
        aria-expanded={open}
        aria-haspopup="dialog"
        className="group fixed bottom-5 right-5 z-[70] inline-flex h-11 items-center gap-2 rounded-full border border-line bg-paper/90 px-3.5 text-sm font-medium text-ink shadow-[0_12px_35px_rgba(0,0,0,0.14)] backdrop-blur-sm transition-[transform,border-color,background-color] duration-300 hover:-translate-y-0.5 hover:border-ink/40 hover:bg-card sm:bottom-7 sm:right-7"
      >
        <span className="relative grid size-6 place-items-center rounded-full bg-ink text-paper">
          <MessageCircle className="size-3.5" aria-hidden="true" />
          <span
            aria-hidden="true"
            className={cn(
              "absolute -right-0.5 -top-0.5 size-2 rounded-full border border-paper",
              health === "ready" ? "bg-accent" : "bg-muted",
            )}
          />
        </span>
        <span className="hidden sm:inline">{t.chat.trigger}</span>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="ask-mavrii-title"
            initial={reduce ? false : { opacity: 0, y: 22, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 14, scale: 0.985 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[90] flex flex-col overflow-hidden bg-paper sm:inset-auto sm:bottom-24 sm:right-7 sm:h-[min(680px,calc(100svh-8.5rem))] sm:w-[420px] sm:rounded-3xl sm:border sm:border-line sm:shadow-[0_30px_90px_rgba(0,0,0,0.24)]"
          >
            <header className="flex items-start justify-between gap-3 border-b border-line px-4 py-3.5 sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="relative grid size-9 shrink-0 place-items-center rounded-full bg-ink text-paper">
                  <Sparkles className="size-4" aria-hidden="true" />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-paper",
                      health === "ready" ? "bg-accent" : "bg-muted",
                    )}
                  />
                </span>
                <div className="min-w-0">
                  <h2
                    id="ask-mavrii-title"
                    className="truncate text-sm font-medium tracking-[-0.01em]"
                  >
                    {t.chat.title}
                  </h2>
                  <p className="mt-0.5 flex items-center gap-1.5 truncate text-[0.68rem] text-muted">
                    <span
                      className={cn(
                        "size-1.5 shrink-0 rounded-full",
                        health === "ready" ? "bg-accent" : "bg-muted",
                      )}
                      aria-hidden="true"
                    />
                    {health === "offline" ? t.chat.offline : t.chat.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <LanguageToggle />
                <button
                  type="button"
                  onClick={clear}
                  disabled={!hasConversation}
                  aria-label={t.chat.clear}
                  title={t.chat.clear}
                  className="grid size-9 place-items-center rounded-full border border-transparent text-muted transition-colors hover:border-line hover:bg-card hover:text-ink disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    triggerRef.current?.focus();
                  }}
                  aria-label={t.chat.close}
                  className="grid size-9 place-items-center rounded-full border border-line text-ink transition-colors hover:bg-card"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
            </header>

            <div
              ref={viewportRef}
              className="flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-5"
            >
              <div className="flex gap-2.5">
                <AssistantMark />
                <div className="max-w-[88%] rounded-2xl rounded-tl-md border border-line bg-card px-4 py-3">
                  <p className="text-sm leading-relaxed text-ink/90">
                    {t.chat.greeting}
                  </p>
                </div>
              </div>

              {suggestionVisible ? (
                <div className="mt-6 pl-[38px]">
                  <p className="label text-muted">{t.chat.suggestionsLabel}</p>
                  <div className="mt-3 grid gap-2">
                    {t.chat.suggestions.map((question) => (
                      <button
                        key={question}
                        type="button"
                        onClick={() => void send(question)}
                        disabled={streaming}
                        className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-paper/60 px-3.5 py-2.5 text-left text-[0.8rem] leading-relaxed text-ink/85 transition-colors hover:border-ink/30 hover:bg-card disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <span>{question}</span>
                        <ArrowUp
                          className="size-3.5 shrink-0 rotate-45 text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="mt-6 space-y-4">
                {messages.map((message) => {
                  const assistant = message.role === "assistant";
                  const isStreaming =
                    streaming && streamingId === message.id;

                  if (!assistant) {
                    return (
                      <div key={message.id} className="flex justify-end">
                        <div className="max-w-[85%] rounded-2xl rounded-br-md bg-ink px-4 py-2.5 text-paper">
                          <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">
                            {message.content}
                          </p>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div key={message.id} className="flex gap-2.5">
                      <AssistantMark />
                      <div
                        className={cn(
                          "max-w-[88%] rounded-2xl rounded-tl-md border px-4 py-3",
                          message.error
                            ? "border-accent/35 bg-accent-soft"
                            : "border-line bg-card",
                        )}
                      >
                        {message.content ? (
                          <ChatMarkdown
                            content={message.content}
                            streaming={isStreaming}
                          />
                        ) : (
                          <TypingDots label={t.chat.thinking} />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-line bg-paper/95 px-3.5 py-3 sm:px-4">
              <form onSubmit={handleSubmit}>
                <div className="flex items-end gap-2 rounded-2xl border border-line bg-card p-2 transition-colors focus-within:border-ink/40">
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
                    className="max-h-[132px] min-h-9 flex-1 resize-none bg-transparent px-2 py-1.5 text-sm leading-relaxed text-ink outline-none placeholder:text-muted/70"
                  />
                  {streaming ? (
                    <button
                      type="button"
                      onClick={stop}
                      aria-label={t.chat.stop}
                      title={t.chat.stop}
                      className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-paper transition-transform hover:scale-105"
                    >
                      <Square className="size-3.5 fill-current" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={!input.trim()}
                      aria-label={t.chat.send}
                      title={t.chat.send}
                      className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-paper transition-[transform,opacity] hover:scale-105 disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <ArrowUp className="size-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </form>
              <p className="mt-2 px-1 text-[0.62rem] leading-relaxed text-muted/85">
                {t.chat.disclaimer}
              </p>
            </div>
          </motion.section>
        ) : null}
      </AnimatePresence>
    </>
  );
}
