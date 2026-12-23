import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import SectionEyebrow from "@/components/SectionEyebrow";
import {
  features,
  logoFiles,
  logoPackUrl,
  longDescription,
  pressEmail,
  pressFacts,
  shortDescription,
  socialLinks,
  studioBlurb,
} from "@/data/press";

export const metadata: Metadata = {
  title: "Press Kit | Project Ironside",
  description:
    "Press kit for Project Ironside and Baron of Ashfall: facts, descriptions, logos and contact details.",
  openGraph: {
    title: "Press Kit | Project Ironside",
    description:
      "Facts, descriptions, logos and contact details for Project Ironside and Baron of Ashfall.",
  },
};

function H2({ children }: { children: string }) {
  return (
    <h2 className="font-display text-3xl tracking-widest text-foreground sm:text-4xl">
      {children}
    </h2>
  );
}

export default function PressPage() {
  return (
    <main className="flex-1 pt-16">
      <div className="border-b border-border bg-background-elevated">
        <div className="mx-auto max-w-4xl px-6 py-20 sm:px-10">
          <SectionEyebrow>Press Kit</SectionEyebrow>
          <h1 className="mt-4 font-display text-5xl tracking-widest text-foreground sm:text-6xl">
            Project Ironside
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground-muted sm:text-lg">
            Everything you need to write about Baron of Ashfall and the studio
            making it. Baron of Ashfall is in development, so screenshots and a
            trailer will be added here as they are ready.
          </p>
          <p className="mt-6 text-sm text-foreground-muted">
            Press enquiries:{" "}
            <a
              href={`mailto:${pressEmail}`}
              className="text-accent-secondary transition-colors hover:text-accent-secondary-hover"
            >
              {pressEmail}
            </a>
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-20 px-6 py-20 sm:px-10">
        <section aria-labelledby="facts">
          <H2>Fact Sheet</H2>
          <dl
            id="facts"
            className="mt-10 grid grid-cols-1 gap-x-10 sm:grid-cols-2"
          >
            {pressFacts.map((fact) => (
              <div
                key={fact.label}
                className="flex flex-col gap-1 border-t border-border py-4 sm:flex-row sm:gap-6"
              >
                <dt className="w-32 shrink-0 text-xs uppercase tracking-[0.2em] text-accent-secondary">
                  {fact.label}
                </dt>
                <dd className="text-sm text-foreground-muted">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm text-foreground-muted">
            Want the game page?{" "}
            <Link
              href="/games/baron-of-ashfall"
              className="text-accent-secondary transition-colors hover:text-accent-secondary-hover"
            >
              Baron of Ashfall
            </Link>
          </p>
        </section>

        <section>
          <H2>Descriptions</H2>
          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <h3 className="text-xs uppercase tracking-[0.3em] text-accent-secondary">
                Short description
              </h3>
              <p className="mt-4 text-base leading-relaxed text-foreground-muted">
                {shortDescription}
              </p>
              <h3 className="mt-10 text-xs uppercase tracking-[0.3em] text-accent-secondary">
                About the studio
              </h3>
              <p className="mt-4 text-base leading-relaxed text-foreground-muted">
                {studioBlurb}
              </p>
            </div>
            <div>
              <h3 className="text-xs uppercase tracking-[0.3em] text-accent-secondary">
                About the game
              </h3>
              {longDescription.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-4 text-base leading-relaxed text-foreground-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section>
          <H2>Key Features</H2>
          <p className="mt-4 max-w-2xl text-sm text-foreground-muted">
            Baron of Ashfall is in development. Each feature is marked with how
            far along it is.
          </p>
          <ul className="mt-10 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
            {features.map((feature) => (
              <li
                key={feature.text}
                className="flex items-start justify-between gap-4 border-t border-border py-4"
              >
                <span className="text-sm leading-relaxed text-foreground-muted">
                  {feature.text}
                </span>
                <span
                  className={`shrink-0 border px-2 py-0.5 text-[10px] uppercase tracking-[0.15em] ${
                    feature.status === "Planned"
                      ? "border-border text-foreground-muted"
                      : "border-accent text-accent"
                  }`}
                >
                  {feature.status}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <H2>Screenshots and Trailer</H2>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {["Trailer", "Screenshot 1", "Screenshot 2"].map((slot) => (
              <div
                key={slot}
                className="flex aspect-video flex-col items-center justify-center border border-dashed border-border bg-background-elevated text-center"
              >
                <span className="text-xs uppercase tracking-[0.2em] text-foreground-muted">
                  {slot}
                </span>
                <span className="mt-2 text-xs uppercase tracking-[0.2em] text-accent-secondary">
                  Coming soon
                </span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <H2>Logos</H2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {logoFiles.map((logo) => (
              <div key={logo.file} className="border border-border">
                <div className="flex h-56 items-center justify-center bg-background-elevated p-6">
                  <Image
                    src={logo.file}
                    alt={logo.label}
                    width={logo.width}
                    height={logo.height}
                    className="max-h-full w-auto object-contain"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-border px-4 py-3">
                  <span className="text-sm text-foreground-muted">
                    {logo.label}
                  </span>
                  <a
                    href={logo.file}
                    download
                    className="text-xs uppercase tracking-[0.15em] text-accent-secondary transition-colors hover:text-accent-secondary-hover"
                  >
                    Download PNG
                  </a>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-6">
            <a
              href={logoPackUrl}
              download
              className="border border-accent px-5 py-3 text-sm uppercase tracking-[0.15em] text-accent transition-colors hover:bg-accent hover:text-foreground"
            >
              Download the logo pack (zip)
            </a>
            <p className="max-w-md text-xs text-foreground-muted">
              Please use the logos as supplied, on dark backgrounds, without
              recolouring or stretching them.
            </p>
          </div>
        </section>

        <section>
          <H2>Find Us</H2>
          <ul className="mt-10 grid grid-cols-2 gap-x-10 sm:grid-cols-4">
            {socialLinks.map((link) => (
              <li key={link.label} className="border-t border-border py-4">
                {link.href ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-foreground transition-colors hover:text-accent-secondary"
                  >
                    {link.label}
                  </a>
                ) : (
                  <span className="text-sm text-foreground-muted">
                    {link.label}
                  </span>
                )}
                {link.note && (
                  <span className="mt-1 block text-[10px] uppercase tracking-[0.15em] text-accent-secondary">
                    {link.note}
                  </span>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-foreground-muted">
            A Steam page for Baron of Ashfall is coming. The wishlist link will
            go here when it is live.
          </p>
        </section>
      </div>
    </main>
  );
}
