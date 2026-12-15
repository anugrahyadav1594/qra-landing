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
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  if (pathname.startsWith("/tournament") || pathname.startsWith("/admin")) return null;

  return (
    <header className={`corporate-nav ${scrolled ? "is-scrolled" : ""}`}>
      <nav aria-label="Main" className="corporate-nav-inner">
        <Link href="/" aria-label="Quantrelic Analytics — home" className="corp-brand">
          <Logo className="h-8 w-8" />
          <span>Quantrelic <i>Analytics</i></span>
        </Link>
        <div className="corporate-nav-links">
          {NAV_LINKS.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname === link.href || pathname.startsWith(`${link.href}/`);
            return <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined} className={`corporate-nav-link ${active ? "is-active" : ""}`}>{link.label}</Link>;
          })}
        </div>
        <Link href="/tournament" className="corporate-nav-cta">Explore MTT <span aria-hidden="true">↗</span></Link>
        <button type="button" className="corporate-menu-button" aria-expanded={open} aria-controls="corporate-mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((value) => !value)}>
          <span /><span />
        </button>
      </nav>
      {open && <div id="corporate-mobile-menu" className="corporate-mobile-menu">
        <nav aria-label="Mobile" className="mx-auto flex max-w-[1440px] flex-col px-5 py-4 sm:px-8">
          {NAV_LINKS.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="corporate-mobile-link"><span>{link.label}</span><span aria-hidden="true">↗</span></Link>)}
          <Link href="/tournament" onClick={() => setOpen(false)} className="corporate-nav-cta mt-4 justify-center">Visit the tournament <span aria-hidden="true">↗</span></Link>
        </nav>
      </div>}
    </header>
  );
}
