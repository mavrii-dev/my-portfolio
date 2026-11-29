import { LogoMark } from "@/components/logo";

export function IntroLoader() {
  return (
    <div className="intro-loader" aria-hidden="true">
      <div className="flex w-[min(78vw,320px)] flex-col items-center">
        <LogoMark className="intro-mark size-14" />
        <p className="intro-mark mt-5 text-2xl font-semibold tracking-[-0.04em]">
          mavrii<span className="text-accent">.</span>
        </p>
        <div className="mt-6 h-px w-full overflow-hidden bg-line">
          <div className="intro-bar h-px w-full bg-accent" />
        </div>
        <p className="label mt-4 text-muted">loading the good stuff</p>
      </div>
    </div>
  );
}
