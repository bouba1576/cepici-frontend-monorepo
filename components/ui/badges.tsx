import { cx } from "@/lib/cx";
import {
  LICENCE_CATEGORIES,
  STATUS_LABELS,
  type CategoryKey,
  type StatusKey,
} from "@/lib/mock-data";
import { Icons } from "@/components/icons";

export function StatusBadge({
  status,
  className = "",
}: {
  status: StatusKey | string;
  className?: string;
}) {
  const s =
    (STATUS_LABELS as Record<string, { label: string; className: string; dot: string }>)[
      status
    ] || {
      label: status,
      className: "bg-ink-100 text-ink-700",
      dot: "bg-ink-400",
    };
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap",
        s.className,
        className,
      )}
    >
      <span className={cx("h-1.5 w-1.5 rounded-full", s.dot)} />
      {s.label}
    </span>
  );
}

const colorMap: Record<string, string> = {
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-200",
  indigo: "bg-indigo-50 text-indigo-700 border-indigo-200",
  amber: "bg-amber-50 text-amber-800 border-amber-200",
  orange: "bg-orange-50 text-orange-700 border-orange-200",
  rose: "bg-rose-50 text-rose-700 border-rose-200",
  fuchsia: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200",
  ink: "bg-ink-50 text-ink-700 border-ink-200",
};

export function CategoryPill({
  cat,
  size = "sm",
}: {
  cat: CategoryKey | string;
  size?: "xs" | "sm" | "md";
}) {
  const c =
    (LICENCE_CATEGORIES as Record<string, { color: string }>)[cat] || {
      color: "ink",
    };
  const sizes: Record<string, string> = {
    xs: "text-[10px] px-1.5 py-0.5",
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-2.5 py-1",
  };
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-md border font-semibold font-mono tabular-nums tracking-tight",
        colorMap[c.color],
        sizes[size],
      )}
    >
      {cat}
    </span>
  );
}

export function RiskBadge({ level }: { level?: string | null }) {
  if (!level) return null;
  const map: Record<string, string> = {
    Faible: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Modéré: "bg-amber-50 text-amber-800 border-amber-200",
    Important: "bg-orange-50 text-orange-700 border-orange-200",
    Majeur: "bg-rose-50 text-rose-700 border-rose-200",
  };
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium",
        map[level],
      )}
    >
      <Icons.ShieldAlert size={12} /> Risque {level.toLowerCase()}
    </span>
  );
}
