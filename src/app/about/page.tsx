import type { Metadata } from "next";
import { AboutView } from "./about-view";

export const metadata: Metadata = {
  title: "About",
  description:
    "Ali (Mavrii) is an independent developer building AI systems, agents and developer tools in Python.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutView />;
}
