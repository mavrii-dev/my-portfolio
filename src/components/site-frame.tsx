import { BackToTop } from "@/components/back-to-top";
import { ChapterHud } from "@/components/immersive/chapter-hud";
import { WorldCanvas } from "@/components/immersive/world-canvas";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteHeader } from "@/components/site-header";
import { cn } from "@/lib/utils";

export type CanvasMode = "journey" | "ambient" | "none";

export function SiteFrame({
  children,
  canvas = "none",
}: {
  children: React.ReactNode;
  canvas?: CanvasMode;
}) {
  return (
    <>
      <SiteHeader />
      <ScrollProgress />

      {canvas !== "none" ? (
        <>
          <WorldCanvas mode={canvas} />
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none fixed inset-0 z-[1]",
              canvas === "journey"
                ? "bg-[linear-gradient(to_bottom,rgba(255,255,255,0.16),rgba(255,255,255,0)_24%,rgba(255,255,255,0)_58%,rgba(9,20,16,0.26))]"
                : "bg-[color-mix(in_srgb,var(--paper)_84%,transparent)]",
            )}
          />
        </>
      ) : null}

      {canvas === "journey" ? <ChapterHud /> : null}

      <main id="main" tabIndex={-1} className="relative z-10 outline-none">
        {children}
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
