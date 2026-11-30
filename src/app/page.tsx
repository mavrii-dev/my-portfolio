"use client";

import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Lab } from "@/components/lab";
import { Marquee } from "@/components/marquee";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteHeader } from "@/components/site-header";
import { Stack } from "@/components/stack";
import { Work } from "@/components/work";
import { site } from "@/lib/site";
import { siteUrl } from "@/lib/site-url";
import { useLocale } from "@/lib/locale";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mavrii",
  url: siteUrl,
  image: `${siteUrl}/og.png`,
  jobTitle: "AI/ML enthusiast & builder",
  email: `mailto:${site.email}`,
  sameAs: [site.github, site.huggingface],
  knowsAbout: [
    "Machine learning",
    "Large language models",
    "Autonomous AI agents",
    "Python",
    "Neural networks",
  ],
};

export default function Home() {
  const { locale } = useLocale();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <ScrollProgress />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Marquee />
        <Work locale={locale} />
        <Lab locale={locale} />
        <About locale={locale} />
        <Stack locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
