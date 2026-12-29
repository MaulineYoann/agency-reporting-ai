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
          className="inline-flex min-h-11 items-center rounded-full bg-[var(--color-accent)] px-5 font-bold text-white"
        >
          Retour au dashboard
        </Link>
      }
    />
  );
}
