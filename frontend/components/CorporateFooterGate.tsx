"use client";

import { usePathname } from "next/navigation";

import { Footer } from "@/components/Footer";

/** The company footer must not cross into the standalone MTT/admin shells. */
export function CorporateFooterGate() {
  const pathname = usePathname();
  if (pathname.startsWith("/tournament") || pathname.startsWith("/admin")) return null;
  return <Footer />;
}
