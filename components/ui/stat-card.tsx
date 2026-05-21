import { cx } from "@/lib/cx";
import { Card } from "@/components/ui/card";
import { Icons, type IconComponent } from "@/components/icons";

type Trend = "up" | "down" | "alert" | undefined;

export function StatCard({
  label,
  value,
  delta,
  trend,
  sub,
  icon: Icon,
}: {
  label: string;
  value: string | number;
  delta?: string;
  trend?: Trend;
  sub?: string;
  icon?: IconComponent;
}) {
  const trendCfg = {
    up: { c: "text-emerald-600 bg-emerald-50", I: Icons.TrendingUp },
    down: { c: "text-rose-600 bg-rose-50", I: Icons.TrendingUp },
    alert: { c: "text-amber-700 bg-amber-50", I: Icons.AlertTriangle },
  }[trend as "up" | "down" | "alert"] || {
    c: "text-ink-600 bg-ink-100",
    I: Icons.Activity,
  };

  const TrendIcon = trendCfg.I;
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div className="text-xs font-medium text-ink-500">{label}</div>
        {Icon && (
          <div className="h-8 w-8 rounded-md bg-brand-50 text-brand-600 flex items-center justify-center">
            <Icon size={16} />
          </div>
        )}
      </div>
      <div className="mt-3 text-3xl font-semibold text-ink-900 tracking-tight tabular-nums">
        {value}
      </div>
      <div className="mt-2 flex items-center gap-2">
        {delta && (
          <span
            className={cx(
              "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-semibold",
              trendCfg.c,
            )}
          >
            <TrendIcon size={11} />
            {delta}
          </span>
        )}
        {sub && <span className="text-[11px] text-ink-500">{sub}</span>}
      </div>
    </Card>
  );
}
