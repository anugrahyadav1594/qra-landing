import Link from "next/link";

import { Logo } from "@/components/Logo";
import { COMPANY_NAME, FOOTER_COLUMNS, FOOTER_TAGLINE, SITE_NAME } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="corporate-footer">
      <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="corporate-footer-main">
          <div className="max-w-sm">
            <Link href="/" className="corp-brand" aria-label="Quantrelic Analytics home"><Logo className="h-8 w-8" /><span>Quantrelic <i>Analytics</i></span></Link>
            <p className="mt-5 max-w-xs text-sm leading-6 text-slate-300/55">{FOOTER_TAGLINE}</p>
            <Link href="/tournament" className="corp-footer-mtt mt-7">Mumbai Trading Tournament <span aria-hidden="true">↗</span></Link>
          </div>
          {FOOTER_COLUMNS.map((column) => <div key={column.title}>
            <p className="corp-eyebrow">{column.title}</p>
            <ul className="mt-4 space-y-3">{column.links.map((link) => <li key={link.href}><Link href={link.href} className="corporate-footer-link">{link.label}</Link></li>)}</ul>
          </div>)}
        </div>
        <div className="corporate-footer-bottom">
          <p>© {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</p>
          <p>{SITE_NAME} · Parent company of the Mumbai Trading Tournament</p>
        </div>
      </div>
    </footer>
  );
}
