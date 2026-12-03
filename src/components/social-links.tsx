"use client";

import { Mail } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { GitHubIcon, HuggingFaceIcon } from "@/components/icons";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export const socials = [
  {
    key: "github",
    href: site.github,
    icon: GitHubIcon,
    external: true,
  },
  {
    key: "huggingface",
    href: site.huggingface,
    icon: HuggingFaceIcon,
    external: true,
  },
  {
    key: "email",
    href: `mailto:${site.email}`,
    icon: Mail,
    external: false,
  },
] as const;

export function SocialLinks({
  className,
  itemClassName,
  showLabels = false,
}: {
  className?: string;
  itemClassName?: string;
  showLabels?: boolean;
}) {
  const { t } = useLanguage();

  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {socials.map(({ key, href, icon: Icon, external }) => (
        <li key={key}>
          <a
            href={href}
            {...(external
              ? { target: "_blank", rel: "noreferrer noopener" }
              : {})}
            aria-label={t.site.social[key]}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border border-line text-muted transition-colors hover:border-muted/50 hover:bg-raise hover:text-ink",
              showLabels
                ? "whitespace-nowrap px-4 py-2 text-sm"
                : "size-9 justify-center",
              itemClassName,
            )}
          >
            <Icon className="size-4" aria-hidden="true" />
            {showLabels ? <span>{t.site.social[key]}</span> : null}
          </a>
        </li>
      ))}
    </ul>
  );
}
