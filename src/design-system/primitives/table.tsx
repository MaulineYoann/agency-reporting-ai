import type { TableHTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Table({ className, ...props }: TableHTMLAttributes<HTMLTableElement>) {
  return (
    <div className="overflow-x-auto">
      <table className={cn("w-full min-w-[42rem] border-collapse text-left text-sm", className)} {...props} />
    </div>
  );
}

export function Th({ className, ...props }: ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      className={cn(
        "border-b-2 border-[var(--color-border-strong)] bg-[var(--color-surface-muted)]/60 px-4 py-2.5 text-[11px] font-extrabold tracking-[0.12em] text-[var(--color-muted)] uppercase first:rounded-tl-[var(--radius-sm)] last:rounded-tr-[var(--radius-sm)]",
        className,
      )}
      {...props}
    />
  );
}

export function Td({ className, ...props }: TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={cn("border-b border-[var(--color-border)] px-4 py-3 align-middle", className)} {...props} />;
}
