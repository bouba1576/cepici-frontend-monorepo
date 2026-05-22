"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Card,
  Button,
  CategoryPill,
  Select,
} from "@/components/ui";
import { Icons } from "@/components/icons";
import { cx } from "@/lib/cx";
import { LICENCE_CATALOG, SECTORS } from "@/lib/mock-data";
import { VitrinePreFooterCta } from "@/components/marketing/vitrine-chrome";

export default function CataloguePublicPage() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<string>("all");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filtered = LICENCE_CATALOG.filter((l) => {
    if (cat !== "all" && !l.category.startsWith(cat)) return false;
    if (
      query &&
      !l.libelle.toLowerCase().includes(query.toLowerCase()) &&
      !l.ministere.toLowerCase().includes(query.toLowerCase())
    )
      return false;
    return true;
  });

  return (
    <>
      {/* Hero with search */}
      <section className="bg-gradient-to-br from-ink-900 via-brand-900 to-ink-900 text-white py-14 relative overflow-hidden">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="flex items-end justify-between flex-wrap gap-6">
            <div>
              <div className="text-xs uppercase tracking-widest text-lime-300 font-bold mb-3">
                Catalogue complet
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
                386 licences référencées
                <br />
                <span className="text-lime-400">par 22 ministères.</span>
              </h1>
            </div>
            <div className="text-xs text-ink-300 max-w-md">
              <p>
                Chaque licence est documentée avec ses conditions, pièces
                justificatives, délais, frais et texte légal de référence.
              </p>
            </div>
          </div>

          {/* Big search */}
          <div className="mt-8 bg-white rounded-2xl p-3 flex items-center gap-2 shadow-pop">
            <div className="flex-1 relative">
              <Icons.Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-400"
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher une licence par nom, secteur ou ministère…"
                className="w-full h-14 pl-12 pr-3 text-base bg-transparent focus:outline-none text-ink-900 placeholder:text-ink-400"
              />
            </div>
            <Select
              value={cat}
              onChange={(e) => setCat(e.target.value)}
              className="h-12 w-44"
            >
              <option value="all">Toutes catégories</option>
              <option value="A">Catégorie A</option>
              <option value="B">Catégorie B</option>
              <option value="C">Catégorie C</option>
              <option value="D">Catégorie D</option>
            </Select>
            <Button size="lg" icon={Icons.Search} className="h-12">
              Rechercher
            </Button>
          </div>

          {/* Popular tags */}
          <div className="mt-4 flex items-center gap-2 flex-wrap">
            <span className="text-[11px] text-ink-300 uppercase tracking-wider">
              Recherches populaires
            </span>
            {[
              "Pharmacie",
              "Restaurant",
              "Transport public",
              "Mines",
              "Cosmétiques",
              "Sécurité privée",
            ].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setQuery(t)}
                className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-white border border-white/20 hover:bg-white/20"
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Filters + Results */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-6">
          <aside className="lg:col-span-3 space-y-4">
            <Card className="p-4">
              <div className="text-[10px] uppercase tracking-widest text-ink-500 font-bold mb-3">
                Secteurs d&apos;activité
              </div>
              <div className="space-y-1">
                {SECTORS.map((s) => (
                  <label
                    key={s.id}
                    className="flex items-center gap-2 py-1 cursor-pointer text-sm hover:text-brand-700"
                  >
                    <input
                      type="checkbox"
                      className="rounded border-ink-300 text-brand-600"
                    />
                    <span className="flex-1 text-ink-700">{s.label}</span>
                    <span className="text-[10px] text-ink-400 tabular-nums">
                      {s.count}
                    </span>
                  </label>
                ))}
              </div>
            </Card>

            <Card className="p-4">
              <div className="text-[10px] uppercase tracking-widest text-ink-500 font-bold mb-3">
                Catégorie réglementaire
              </div>
              <div className="space-y-2">
                {[
                  { c: "A", label: "Standard" },
                  { c: "B", label: "+ Commission" },
                  { c: "C", label: "+ Inspection" },
                  { c: "D", label: "+ Inspection + Commission" },
                ].map((cItem) => (
                  <label
                    key={cItem.c}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      className="rounded border-ink-300 text-brand-600"
                    />
                    <CategoryPill cat={cItem.c} size="xs" />
                    <span className="text-sm text-ink-700">{cItem.label}</span>
                  </label>
                ))}
              </div>
            </Card>

            <Card className="p-4">
              <div className="text-[10px] uppercase tracking-widest text-ink-500 font-bold mb-3">
                Délai indicatif
              </div>
              <div className="space-y-1.5 text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" /> Moins de 7 jours
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" /> 7 — 30 jours
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" /> 30 — 60 jours
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" /> Plus de 60 jours
                </label>
              </div>
            </Card>

            <button
              type="button"
              className="w-full text-xs text-brand-700 font-medium px-3 py-2 rounded-md hover:bg-brand-50 transition-colors"
            >
              Réinitialiser les filtres
            </button>
          </aside>

          {/* Results */}
          <div className="lg:col-span-9">
            <div className="flex items-center justify-between mb-5">
              <div className="text-sm text-ink-600">
                <span className="font-semibold text-ink-900 tabular-nums">
                  {filtered.length}
                </span>{" "}
                licence{filtered.length > 1 ? "s" : ""} trouvée
                {filtered.length > 1 ? "s" : ""}
              </div>
              <div className="flex items-center gap-3">
                <Select className="h-9">
                  <option>Plus pertinent</option>
                  <option>Délai croissant</option>
                  <option>Frais croissants</option>
                  <option>Plus récent</option>
                </Select>
                <div className="flex items-center bg-ink-100 rounded-md p-0.5">
                  <button
                    type="button"
                    onClick={() => setView("grid")}
                    className={cx(
                      "h-8 w-8 rounded flex items-center justify-center",
                      view === "grid" ? "bg-white shadow-sm" : "",
                    )}
                  >
                    <Icons.LayoutGrid size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setView("list")}
                    className={cx(
                      "h-8 w-8 rounded flex items-center justify-center",
                      view === "list" ? "bg-white shadow-sm" : "",
                    )}
                  >
                    <Icons.LayoutList size={14} />
                  </button>
                </div>
              </div>
            </div>

            {view === "grid" ? (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filtered.map((l) => (
                  <PublicLicenceCard key={l.id} licence={l} />
                ))}
              </div>
            ) : (
              <Card className="overflow-hidden">
                {filtered.map((l, i) => (
                  <Link
                    key={l.id}
                    href={`/login?next=/licence/${l.id}`}
                    className={cx(
                      "w-full flex items-center gap-4 px-5 py-4 hover:bg-brand-50/30 text-left transition-colors",
                      i > 0 && "border-t border-ink-100",
                    )}
                  >
                    <div className="h-10 w-10 rounded-md bg-brand-50 text-brand-700 flex items-center justify-center flex-shrink-0">
                      <Icons.FileText size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] text-ink-500">
                          {l.code}
                        </span>
                        <CategoryPill cat={l.category} size="xs" />
                      </div>
                      <div className="font-medium text-ink-900 mt-0.5 truncate">
                        {l.libelle}
                      </div>
                      <div className="text-[12px] text-ink-500 truncate">
                        {l.ministere}
                      </div>
                    </div>
                    <div className="hidden md:flex items-center gap-6 text-xs">
                      <div>
                        <div className="text-ink-400 text-[10px] uppercase">
                          Délai
                        </div>
                        <div className="font-medium tabular-nums">
                          {l.delai}j
                        </div>
                      </div>
                      <div>
                        <div className="text-ink-400 text-[10px] uppercase">
                          Frais
                        </div>
                        <div className="font-medium tabular-nums">
                          {(l.fees / 1000).toFixed(0)}k
                        </div>
                      </div>
                    </div>
                    <Icons.ChevronRight size={16} className="text-ink-300" />
                  </Link>
                ))}
              </Card>
            )}
          </div>
        </div>
      </section>

      <VitrinePreFooterCta />
    </>
  );
}

