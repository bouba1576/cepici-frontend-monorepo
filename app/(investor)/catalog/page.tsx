"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Card,
  PageHeader,
  Input,
  CategoryPill,
} from "@/components/ui";
import { Icons } from "@/components/icons";
import { cx } from "@/lib/cx";
import {
  LICENCE_CATALOG,
  LICENCE_CATEGORIES,
  SECTORS,
} from "@/lib/mock-data";

export default function CatalogPage() {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<string>("all");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filtered = useMemo(() => {
    return LICENCE_CATALOG.filter((l) => {
      if (activeCat !== "all" && l.category !== activeCat) return false;
      if (
        query &&
        !`${l.libelle} ${l.code} ${l.ministere}`
          .toLowerCase()
          .includes(query.toLowerCase())
      )
        return false;
      return true;
    });
  }, [query, activeCat]);

  const cats = ["all", ...Object.keys(LICENCE_CATEGORIES)];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Catalogue"
        title="Trouver une licence ou un agrément"
        subtitle="Parcourez les 386 licences référencées, consultez les conditions et lancez votre demande."
        actions={
          <div className="flex items-center bg-white border border-ink-200 rounded-md p-0.5">
            <button
              type="button"
              onClick={() => setView("grid")}
              className={cx(
                "h-8 w-8 rounded flex items-center justify-center",
                view === "grid"
                  ? "bg-ink-900 text-white"
                  : "text-ink-500 hover:text-ink-900",
              )}
            >
              <Icons.LayoutGrid size={14} />
            </button>
            <button
              type="button"
              onClick={() => setView("list")}
              className={cx(
                "h-8 w-8 rounded flex items-center justify-center",
                view === "list"
                  ? "bg-ink-900 text-white"
                  : "text-ink-500 hover:text-ink-900",
              )}
            >
              <Icons.LayoutList size={14} />
            </button>
          </div>
        }
      />

      <Card className="p-5">
        <div className="grid lg:grid-cols-4 gap-3">
          <div className="lg:col-span-2 relative">
            <Icons.Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400"
            />
            <Input
              placeholder="Rechercher par nom, code, ministère…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <select className="h-10 px-3 bg-white border border-ink-200 rounded-md text-sm text-ink-900">
            <option>Tous les secteurs</option>
            {SECTORS.map((s) => (
              <option key={s.id}>{s.label}</option>
            ))}
          </select>
          <select className="h-10 px-3 bg-white border border-ink-200 rounded-md text-sm text-ink-900">
            <option>Toutes administrations</option>
            <option>Ministère de la Santé</option>
            <option>Ministère du Commerce</option>
            <option>Ministère des Transports</option>
          </select>
        </div>

        <div className="mt-4 flex items-center gap-2 flex-wrap">
          {cats.map((c) => {
            const isAll = c === "all";
            const active = activeCat === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setActiveCat(c)}
                className={cx(
                  "h-8 px-3.5 rounded-full text-xs font-semibold transition-colors",
                  active
                    ? "bg-brand-600 text-white"
                    : "bg-white border border-ink-200 text-ink-700 hover:border-brand-300",
                )}
              >
                {isAll ? "Toutes" : `Cat. ${c}`}
              </button>
            );
          })}
        </div>
      </Card>

      <div className="text-xs text-ink-500">
        <span className="font-semibold text-ink-700">{filtered.length}</span>{" "}
        licences correspondent à votre recherche
      </div>

      {view === "grid" ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((l) => (
            <Link
              key={l.id}
              href={`/licence/${l.id}`}
              className="bg-white rounded-2xl border border-ink-200 p-5 hover:border-brand-300 hover:shadow-card transition-all group block"
            >
              <div className="flex items-start justify-between mb-3">
                <CategoryPill cat={l.category} />
                <span className="font-mono text-[10px] text-ink-500">
                  {l.code}
                </span>
              </div>
              <h3 className="font-bold text-ink-900 leading-tight">
                {l.libelle}
              </h3>
              <p className="mt-1.5 text-xs text-ink-500 truncate">
                {l.ministere}
              </p>
              <div className="mt-4 pt-4 border-t border-ink-100 grid grid-cols-3 gap-2 text-[11px]">
                <Tag label="Délai" value={`${l.delai}j`} />
                <Tag
                  label="Frais"
                  value={`${l.fees.toLocaleString("fr-FR")}`}
                />
                <Tag
                  label="Validité"
                  value={`${Math.round(l.validite / 365)} an${l.validite > 365 ? "s" : ""}`}
                />
              </div>
              <div className="mt-3 text-xs text-brand-700 font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                Voir la fiche <Icons.ArrowRight size={12} />
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <Card className="overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-ink-50/50 text-[11px] uppercase tracking-wider text-ink-500 font-medium">
              <tr>
                <th className="px-6 py-3 text-left">Code</th>
                <th className="px-4 py-3 text-left">Licence</th>
                <th className="px-4 py-3 text-left">Cat.</th>
                <th className="px-4 py-3 text-left">Ministère</th>
                <th className="px-4 py-3 text-right">Délai</th>
                <th className="px-4 py-3 text-right">Frais (XOF)</th>
                <th className="px-4 py-3 text-right" />
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {filtered.map((l) => (
                <tr key={l.id} className="hover:bg-brand-50/30">
                  <td className="px-6 py-3.5 font-mono text-xs font-semibold text-ink-800">
                    {l.code}
                  </td>
                  <td className="px-4 py-3.5">
                    <Link
                      href={`/licence/${l.id}`}
                      className="font-medium text-ink-800 hover:text-brand-700"
                    >
                      {l.libelle}
                    </Link>
                  </td>
                  <td className="px-4 py-3.5">
                    <CategoryPill cat={l.category} />
                  </td>
                  <td className="px-4 py-3.5 text-ink-700 text-xs">
                    {l.ministere}
                  </td>
                  <td className="px-4 py-3.5 text-right tabular-nums">
                    {l.delai}j
                  </td>
                  <td className="px-4 py-3.5 text-right tabular-nums">
                    {l.fees.toLocaleString("fr-FR")}
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <Link
                      href={`/licence/${l.id}`}
                      className="text-brand-700 text-xs font-semibold inline-flex items-center gap-1 hover:gap-2 transition-all"
                    >
                      Voir <Icons.ArrowRight size={11} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}

function Tag({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-ink-500 uppercase tracking-wider font-semibold">
        {label}
      </div>
      <div className="text-ink-900 font-bold tabular-nums">{value}</div>
    </div>
  );
}
