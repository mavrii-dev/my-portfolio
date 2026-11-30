"use client";

import { useLanguage } from "@/components/language-provider";
import { Logo } from "@/components/logo";
import { SocialLinks } from "@/components/social-links";
import { site } from "@/lib/site";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-line">
      <div className="container-x py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <a href="#top" aria-label="Mavrii — back to top">
              <Logo />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {t.footer.tagline}
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm">
              {site.navIds.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="text-muted transition-colors hover:text-ink"
                  >
                    {t.site.nav[id]}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-muted transition-colors hover:text-ink"
                >
                  {t.site.social.github}
                </a>
              </li>
              <li>
                <a
                  href={site.huggingface}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-muted transition-colors hover:text-ink"
                >
                  {t.site.social.huggingface}
                </a>
              </li>
            </ul>
          </nav>

          <SocialLinks />
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footer.copyright}</p>
          <p className="font-mono uppercase tracking-[0.14em]">
            {t.footer.noFake}
          </p>
          <a href="#top" className="link-underline w-fit">
            {t.footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
