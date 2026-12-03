"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Logo } from "@/components/logo";
import { SocialLinks } from "@/components/social-links";
import { getUiCopy } from "@/lib/ui-copy";
import { site } from "@/lib/site";

export function Footer() {
  const { locale } = useLanguage();
  const ui = getUiCopy(locale);

  return (
    <footer className="border-t border-line bg-card/40">
      <div className="container-x py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.7fr_0.8fr]">
          <div className="max-w-xs">
            <Link href="/" aria-label="Mavrii — home" className="inline-flex">
              <Logo />
            </Link>
            <p className="mt-4 text-[0.85rem] leading-relaxed text-muted">
              {ui.footer.description}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="label text-muted">{ui.footer.navigate}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/projects"
                  className="text-muted transition-colors hover:text-ink"
                >
                  {ui.nav.projects}
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-muted transition-colors hover:text-ink"
                >
                  {ui.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-muted transition-colors hover:text-ink"
                >
                  {ui.nav.contact}
                </Link>
              </li>
              <li>
                <Link
                  href="/ask"
                  className="text-muted transition-colors hover:text-ink"
                >
                  {ui.nav.ask}
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="label text-muted">{ui.footer.elsewhere}</h2>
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
                  href={`mailto:${site.email}`}
                  className="text-muted transition-colors hover:text-ink"
                >
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="label text-muted">{ui.footer.ask}</h2>
            <p className="mt-4 max-w-[15rem] text-[0.82rem] leading-relaxed text-muted">
              {ui.ask.emptyBody}
            </p>
            <SocialLinks className="mt-4" />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {ui.footer.rights}
          </p>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em]">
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
