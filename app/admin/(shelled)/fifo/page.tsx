"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  PageHeader,
  Button,
  CategoryPill,
  RiskBadge,
  Input,
} from "@/components/ui";
import { Icons } from "@/components/icons";
import { cx } from "@/lib/cx";
import { FIFO_QUEUE } from "@/lib/mock-data";

export default function FifoPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "priority" | "risque">("all");

  const filtered = FIFO_QUEUE.filter((d) => {
    if (filter === "priority" && !d.priority) return false;
    if (filter === "risque" && !d.risque) return false;
    if (
      query &&
      !`${d.numero} ${d.licence} ${d.entreprise}`
        .toLowerCase()
        .includes(query.toLowerCase())
    )
      return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Ma file d'instruction"
        title="File FIFO — Direction Pharmacie et Médicament"
        subtitle="Les dossiers vous sont assignés automatiquement par ordre d'ancienneté. Cliquez pour instruire."
        actions={
          <>
            <Button variant="secondary" icon={Icons.Download}>
              Exporter
            </Button>
            <Button icon={Icons.RefreshCw}>Rafraîchir</Button>
          </>
        }
      />

      <div className="grid grid-cols-4 gap-4">
        <KpiCard
          icon={Icons.Inbox}
          label="Total dans la file"
          value="47"
          tone="brand"
        />
        <KpiCard
          icon={Icons.Flame}
          label="Urgents (>5j)"
          value="8"
          tone="rose"
        />
        <KpiCard
          icon={Icons.ShieldAlert}
          label="Risqués"
          value="3"
          tone="amber"
        />
        <KpiCard
          icon={Icons.Clock}
          label="Délai moyen"
          value="2,8 j"
          tone="emerald"
        />
      </div>

      <Card className="p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[260px]">
            <Icons.Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400"
            />
            <Input
              placeholder="Rechercher par n° dossier, licence, entreprise…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="flex items-center bg-ink-50 border border-ink-200 rounded-md p-0.5">
            {(["all", "priority", "risque"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={cx(
                  "h-8 px-3 rounded text-xs font-semibold transition-colors",
                  filter === f
                    ? "bg-ink-900 text-white"
                    : "text-ink-600 hover:text-ink-900",
                )}
              >
                {f === "all"
                  ? "Tous"
                  : f === "priority"
                    ? "Priorité"
                    : "Risqués"}
              </button>
            ))}
          </div>
          <Button variant="secondary" icon={Icons.Filter}>
            Filtres avancés
          </Button>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-ink-50/50 text-[11px] uppercase tracking-wider text-ink-500 font-medium">
            <tr>
              <th className="px-4 py-3 text-left w-12">#</th>
              <th className="px-4 py-3 text-left">N° dossier</th>
              <th className="px-4 py-3 text-left">Licence</th>
              <th className="px-4 py-3 text-left">Cat.</th>
              <th className="px-4 py-3 text-left">Entreprise</th>
              <th className="px-4 py-3 text-left">Risque</th>
              <th className="px-4 py-3 text-right">Attente</th>
              <th className="px-4 py-3 text-right" />
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {filtered.map((d, i) => {
              const urgent = parseInt(d.attente) >= 5;
              return (
                <tr
                  key={d.numero}
                  onClick={() =>
                    router.push(`/admin/instruction?dossier=${d.numero}`)
                  }
                  className={cx(
                    "cursor-pointer transition-colors",
                    d.priority
                      ? "bg-rose-50/30 hover:bg-rose-50"
                      : urgent
                        ? "bg-amber-50/30 hover:bg-amber-50"
                        : "hover:bg-brand-50/30",
                  )}
                >
                  <td className="px-4 py-3.5 text-xs font-semibold text-ink-400 tabular-nums">
                    {i + 1}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs font-semibold text-ink-800">
                    {d.numero}
                    {d.priority && (
                      <div className="text-[10px] font-bold uppercase tracking-wider text-rose-700 mt-0.5">
                        ⚠ Déclassé
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="font-medium text-ink-800 max-w-xs truncate">
                      {d.licence}
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <CategoryPill cat={d.cat} />
                  </td>
                  <td className="px-4 py-3.5 text-ink-700">{d.entreprise}</td>
                  <td className="px-4 py-3.5">
                    <RiskBadge level={d.risque} />
                  </td>
                  <td className="px-4 py-3.5 text-right tabular-nums">
                    <span
                      className={cx(
                        "font-semibold",
                        urgent ? "text-rose-700" : "text-ink-700",
                      )}
                    >
                      {d.attente}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <Button
                      size="sm"
                      variant="soft"
                      iconRight={Icons.ArrowRight}
                    >
                      Instruire
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function KpiCard({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: typeof Icons.Inbox;
  label: string;
  value: string;
  tone: "brand" | "rose" | "amber" | "emerald";
}) {
  const toneMap: Record<string, string> = {
    brand: "bg-brand-50 text-brand-700",
    rose: "bg-rose-50 text-rose-700",
    amber: "bg-amber-50 text-amber-700",
    emerald: "bg-emerald-50 text-emerald-700",
  };
  return (
    <Card className="p-5 flex items-center gap-3">
      <div
        className={cx(
          "h-11 w-11 rounded-xl flex items-center justify-center",
          toneMap[tone],
        )}
      >
        <Icon size={20} />
      </div>
      <div>
        <div className="text-xs text-ink-500 font-medium">{label}</div>
        <div className="text-2xl font-bold text-ink-900 tabular-nums leading-tight">
          {value}
        </div>
      </div>
    </Card>
  );
}
