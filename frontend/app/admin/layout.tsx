import { TournamentFooterStrip, TournamentNavbar } from "@/components/tournament/TournamentNavbar";

/** Admin stays within the tournament's standalone visual shell, without corporate chrome. */
export default function TournamentAdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="mtt-site flex min-h-full flex-col bg-arena-950">
    <a href="#admin-main" className="sr-only z-[80] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:bg-flare-500 focus:px-4 focus:py-2 focus:text-arena-950">Skip to admin content</a>
    <TournamentNavbar />
    <main id="admin-main" className="flex-1">{children}</main>
    <TournamentFooterStrip />
  </div>;
}
