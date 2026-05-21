import { cx } from "@/lib/cx";

const colors: Record<string, string> = {
  brand: "bg-brand-500",
  emerald: "bg-emerald-500",
  amber: "bg-amber-500",
  rose: "bg-rose-500",
};

export function ProgressBar({
  value,
  max = 100,
  color = "brand",
  showLabel = false,
}: {
  value: number;
  max?: number;
  color?: keyof typeof colors;
  showLabel?: boolean;
}) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 rounded-full bg-ink-100 overflow-hidden">
        <div
          className={cx("h-full rounded-full transition-all", colors[color])}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-[11px] tabular-nums text-ink-500">
          {Math.round(pct)}%
        </span>
      )}
    </div>
  );
}
