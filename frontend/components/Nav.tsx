"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Logo } from "@/components/Logo";
import { NAV_LINKS } from "@/lib/constants";

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  if (pathname.startsWith("/tournament") || pathname.startsWith("/admin")) return null;

  return (
    <header className={`corporate-nav sticky top-0 z-50 transition-colors duration-300 ${scrolled ? "is-scrolled" : ""}`}>
      <nav aria-label="Main" className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <Link href="/" aria-label="Quantrelic Analytics — home" className="flex shrink-0 items-center gap-3">
          <Logo className="h-7 w-auto object-contain" />
          <span className="font-display text-[15px] font-semibold tracking-[-.02em] text-paper">Quantrelic <span className="font-normal text-paper-dim/65">Analytics</span></span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="corporate-nav-link">
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <Link href="/tournament" className="corporate-nav-cta">Explore MTT <span aria-hidden="true">↗</span></Link>
        </div>

        <button type="button" className="corporate-menu-button lg:hidden" aria-expanded={open} aria-controls="corporate-mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((value) => !value)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>
      {open && <div id="corporate-mobile-menu" className="corporate-mobile-menu lg:hidden">
        <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col px-5 py-5 sm:px-8">
          {NAV_LINKS.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="corporate-mobile-link">{link.label}<span aria-hidden="true">↗</span></Link>)}
          <Link href="/tournament" onClick={() => setOpen(false)} className="corporate-nav-cta mt-4 justify-center">Explore the Mumbai Trading Tournament <span aria-hidden="true">↗</span></Link>
        </nav>
      </div>}
    </header>
  );
}
