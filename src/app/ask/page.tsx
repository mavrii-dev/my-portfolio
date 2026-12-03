import type { Metadata } from "next";
import { ChatWorkspace } from "@/components/chat/chat-workspace";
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
      <main id="main" tabIndex={-1} className="outline-none">
        <ChatWorkspace />
      </main>
    </>
  );
}
