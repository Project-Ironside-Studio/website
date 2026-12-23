import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-14 sm:px-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="flex items-center gap-2 font-display text-xl tracking-widest text-foreground">
            <Image
              src="/brand/logo-mark.png"
              alt=""
              width={24}
              height={24}
              className="h-6 w-6"
            />
            PROJECT IRONSIDE
          </p>
          <p className="mt-2 max-w-sm text-sm text-foreground-muted">
            Build games worth remembering.
          </p>
        </div>

        <div className="flex flex-col gap-2 text-sm text-foreground-muted md:items-end">
          <a
            href="mailto:Contact@projectironside.com"
            className="transition-colors hover:text-foreground"
          >
            Contact@projectironside.com
          </a>
          <Link href="/press" className="transition-colors hover:text-foreground">
            Press kit
          </Link>
          <p>© {new Date().getFullYear()} Project Ironside. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
