import type { Metadata } from "next";
import SectionEyebrow from "@/components/SectionEyebrow";

export const metadata: Metadata = {
  title: "Studio | Project Ironside",
  description:
    "Project Ironside is an independent game studio building polished, story-driven single-player games.",
};

const pillars = [
  {
    title: "Quality First",
    description:
      "Every system is built properly the first time wherever practical.",
  },
  {
    title: "Respect the Player",
    description:
      "Players invest their time and money in us — we reward that investment.",
  },
  {
    title: "Finish What We Start",
    description:
      "A completed game is infinitely more valuable than an unfinished masterpiece.",
  },
  {
    title: "Continuous Improvement",
    description: "Every sprint leaves the project in a better state than before.",
  },
  {
    title: "Long-Term Thinking",
    description:
      "We're building a studio, not just a game — every decision serves what's next.",
  },
];

export default function StudioPage() {
  return (
    <main className="flex-1 pt-16">
      <div className="border-b border-border bg-background-elevated">
        <div className="mx-auto max-w-4xl px-6 py-20 sm:px-10">
          <SectionEyebrow>Our Studio</SectionEyebrow>
          <h1 className="mt-4 font-display text-5xl tracking-widest text-foreground sm:text-6xl">
            Build Games Worth Remembering
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground-muted sm:text-lg">
            Project Ironside is an independent studio building polished,
            story-driven single-player experiences — not chasing trends, but
            creating memories that last long after the credits roll. We
            started small and deliberately: The Landing Zone exists to prove
            out our pipeline before we commit fully to Baron of Ashfall, the
            larger RPG we're building toward.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10">
        <h2 className="font-display text-3xl tracking-widest text-foreground sm:text-4xl">
          Studio Philosophy
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {pillars.map((pillar, index) => (
            <div key={pillar.title} className="border-t border-border pt-5">
              <span className="font-display text-sm text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-base font-semibold text-foreground">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
