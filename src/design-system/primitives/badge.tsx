import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type BadgeTone = "neutral" | "success" | "warning" | "danger" | "accent";

const tones: Record<BadgeTone, string> = {
  neutral: "bg-[var(--color-surface-muted)] text-[var(--color-muted)]",
  success: "bg-[#dcfae6] text-[var(--color-success)]",
  warning: "bg-[#fef0c7] text-[var(--color-warning)]",
  danger: "bg-[#fee4e2] text-[var(--color-danger)]",
  accent: "bg-[var(--color-accent-soft)] text-[var(--color-accent-strong)] ring-1 ring-inset ring-[var(--color-accent)]/30",
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

export function Badge({ tone = "neutral", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide",
        tones[tone],
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      {props.children}
    </span>
  );
}
