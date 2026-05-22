"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { cx } from "@/lib/cx";
import { Icons, type IconName } from "@/components/icons";
import { BrandMark } from "@/components/ui/brand-mark";

export type NavItem =
  | { section: string; path?: never; label?: never; icon?: never; badge?: never; href?: never }
  | {
      section?: never;
      path: string;
      href?: string;
      label: string;
      icon?: IconName;
      badge?: number | string;
    };

type Brand = "blue" | "slate" | "teal";

export function Sidebar({
  brand = "blue",
  items,
  currentPath,
  footer,
  header,
}: {
  brand?: Brand;
  items: NavItem[];
  currentPath: string;
  footer?: ReactNode;
  header?: ReactNode;
}) {
  const bgs: Record<Brand, string> = {
    blue: "bg-brand-900 text-white",
    slate: "bg-ink-900 text-white",
    teal: "bg-[#0d4a4a] text-white",
  };
  const accent: Record<
    Brand,
    { active: string; hover: string; muted: string; border: string }
  > = {
    blue: {
      active: "bg-brand-700 text-white",
      hover: "text-brand-100 hover:bg-brand-800",
      muted: "text-brand-200/70",
      border: "border-brand-800",
    },
    slate: {
      active: "bg-ink-700 text-white",
      hover: "text-ink-100 hover:bg-ink-800",
      muted: "text-ink-300",
      border: "border-ink-700",
    },
    teal: {
      active: "bg-[#136565] text-white",
      hover: "text-teal-50 hover:bg-[#0f5757]",
      muted: "text-teal-100/70",
      border: "border-[#0a3838]",
    },
  };
  const a = accent[brand];

  return (
    <aside className={cx("flex flex-col w-64 flex-shrink-0", bgs[brand])}>
      <div className={cx("h-16 px-5 flex items-center border-b", a.border)}>
        <BrandMark inverted />
      </div>
      {header && (
        <div className={cx("px-4 py-3 border-b", a.border)}>{header}</div>
      )}

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        {items.map((item, i) => {
          if (item.section) {
            return (
              <div
                key={`section-${i}`}
                className={cx(
                  "px-3 pt-4 pb-1 text-[10px] font-semibold uppercase tracking-wider",
                  a.muted,
                )}
              >
                {item.section}
              </div>
            );
          }
          const Icon = item.icon ? Icons[item.icon] : null;
          const active = currentPath === item.path;
          const href = item.href ?? item.path ?? "#";
          return (
            <Link
              key={item.path}
              href={href}
              className={cx(
                "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors text-left",
                active ? a.active : a.hover,
              )}
            >
              {Icon && <Icon size={16} className="flex-shrink-0" />}
              <span className="flex-1 truncate">{item.label}</span>
              {item.badge != null && (
                <span
                  className={cx(
                    "text-[10px] font-semibold rounded-full px-1.5 py-0.5",
                    active ? "bg-white/20 text-white" : "bg-white/10 text-white",
                  )}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {footer && (
        <div className={cx("p-3 border-t", a.border)}>{footer}</div>
      )}
    </aside>
  );
}
