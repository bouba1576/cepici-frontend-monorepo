"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Card,
  PageHeader,
  Button,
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

export default function ReferentielPage() {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<string>("all");

  const filtered = LICENCE_CATALOG.filter((l) => {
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

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Configuration"
        title="Référentiel des licences"
        subtitle="Gérez les 386 licences référencées sur la plateforme — code, ministère, frais, validité, délai, workflow associé."
        actions={
          <>
            <Button variant="secondary" icon={Icons.Download}>
              Exporter CSV
            </Button>
            <Link href="/admin/referentiel/new">
              <Button icon={Icons.Plus}>Nouvelle licence</Button>
            </Link>
          </>
        }
      />

      <div className="grid grid-cols-4 gap-4">
        {Object.entries(LICENCE_CATEGORIES)
          .slice(0, 4)
          .map(([key, c]) => (
            <Card key={key} className="p-5">
              <div className="flex items-center justify-between">
                <div className="text-xs text-ink-500 font-medium">
                  {c.label.split("—")[0]}
                </div>
                <CategoryPill cat={key} />
              </div>
              <div className="mt-3 text-3xl font-bold text-ink-900 tabular-nums">
                {LICENCE_CATALOG.filter((l) => l.category === key).length * 32}
              </div>
              <div className="text-[11px] text-ink-500 mt-1">
                licences référencées
              </div>
            </Card>
          ))}
      </div>

      <Card className="p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[260px]">
            <Icons.Search
              size={14}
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
            <option>Tous secteurs</option>
            {SECTORS.map((s) => (
              <option key={s.id}>{s.label}</option>
            ))}
          </select>
          <div className="flex items-center gap-1">
            {["all", ...Object.keys(LICENCE_CATEGORIES)].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setActiveCat(c)}
                className={cx(
                  "h-8 px-3 rounded-md text-xs font-semibold transition-colors",
                  activeCat === c
                    ? "bg-ink-900 text-white"
                    : "bg-white border border-ink-200 text-ink-700 hover:border-ink-300",
                )}
              >
                {c === "all" ? "Toutes" : c}
              </button>
            ))}
          </div>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-ink-50/50 text-[11px] uppercase tracking-wider text-ink-500 font-medium">
            <tr>
              <th className="px-4 py-3 text-left">Code</th>
              <th className="px-4 py-3 text-left">Libellé</th>
              <th className="px-4 py-3 text-left">Cat.</th>
              <th className="px-4 py-3 text-left">Ministère</th>
              <th className="px-4 py-3 text-right">Frais</th>
              <th className="px-4 py-3 text-right">Délai</th>
              <th className="px-4 py-3 text-right">Validité</th>
              <th className="px-4 py-3 text-right" />
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {filtered.map((l) => (
              <tr key={l.id} className="hover:bg-brand-50/30">
                <td className="px-4 py-3.5 font-mono text-xs font-semibold text-ink-800">
                  <Link
                    href={`/admin/referentiel/${l.id}`}
                    className="hover:text-brand-700"
                  >
                    {l.code}
                  </Link>
                </td>
                <td className="px-4 py-3.5">
                  <Link
                    href={`/admin/referentiel/${l.id}`}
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
                <td className="px-4 py-3.5 text-right tabular-nums text-ink-800 font-medium">
                  {l.fees.toLocaleString("fr-FR")} XOF
                </td>
                <td className="px-4 py-3.5 text-right tabular-nums">
                  {l.delai}j
                </td>
                <td className="px-4 py-3.5 text-right tabular-nums">
                  {Math.round(l.validite / 365)} an{l.validite > 365 ? "s" : ""}
                </td>
                <td className="px-4 py-3.5 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      href={`/admin/referentiel/${l.id}`}
                      className="h-7 w-7 rounded-md hover:bg-ink-100 text-ink-500 flex items-center justify-center"
                      title="Éditer la licence"
                    >
                      <Icons.Edit size={13} />
                    </Link>
                    <Link
                      href="/admin/workflow"
                      className="h-7 w-7 rounded-md hover:bg-ink-100 text-ink-500 flex items-center justify-center"
                      title="Workflow associé"
                    >
                      <Icons.Workflow size={13} />
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
