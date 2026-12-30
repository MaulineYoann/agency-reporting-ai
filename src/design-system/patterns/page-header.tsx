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
        <p className="flex items-center gap-3 font-mono text-xs font-bold tracking-[0.18em] text-[var(--color-accent-strong)] uppercase">
          <span aria-hidden="true" className="h-0.5 w-8 bg-[var(--color-accent)]" />
          {eyebrow}
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-[-0.03em] text-balance text-[var(--color-ink)] sm:text-[3.4rem] sm:leading-[1.02]">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--color-muted)]">{description}</p>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
