import Image from "next/image";
import SectionEyebrow from "./SectionEyebrow";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-background"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 20%, rgba(219,28,30,0.16), transparent 60%), radial-gradient(ellipse 55% 45% at 85% 85%, rgba(201,163,90,0.10), transparent 60%), radial-gradient(ellipse 60% 50% at 15% 95%, rgba(219,28,30,0.08), transparent 60%), linear-gradient(180deg, #09090b 0%, #0d0d10 55%, #09090b 100%)",
        }}
      />
      <div
        className="absolute left-1/2 top-1/2 h-[130vh] w-[130vh] -translate-x-1/2 -translate-y-1/2 opacity-[0.16] blur-[1px]"
        style={{
          maskImage:
            "radial-gradient(ellipse 55% 55% at 50% 50%, black 40%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 55% 55% at 50% 50%, black 40%, transparent 75%)",
        }}
      >
        <Image
          src="/brand/logo-mark.png"
          alt=""
          fill
          priority
          className="object-contain"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center animate-fade-in-up">
        <div className="mb-6">
          <SectionEyebrow align="center">Independent Game Studio</SectionEyebrow>
        </div>
        <h1 className="font-display text-6xl leading-[0.95] text-foreground sm:text-8xl">
          Build Games
          <br />
          Worth Remembering
        </h1>
        <p className="mt-8 max-w-xl text-base text-foreground-muted sm:text-lg">
          Project Ironside is an independent studio building polished,
          story-driven single-player experiences — not chasing trends, but
          creating memories that last long after the credits roll.
        </p>
        <a
          href="#games"
          className="mt-10 inline-flex items-center gap-2 border border-accent px-8 py-3 text-sm uppercase tracking-[0.2em] text-foreground transition-all duration-300 hover:bg-accent hover:glow-accent"
        >
          See Our Games
        </a>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-foreground-muted">
        <div className="h-10 w-px animate-pulse bg-foreground-muted/50" />
      </div>
    </section>
  );
}
