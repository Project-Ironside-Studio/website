"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Games", href: "/#games" },
  { label: "Studio", href: "/studio" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/#contact" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
        <Link
          href="/"
          className="flex items-center gap-3 font-display text-2xl tracking-widest text-foreground"
        >
          <Image
            src="/brand/logo-mark.png"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8"
            priority
          />
          PROJECT IRONSIDE
        </Link>

        <nav className="hidden gap-8 sm:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm uppercase tracking-[0.15em] text-foreground-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="relative flex h-8 w-8 flex-col items-center justify-center gap-1.5 sm:hidden"
        >
          <span
            className="h-px w-6 bg-foreground"
            style={{
              transition: "transform 200ms ease-out",
              transform: isMenuOpen
                ? "translateY(3.5px) rotate(45deg)"
                : "none",
            }}
          />
          <span
            className="h-px w-6 bg-foreground"
            style={{
              transition: "transform 200ms ease-out",
              transform: isMenuOpen
                ? "translateY(-3.5px) rotate(-45deg)"
                : "none",
            }}
          />
        </button>
      </div>

      <nav
        id="mobile-nav"
        className="overflow-hidden border-t border-border/60 bg-background sm:hidden"
        style={{
          maxHeight: isMenuOpen ? "20rem" : "0",
          transition: "max-height 300ms ease-out",
        }}
      >
        <div className="flex flex-col px-6 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="border-b border-border/60 py-4 text-sm uppercase tracking-[0.15em] text-foreground-muted transition-colors last:border-b-0 hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
