import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agency Reporting AI — MVP démo",
  description:
    "Reporting mensuel marque blanche pour agences, avec données fictives, anomalies par règles et commentaire brouillon simulé à valider.",
};

const navigation = [
  { href: "/", label: "Dashboard" },
  { href: "/reports/atelier-lumiere", label: "Rapport exemple" },
  { href: "/design-system", label: "Design system" },
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[var(--color-accent)] focus:px-4 focus:py-2 focus:font-bold focus:text-white"
        >
          Aller au contenu
        </a>
        <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-surface)]/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-3 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
            <Link href="/" className="flex items-center gap-3" aria-label="Agency Reporting AI, retour au dashboard">
              <span aria-hidden="true" className="flex h-9 w-9 items-end justify-center gap-1 rounded-[var(--radius-md)] bg-[var(--color-accent)] pb-2">
                <span className="w-1.5 rounded-sm bg-white/60" style={{ height: 10 }} />
                <span className="w-1.5 rounded-sm bg-white" style={{ height: 18 }} />
                <span className="w-1.5 rounded-sm bg-[var(--color-sky)]" style={{ height: 14 }} />
              </span>
              <span>
                <span className="block text-[15px] font-semibold tracking-[-0.01em]">Agency Reporting AI</span>
                <span className="block text-xs text-[var(--color-muted)]">Reporting marque blanche</span>
              </span>
            </Link>
            <nav aria-label="Navigation principale" className="flex flex-wrap gap-1 rounded-full bg-[var(--color-surface-muted)] p-1">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-9 items-center rounded-full px-4 text-sm font-medium text-[var(--color-muted)] transition hover:bg-white hover:text-[var(--color-ink)] hover:shadow-[var(--shadow-sm)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main id="contenu" className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 lg:py-10">
          {children}
        </main>
        <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)] py-6">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 text-[13px] text-[var(--color-muted)] sm:px-8 lg:flex-row lg:justify-between">
            <p>Agency Reporting AI — prototype portfolio.</p>
            <p>Données fictives, commentaire simulé, validation humaine avant envoi.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
