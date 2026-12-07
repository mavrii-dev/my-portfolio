"use client";

import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import { useLanguage } from "@/components/language-provider";
import { Logo } from "@/components/logo";
import { SocialLinks } from "@/components/social-links";
import { site } from "@/lib/site";
import { getUiCopy } from "@/lib/ui-copy";

export function Footer() {
  const { locale, t } = useLanguage();
  const ui = getUiCopy(locale);
  const stackItems = t.stack.groups.flatMap((group) => group.items);

  return (
    <footer className="relative z-10 border-t border-line bg-paper-2/94">
      <div className="container-x py-14 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr_0.7fr_0.8fr]">
          <div className="max-w-sm">
            <Link href="/" aria-label="Mavrii — home" className="inline-flex">
              <Logo />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {ui.footer.description}
            </p>
            <p className="mt-5 font-display text-xl leading-tight">
              {t.footer.tagline}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="eyebrow text-muted">{ui.footer.navigate}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/projects" className="text-muted transition-colors hover:text-ink">
                  {ui.nav.projects}
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted transition-colors hover:text-ink">
                  {ui.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted transition-colors hover:text-ink">
                  {ui.nav.contact}
                </Link>
              </li>
              <li>
                <Link href="/ask" className="text-muted transition-colors hover:text-ink">
                  {ui.nav.ask}
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow text-muted">{ui.footer.elsewhere}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 text-muted transition-colors hover:text-ink"
                >
                  GitHub
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={site.huggingface}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 text-muted transition-colors hover:text-ink"
                >
                  Hugging Face
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={"mailto:" + site.email}
                  className="break-all text-muted transition-colors hover:text-ink"
                >
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="eyebrow text-muted">{ui.footer.ask}</h2>
            <p className="mt-4 max-w-[16rem] text-sm leading-relaxed text-muted">
              {ui.ask.emptyBody}
            </p>
            <SocialLinks className="mt-4" />
          </div>
        </div>

        <ul
          aria-label="Toolchain"
          className="mt-12 flex flex-wrap gap-x-2 gap-y-1.5 border-t border-line pt-6"
        >
          {stackItems.map((item) => (
            <li
              key={item}
              className="rounded bg-raise px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-col gap-3 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {ui.footer.rights}</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em]">
            {ui.footer.status}
          </p>
          <a href="#top" className="link-underline w-fit hover:text-ink">
            {ui.common.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
