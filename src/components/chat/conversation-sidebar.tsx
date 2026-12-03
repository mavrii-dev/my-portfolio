"use client";

import { MessageSquare, Plus, Trash2, X } from "lucide-react";
import type { UiCopy } from "@/lib/ui-copy";
import { cn } from "@/lib/utils";

export type ConversationSummary = {
  id: string;
  title: string;
  updatedAt: number;
};

export function ConversationSidebar({
  conversations,
  activeId,
  onNew,
  onSelect,
  onDelete,
  onClear,
  onClose,
  ui,
  className,
}: {
  conversations: ConversationSummary[];
  activeId: string | null;
  onNew: () => void;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onClear: () => void;
  onClose?: () => void;
  ui: UiCopy;
  className?: string;
}) {
  const startOfToday = new Date().setHours(0, 0, 0, 0);
  const today = conversations.filter(
    (conversation) => conversation.updatedAt >= startOfToday,
  );
  const earlier = conversations.filter(
    (conversation) => conversation.updatedAt < startOfToday,
  );

  function group(title: string, items: ConversationSummary[]) {
    if (items.length === 0) return null;
    return (
      <div>
        <h3 className="px-2 pb-1.5 pt-4 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted/70">
          {title}
        </h3>
        <ul className="space-y-0.5">
          {items.map((conversation) => {
            const active = conversation.id === activeId;
            return (
              <li key={conversation.id} className="group/item relative">
                <button
                  type="button"
                  onClick={() => onSelect(conversation.id)}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-lg py-2 pl-2 pr-8 text-left text-[0.8rem] transition-colors",
                    active
                      ? "bg-raise text-ink"
                      : "text-muted hover:bg-raise/60 hover:text-ink",
                  )}
                >
                  <MessageSquare
                    className="size-3.5 shrink-0 opacity-70"
                    aria-hidden="true"
                  />
                  <span className="truncate">{conversation.title}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(conversation.id)}
                  aria-label={`${ui.ask.deleteChat}: ${conversation.title}`}
                  className="absolute right-1 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded text-muted opacity-0 transition-opacity hover:bg-paper hover:text-ink focus-visible:opacity-100 group-hover/item:opacity-100"
                >
                  <Trash2 className="size-3.5" aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  return (
    <div className={cn("flex h-full flex-col", className)}>
      <div className="flex items-center gap-2 p-3">
        <button
          type="button"
          onClick={onNew}
          className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-line bg-paper text-[0.8rem] font-medium text-ink transition-colors hover:bg-raise"
        >
          <Plus className="size-3.5" aria-hidden="true" />
          {ui.ask.newChat}
        </button>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label={ui.ask.sidebarClose}
            className="grid size-9 shrink-0 place-items-center rounded-lg border border-line text-muted transition-colors hover:bg-raise hover:text-ink lg:hidden"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <div className="flex-1 overflow-y-auto px-2 pb-3">
        {conversations.length === 0 ? (
          <p className="px-2 py-6 text-[0.78rem] leading-relaxed text-muted">
            {ui.ask.noHistory}
          </p>
        ) : (
          <>
            {group(ui.ask.today, today)}
            {group(ui.ask.earlier, earlier)}
          </>
        )}
      </div>

      <div className="border-t border-line p-3">
        <button
          type="button"
          onClick={onClear}
          disabled={conversations.length === 0}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[0.72rem] text-muted transition-colors hover:bg-raise hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Trash2 className="size-3" aria-hidden="true" />
          {ui.ask.clearHistory}
        </button>
      </div>
    </div>
  );
}
