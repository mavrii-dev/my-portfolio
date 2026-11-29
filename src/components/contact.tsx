import { Mail } from "lucide-react";
import { CopyEmail } from "@/components/copy-email";
import { MascotPortrait } from "@/components/mascot";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SocialLinks } from "@/components/social-links";
import { site } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden">
      <div className="container-x py-24 sm:py-32">
        <SectionHeading
          index="05"
          label="Contact"
          title={
            <>
              Got something{" "}
              <span className="display-serif italic">worth building?</span>
            </>
          }
        />

        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted">
                I&apos;m open to developer collaborations, open-source work,
                internships, and AI projects with an interesting problem. If
                you&apos;re building something and think I could help, my inbox
                is open.
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${site.email}`}
                  className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper transition-transform duration-300 hover:-translate-y-0.5"
                >
                  Email me
                  <Mail
                    className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <CopyEmail email={site.email} />
                <a
                  href={`mailto:${site.email}`}
                  className="font-mono text-[0.72rem] text-muted transition-colors hover:text-ink"
                >
                  {site.email}
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                <SocialLinks showLabels />
                <p className="label text-muted">
                  Replies when I&apos;m not deep in a bug
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="lg:col-span-4">
            <div className="relative mx-auto w-full max-w-[280px]">
              <MascotPortrait label="status — say hi" />
              <div className="absolute -right-3 -top-3 rotate-3 rounded-2xl border border-line bg-paper px-3 py-2 font-mono text-[0.68rem] lowercase shadow-sm">
                say hi.
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
