import type { Metadata } from "next";

import { AuthGate } from "@/components/auth/AuthGate";
import { MotionVisibility } from "@/components/MotionVisibility";
import { CorporateFooterGate } from "@/components/CorporateFooterGate";
import { Nav } from "@/components/Nav";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/constants";

// Self-hosted variable fonts — offline-safe, no runtime font fetches.
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";

import "./globals.css";
import "./corporate.css";

const DEFAULT_TITLE = `${SITE_NAME} — Financial Technology, Thoughtfully Engineered`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_IN",
  },
  twitter: { card: "summary", title: DEFAULT_TITLE, description: SITE_DESCRIPTION },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <MotionVisibility />
        {/*
          AuthGate provides the tournament identity context to every route.
          When a Clerk publishable key is configured it also mounts
          <ClerkProvider> — otherwise the built-in passwordless flow is used
          and nothing from Clerk is rendered.
        */}
        <AuthGate>
          <Nav />
          <main className="flex-1">{children}</main>
          <CorporateFooterGate />
        </AuthGate>
      </body>
    </html>
  );
}
