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
    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <p className="text-[13px] font-semibold tracking-[0.08em] text-[var(--color-accent-strong)] uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-2 text-[2rem] leading-[1.08] font-semibold tracking-[-0.025em] text-balance text-[var(--color-ink)] sm:text-[2.5rem]">
          {title}
        </h1>
        <p className="mt-3 max-w-xl text-[15px] leading-6 text-[var(--color-muted)]">{description}</p>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
