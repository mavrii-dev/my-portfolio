"use client";

import { useEffect, useState } from "react";
import { CHAPTERS, type ChapterId } from "@/components/immersive/scene-chapters";
import { useLanguage } from "@/components/language-provider";
import { getUiCopy } from "@/lib/ui-copy";
import { cn } from "@/lib/utils";

/**
 * Chapter rail.
 *
 * The world canvas writes the active chapter onto <html data-chapter> as the
 * camera arrives at a framing. This reads it back and shows where you are in
 * the journey. Purely a marker — every chapter is also in the document order,
 * so nothing here is required to read the page.
 */
export function ChapterHud() {
  const { locale } = useLanguage();
  const ui = getUiCopy(locale);
  const [active, setActive] = useState<ChapterId>(CHAPTERS[0].id);

  useEffect(() => {
    const read = () => {
      const value = document.documentElement.dataset.chapter;
      if (value) setActive(value as ChapterId);
    };
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-chapter"],
    });
    return () => observer.disconnect();
  }, []);

  const labels: Record<ChapterId, string> = {
    sky: ui.story.chapterSky,
    grove: ui.story.chapterGrove,
    roots: ui.story.chapterRoots,
    canopy: ui.story.chapterCanopy,
    clearing: ui.story.chapterClearing,
    horizon: ui.story.chapterHorizon,
  };

  return (
    <nav
      aria-label="Journey chapters"
      className="pointer-events-none fixed left-3 top-1/2 z-30 hidden -translate-y-1/2 xl:block"
    >
      <ol className="space-y-2.5">
        {CHAPTERS.map((chapter, index) => {
          const isActive = chapter.id === active;
          return (
            <li key={chapter.id} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={cn(
                  "h-px transition-all duration-300",
                  isActive ? "w-4 bg-accent" : "w-2 bg-[#16241c]/25",
                )}
              />
              <span
                title={labels[chapter.id]}
                className={cn(
                  "font-mono text-[10px] tracking-[0.14em] transition-colors duration-300",
                  isActive
                    ? "text-[#16241c] drop-shadow-[0_1px_6px_rgba(255,255,255,0.9)]"
                    : "text-[#16241c]/35",
                )}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
