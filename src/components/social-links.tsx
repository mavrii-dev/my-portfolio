"use client";

import { Mail } from "lucide-react";
import { GitHubIcon, HuggingFaceIcon } from "@/components/icons";
import { translations } from "@/lib/i18n";
import { useLocale } from "@/lib/locale";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SocialLinks({
  className,
  itemClassName,
  showLabels = false,
}: {
  className?: string;
  itemClassName?: string;
  showLabels?: boolean;
}) {
  const { locale } = useLocale();
  const T = translations[locale];

  const socials = [
    { label: T.socials.github, href: site.github, icon: GitHubIcon, external: true },
    {
      label: T.socials.huggingface,
      href: site.huggingface,
      icon: HuggingFaceIcon,
      external: true,
    },
    { label: T.socials.email, href: `mailto:${site.email}`, icon: Mail, external: false },
  ];

  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {socials.map(({ label, href, icon: Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
            aria-label={label}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border border-line text-muted transition-colors hover:border-ink/40 hover:bg-card hover:text-ink",
              showLabels
                ? "whitespace-nowrap px-4 py-2 text-sm"
                : "size-9 justify-center",
              itemClassName,
            )}
          >
            <Icon className="size-4" aria-hidden="true" />
            {showLabels ? <span>{label}</span> : null}
          </a>
        </li>
      ))}
    </ul>
  );
}
