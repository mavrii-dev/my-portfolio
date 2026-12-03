import { About } from "@/components/about";
import { AskTeaser } from "@/components/ask-teaser";
import { Hero } from "@/components/hero";
import { SiteFrame } from "@/components/site-frame";
import { Stack } from "@/components/stack";
import { Work } from "@/components/work";
import { en } from "@/lib/i18n";
import { site } from "@/lib/site";
import { siteUrl } from "@/lib/site-url";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mavrii",
  url: siteUrl,
  image: `${siteUrl}/og.png`,
  jobTitle: en.site.role,
  email: `mailto:${site.email}`,
  sameAs: [site.github, site.huggingface],
  knowsAbout: [
    "Machine learning",
    "Large language models",
    "AI agents",
    "Retrieval augmented generation",
    "Python",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteFrame>
        <Hero />
        <Work />
        <About />
        <Stack />
        <AskTeaser />
      </SiteFrame>
    </>
  );
}
