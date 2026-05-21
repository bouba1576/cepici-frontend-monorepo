"use client";

import { useRouter } from "next/navigation";
import { Card, Button, StatusBadge, CategoryPill, Tabs, type Tab } from "@/components/ui";
import { Icons } from "@/components/icons";
import type { Dossier } from "@/lib/mock-data";

export function DossiersList({
  filtered,
  filter,
  setFilter,
  fullPage = false,
}: {
  filtered: Dossier[];
  filter?: string;
  setFilter?: (f: string) => void;
  fullPage?: boolean;
}) {
  const router = useRouter();
  const tabs: Tab[] = [
    { id: "all", label: "Tous", count: 5 },
    { id: "active", label: "En cours", count: 3 },
    { id: "drafts", label: "Brouillons", count: 1 },
    { id: "done", label: "Délivrés", count: 1 },
  ];

  return (
    <Card className="overflow-hidden">
      <div className="px-6 py-4 border-b border-ink-100 flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-ink-900">
            {fullPage ? "Mes dossiers" : "Dossiers récents"}
          </h2>
          <p className="text-xs text-ink-500 mt-0.5">
            {filtered.length} dossiers — triés par date de soumission
          </p>
        </div>
        {!fullPage && (
          <Button
            size="sm"
            variant="ghost"
            iconRight={Icons.ArrowRight}
            onClick={() => router.push("/my-dossiers")}
          >
            Voir tout
          </Button>
        )}
      </div>
      {fullPage && filter && setFilter && (
        <Tabs tabs={tabs} current={filter} onChange={setFilter} />
      )}
      <table className="w-full text-sm">
        <thead className="bg-ink-50/50 text-[11px] uppercase tracking-wider text-ink-500 font-medium">
          <tr>
            <th className="px-6 py-3 text-left">Dossier</th>
            <th className="px-4 py-3 text-left">Licence</th>
            <th className="px-4 py-3 text-left">Cat.</th>
            <th className="px-4 py-3 text-left">Type</th>
            <th className="px-4 py-3 text-left">Statut</th>
            <th className="px-4 py-3 text-left">Soumis</th>
            <th className="px-4 py-3 text-right" />
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-100">
          {filtered.map((d) => (
            <tr
              key={d.id}
              className="hover:bg-brand-50/30 cursor-pointer transition-colors"
              onClick={() => router.push(`/tracking/${d.id}`)}
            >
              <td className="px-6 py-3.5 font-mono text-xs font-semibold text-ink-800 tabular-nums">
                {d.numero || "—"}
              </td>
              <td className="px-4 py-3.5">
                <div className="font-medium text-ink-800 max-w-xs truncate">
                  {d.licence}
                </div>
                <div className="text-[11px] text-ink-500 truncate max-w-xs">
                  {d.ministere}
                </div>
              </td>
              <td className="px-4 py-3.5">
                <CategoryPill cat={d.category} />
              </td>
              <td className="px-4 py-3.5 text-ink-700">{d.type}</td>
              <td className="px-4 py-3.5">
                <StatusBadge status={d.status} />
              </td>
              <td className="px-4 py-3.5 text-ink-600 tabular-nums">
                {d.soumis || "—"}
              </td>
              <td className="px-4 py-3.5 text-right">
                <Icons.ChevronRight
                  size={16}
                  className="text-ink-400 inline"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