function PublicLicenceCard({
  licence,
}: {
  licence: (typeof LICENCE_CATALOG)[number];
}) {
  return (
    <Link
      href={`/login?next=/licence/${licence.id}`}
      className="text-left bg-white rounded-xl border border-ink-200 p-5 hover:border-brand-300 hover:shadow-card transition-all group flex flex-col"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="h-11 w-11 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center group-hover:bg-brand-600 group-hover:text-white transition-colors">
          <Icons.FileText size={20} />
        </div>
        <CategoryPill cat={licence.category} />
      </div>
      <div className="font-mono text-[10px] text-ink-500 tracking-wider">
        {licence.code}
      </div>
      <h3 className="font-semibold text-ink-900 mt-0.5 leading-snug">
        {licence.libelle}
      </h3>
      <p className="mt-1 text-xs text-ink-500 line-clamp-1">{licence.ministere}</p>
      <div className="pt-4 grid grid-cols-3 gap-2 border-t border-ink-100 mt-4">
        <div>
          <div className="text-[10px] text-ink-400 uppercase tracking-wider">
            Délai
          </div>
          <div className="text-sm font-semibold text-ink-800 tabular-nums">
            {licence.delai} j
          </div>
        </div>
        <div>
          <div className="text-[10px] text-ink-400 uppercase tracking-wider">
            Validité
          </div>
          <div className="text-sm font-semibold text-ink-800 tabular-nums">
            {Math.round(licence.validite / 365)} an
            {licence.validite > 365 ? "s" : ""}
          </div>
        </div>
        <div>
          <div className="text-[10px] text-ink-400 uppercase tracking-wider">
            Frais
          </div>
          <div className="text-sm font-semibold text-ink-800 tabular-nums">
            {(licence.fees / 1000).toFixed(0)}k
          </div>
        </div>
      </div>
    </Link>
  );
}
