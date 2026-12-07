import type { Metadata } from "next";
import { ChatWorkspace } from "@/components/chat/chat-workspace";
import { WorldCanvas } from "@/components/immersive/world-canvas";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Ask Mavrii",
  description:
    "Ask Mavrii about Ali's projects, experience and technical work. A retrieval assistant grounded in the notes behind this site.",
  alternates: { canonical: "/ask" },
};

export default function AskPage() {
  return (
    <>
      <SiteHeader />
      <WorldCanvas mode="ambient" />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-[color-mix(in_srgb,var(--paper)_84%,transparent)]"
      />
      <main id="main" tabIndex={-1} className="relative z-10 outline-none">
        <ChatWorkspace />
      </main>
    </>
  );
}
