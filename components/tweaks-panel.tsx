"use client";

import { useState } from "react";
import { useTweaks } from "./tweaks-provider";
import { LICENCE_CATEGORIES, ROLES, type CategoryKey, type RoleKey } from "@/lib/mock-data";
import { cx } from "@/lib/cx";

export function TweaksPanel() {
  const { tweaks, setTweak } = useTweaks();
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed right-4 bottom-4 z-[60] h-9 w-9 rounded-full bg-white/80 backdrop-blur border border-ink-200 shadow-pop text-ink-700 hover:bg-white flex items-center justify-center text-sm font-semibold"
        title="Ouvrir le panneau Tweaks"
      >
        ⚙
      </button>
    );
  }

  return (
    <div className="fixed right-4 bottom-4 z-[60] w-[280px] bg-white/90 backdrop-blur-xl border border-ink-200 rounded-2xl shadow-pop overflow-hidden">
      <div className="px-4 py-2.5 border-b border-ink-100 flex items-center justify-between bg-ink-50/60">
        <div className="text-[11px] font-semibold tracking-wider uppercase text-ink-600">
          Tweaks
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="h-6 w-6 rounded-md hover:bg-ink-100 text-ink-500 flex items-center justify-center text-xs"
            aria-label="Réduire"
          >
            {collapsed ? "+" : "−"}
          </button>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="h-6 w-6 rounded-md hover:bg-ink-100 text-ink-500 flex items-center justify-center text-xs"
            aria-label="Fermer"
          >
            ×
          </button>
        </div>
      </div>
      {!collapsed && (
        <div className="p-4 space-y-4 text-[12px]">
          <div>
            <label className="block">
              <div className="font-medium text-ink-700 mb-1">Rôle utilisateur</div>
              <select
                value={tweaks.role}
                onChange={(e) => setTweak("role", e.target.value as RoleKey)}
                className="w-full h-8 px-2 bg-white border border-ink-200 rounded-md text-[12px]"
              >
                {Object.entries(ROLES).map(([k, r]) => (
                  <option key={k} value={k}>
                    {r.label} ·{" "}
                    {r.portal === "public"
                      ? "Public"
                      : r.portal === "admin"
                        ? "CEPICI"
                        : "Ministère"}
                  </option>
                ))}
              </select>
            </label>
            <div className="mt-1 text-[11px] text-ink-500">
              Le portail s&apos;ajuste automatiquement.
            </div>
          </div>

          <div>
            <label className="block">
              <div className="font-medium text-ink-700 mb-1">
                Catégorie de licence
              </div>
              <select
                value={tweaks.category}
                onChange={(e) =>
                  setTweak("category", e.target.value as CategoryKey)
                }
                className="w-full h-8 px-2 bg-white border border-ink-200 rounded-md text-[12px]"
              >
                {Object.entries(LICENCE_CATEGORIES).map(([k, c]) => (
                  <option key={k} value={k}>
                    {k} — {c.subtitle}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div>
            <div className="font-medium text-ink-700 mb-1">Densité</div>
            <div className="flex bg-ink-100 rounded-md p-0.5">
              {[
                { value: "compact", label: "Compact" },
                { value: "comfortable", label: "Confort" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() =>
                    setTweak("density", opt.value as "compact" | "comfortable")
                  }
                  className={cx(
                    "flex-1 h-7 rounded text-[11px] font-medium transition",
                    tweaks.density === opt.value
                      ? "bg-white shadow-sm text-ink-900"
                      : "text-ink-600 hover:text-ink-900",
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
