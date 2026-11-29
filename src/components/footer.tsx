import { Logo } from "@/components/logo";
import { SocialLinks } from "@/components/social-links";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-x py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <a href="#top" aria-label="Mavrii — back to top">
              <Logo />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              AI/ML builder. Learning in public, shipping in small batches.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm">
              {site.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-muted transition-colors hover:text-ink"
                  >
                    {item.label}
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
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={site.huggingface}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-muted transition-colors hover:text-ink"
                >
                  Hugging Face
                </a>
              </li>
            </ul>
          </nav>

          <SocialLinks />
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© Mavrii. Built with Next.js.</p>
          <p className="font-mono uppercase tracking-[0.14em]">
            No fake metrics. Just projects.
          </p>
          <a href="#top" className="link-underline w-fit">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
