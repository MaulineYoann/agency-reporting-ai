import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type AlertTone = "info" | "success" | "warning" | "danger";

const alertTones: Record<AlertTone, string> = {
  info: "border-[var(--color-accent)]/40 bg-[var(--color-accent-soft)]/50 text-[var(--color-accent-strong)]",
  success: "border-[#a6f4c5] bg-[#ecfdf3] text-[#027a48]",
  warning: "border-[#fedf89] bg-[#fffaeb] text-[#b54708]",
  danger: "border-[#fecdca] bg-[#fef3f2] text-[#b42318]",
};

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  tone?: AlertTone;
  title: string;
  children?: ReactNode;
}

export function Alert({ tone = "info", title, children, className, ...props }: AlertProps) {
  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      className={cn("rounded-[var(--radius-md)] border border-l-4 px-4 py-3", alertTones[tone], className)}
      {...props}
    >
      <p className="font-extrabold tracking-tight">{title}</p>
      {children ? <div className="mt-1 text-sm leading-6">{children}</div> : null}
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface)] px-6 py-10 text-center">
      <p className="text-lg font-extrabold text-[var(--color-ink)]">{title}</p>
      <p className="mx-auto mt-2 max-w-md leading-7 text-[var(--color-muted)]">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn("animate-pulse rounded-[var(--radius-md)] bg-[var(--color-surface-muted)]", className)}
      {...props}
    />
  );
}
