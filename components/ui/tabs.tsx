"use client";

import { cx } from "@/lib/cx";

export type Tab = { id: string; label: string; count?: number };

export function Tabs({
  tabs,
  current,
  onChange,
}: {
  tabs: Tab[];
  current: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="border-b border-ink-200">
      <div className="flex items-center gap-1">
        {tabs.map((t) => {
          const active = t.id === current;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onChange(t.id)}
              className={cx(
                "h-10 px-4 text-sm font-medium border-b-2 transition-colors",
                active
                  ? "border-brand-600 text-brand-700"
                  : "border-transparent text-ink-500 hover:text-ink-800",
              )}
            >
              {t.label}
              {t.count != null && (
                <span
                  className={cx(
                    "ml-2 text-[11px] rounded-full px-1.5 py-0.5",
                    active
                      ? "bg-brand-100 text-brand-700"
                      : "bg-ink-100 text-ink-600",
                  )}
                >
                  {t.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
