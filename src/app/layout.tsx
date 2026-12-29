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
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[var(--color-ink)] focus:px-4 focus:py-2 focus:font-bold focus:text-white"
        >
          Aller au contenu
        </a>
        <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[#fbf8f1]/90 backdrop-blur">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <Link href="/" className="flex items-center gap-3" aria-label="Agency Reporting AI, retour au dashboard">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--color-ink)] text-lg font-black text-white shadow-[var(--shadow-sm)]">
                AR
              </span>
              <span>
                <span className="block font-black tracking-tight">Agency Reporting AI</span>
                <span className="block text-sm font-semibold text-[var(--color-muted)]">MVP marque blanche · démo fictive</span>
              </span>
            </Link>
            <nav aria-label="Navigation principale" className="flex flex-wrap gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-10 items-center rounded-full px-4 text-sm font-extrabold text-[var(--color-muted)] transition hover:bg-[var(--color-surface)] hover:text-[var(--color-ink)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main id="contenu" className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          {children}
        </main>
        <footer className="border-t border-[var(--color-border)] py-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 text-sm text-[var(--color-muted)] sm:px-6 lg:flex-row lg:justify-between lg:px-8">
            <p>Agency Reporting AI — prototype portfolio.</p>
            <p>Données fictives, commentaire simulé, validation humaine avant envoi.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
