import Link from "next/link";
import { EmptyState } from "@/design-system/primitives/feedback";

export default function NotFound() {
  return (
    <EmptyState
      title="Rapport introuvable"
      description="Ce client fictif n’existe pas dans la démo. Reviens au dashboard pour choisir un rapport disponible."
      action={
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-[var(--radius-md)] bg-[var(--color-accent)] px-5 font-bold text-white transition hover:bg-[var(--color-accent-strong)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
        >
          Retour au dashboard
        </Link>
      }
    />
  );
}
