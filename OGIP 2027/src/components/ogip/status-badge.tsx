import { statusMeta } from "@/lib/ogip-constants";
import { cn } from "@/lib/utils";

export function StatusBadge({
  status,
  className,
}: {
  status: string;
  className?: string;
}) {
  const meta = statusMeta(status);
  const dotClass =
    meta.tone === "green"
      ? "bg-emerald-700 dark:bg-emerald-400"
      : meta.tone === "amber"
        ? "bg-amber-700 dark:bg-amber-400"
        : meta.tone === "red"
          ? "bg-red-700 dark:bg-red-400"
          : "bg-muted-foreground";

  const pillClass =
    meta.tone === "green"
      ? "border-emerald-700/25 bg-emerald-700/10 text-emerald-900 dark:text-emerald-200"
      : meta.tone === "amber"
        ? "border-amber-700/25 bg-amber-700/10 text-amber-950 dark:text-amber-200"
        : meta.tone === "red"
          ? "border-red-700/25 bg-red-700/10 text-red-900 dark:text-red-200"
          : "border-border bg-muted text-muted-foreground";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-md border px-2.5 py-1 text-xs font-medium",
        pillClass,
        className,
      )}
    >
      <span
        className={cn("size-1.5 shrink-0 rounded-full", dotClass)}
        aria-hidden="true"
      />
      <span>{meta.label}</span>
    </span>
  );
}
