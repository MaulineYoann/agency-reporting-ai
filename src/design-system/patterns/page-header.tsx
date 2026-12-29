import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <p className="text-xs font-black tracking-[0.18em] text-[var(--color-accent-strong)] uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-2 text-4xl font-black tracking-tight text-balance text-[var(--color-ink)] sm:text-5xl">
          {title}
        </h1>
        <p className="mt-3 text-lg leading-8 text-[var(--color-muted)]">{description}</p>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
