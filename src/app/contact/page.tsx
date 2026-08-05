import type { Metadata } from "next";
import SectionEyebrow from "@/components/SectionEyebrow";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact | Project Ironside",
  description:
    "Get in touch with Project Ironside — report a bug, share an idea, or just say hello.",
};

export default function ContactPage() {
  return (
    <main className="flex-1 pt-16">
      <div className="border-b border-border bg-background-elevated">
        <div className="mx-auto max-w-4xl px-6 py-20 sm:px-10">
          <SectionEyebrow>Contact</SectionEyebrow>
          <h1 className="mt-4 font-display text-5xl tracking-widest text-foreground sm:text-6xl">
            Get In Touch
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground-muted sm:text-lg">
            Found a bug? Have an idea for The Landing Zone or Baron of
            Ashfall? Press or business inquiry — or just want to say hello?
            Send us a message below.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ContactForm />
          </div>

          <div>
            <h2 className="text-xs uppercase tracking-[0.3em] text-accent-secondary">
              Direct
            </h2>
            <a
              href="mailto:Contact@projectironside.com"
              className="mt-5 block border-t border-border pt-3 text-sm text-foreground-muted transition-colors hover:text-foreground"
            >
              Contact@projectironside.com
            </a>

            <h2 className="mt-10 text-xs uppercase tracking-[0.3em] text-accent-secondary">
              Response Time
            </h2>
            <p className="mt-5 border-t border-border pt-3 text-sm leading-relaxed text-foreground-muted">
              We&apos;re a small studio, so replies may take a few days. We
              read everything.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
