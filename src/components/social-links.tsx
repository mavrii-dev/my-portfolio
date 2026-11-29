import { Mail } from "lucide-react";
import { GitHubIcon, HuggingFaceIcon } from "@/components/icons";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export const socials = [
  { label: "GitHub", href: site.github, icon: GitHubIcon, external: true },
  {
    label: "Hugging Face",
    href: site.huggingface,
    icon: HuggingFaceIcon,
    external: true,
  },
  { label: "Email", href: `mailto:${site.email}`, icon: Mail, external: false },
];

export function SocialLinks({
  className,
  itemClassName,
  showLabels = false,
}: {
  className?: string;
  itemClassName?: string;
  showLabels?: boolean;
}) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {socials.map(({ label, href, icon: Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            {...(external
              ? { target: "_blank", rel: "noreferrer noopener" }
              : {})}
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
