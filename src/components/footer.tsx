import { Logo } from "@/components/logo";
import { SocialLinks } from "@/components/social-links";
import { translations, type Locale } from "@/lib/i18n";

type FooterProps = {
  locale: Locale;
};

export function Footer({ locale }: FooterProps) {
  const T = translations[locale];

  return (
    <footer className="border-t border-line">
      <div className="container-x py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <a href="#top" aria-label="Mavrii — back to top">
              <Logo />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {T.footer.about}
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm">
              {Object.entries(T.nav).map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="text-muted transition-colors hover:text-ink"
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="https://github.com/mavrii-dev"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-muted transition-colors hover:text-ink"
                >
                  {T.socials.github}
                </a>
              </li>
              <li>
                <a
                  href="https://huggingface.co/mavrii-dev"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-muted transition-colors hover:text-ink"
                >
                  {T.socials.huggingface}
                </a>
              </li>
            </ul>
          </nav>

          <SocialLinks />
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{T.footer.copyright}</p>
          <p className="font-mono uppercase tracking-[0.14em]">
            {T.footer.noFake}
          </p>
          <a href="#top" className="link-underline w-fit">
            {T.footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
