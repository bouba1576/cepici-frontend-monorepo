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
import { Icons, type IconComponent } from "@/components/icons";
import { cx } from "@/lib/cx";

// File FIFO ministère — différente d'admin car scope = "à traiter par mon service"
const MINISTRY_FIFO = [
  {
    numero: "2026-D-00128",
    licence: "Licence pharmacie",
    cat: "D-Sys" as const,
    entreprise: "AGROVALOR SARL",
    type: "Inspection à programmer",
    soumis: "Il y a 2j",
    attente: "2j 4h",
    risque: null as string | null,
    priority: false,
  },
  {
    numero: "2026-D-00041",
    licence: "Licence pharmacie",
    cat: "D-Sys" as const,
    entreprise: "OFFICINE LA GRÂCE",
    type: "Inspection à programmer",
    soumis: "Il y a 3j",
    attente: "3j 1h",
    risque: null,
    priority: true,
  },
  {
    numero: "2026-C-00211",
    licence: "Agrément importateur cosmétiques",
    cat: "C-Risk" as const,
    entreprise: "BEAUTÉ AFRIQUE",
    type: "Rapport à finaliser",
    soumis: "Il y a 4j",
    attente: "4j 6h",
    risque: "Modéré",
    priority: false,
  },
  {
    numero: "2026-D-00204",
    licence: "Licence pharmacie",
    cat: "D-Sys" as const,
    entreprise: "PHARMA SANTÉ",
    type: "Commission à préparer",
    soumis: "Il y a 5j",
    attente: "5j",
    risque: null,
    priority: false,
  },
  {
    numero: "2026-C-00099",
    licence: "Licence clinique vétérinaire",
    cat: "C-Risk" as const,
    entreprise: "DR. KONÉ VÉTÉRINAIRE",
    type: "Inspection à programmer",
    soumis: "Il y a 6j",
    attente: "6j 2h",
    risque: "Faible",
    priority: false,
  },
  {
    numero: "2026-D-00231",
    licence: "Licence pharmacie",
    cat: "D-Sys" as const,
    entreprise: "LE BIEN-ÊTRE",
    type: "Inspection à programmer",
    soumis: "Il y a 7j",
    attente: "7j 1h",
    risque: null,
    priority: false,
  },
];

export default function MinistryFifoPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "inspection" | "rapport" | "commission">(
    "all",
  );

  const filtered = MINISTRY_FIFO.filter((d) => {
    if (filter === "inspection" && !d.type.includes("Inspection")) return false;
    if (filter === "rapport" && !d.type.includes("Rapport")) return false;
    if (filter === "commission" && !d.type.includes("Commission")) return false;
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
        eyebrow="Mes dossiers"
        title="Dossiers à traiter — DPM"
        subtitle="Les dossiers assignés à votre service par le CEPICI, classés par ancienneté."
        actions={
          <>
            <Button variant="secondary" icon={Icons.Download}>
              Exporter
            </Button>
            <Button
              icon={Icons.RefreshCw}
              className="bg-[#0d4a4a] hover:bg-[#0a3838]"
            >
              Rafraîchir
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-4 gap-4">
        <KpiCard
          icon={Icons.Inbox}
          label="Total à traiter"
          value="12"
          tone="teal"
        />
        <KpiCard
          icon={Icons.Microscope}
          label="Inspections à programmer"
          value="5"
          tone="cyan"
        />
        <KpiCard
          icon={Icons.FileText}
          label="Rapports à finaliser"
          value="3"
          tone="amber"
        />
        <KpiCard
          icon={Icons.Users}
          label="Préparations commission"
          value="4"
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
            {(["all", "inspection", "rapport", "commission"] as const).map(
              (f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={cx(
                    "h-8 px-3 rounded text-xs font-semibold transition-colors",
                    filter === f
                      ? "bg-[#0d4a4a] text-white"
                      : "text-ink-600 hover:text-ink-900",
                  )}
                >
                  {f === "all"
                    ? "Tous"
                    : f === "inspection"
                      ? "Inspections"
                      : f === "rapport"
                        ? "Rapports"
                        : "Commissions"}
                </button>
              ),
            )}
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
              <th className="px-4 py-3 text-left">Type d&apos;action</th>
              <th className="px-4 py-3 text-left">Risque</th>
              <th className="px-4 py-3 text-right">Attente</th>
              <th className="px-4 py-3 text-right" />
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {filtered.map((d, i) => {
              const days = parseInt(d.attente);
              const urgent = days >= 5;
              return (
                <tr
                  key={d.numero}
                  onClick={() => {
                    if (d.type.includes("Inspection"))
                      router.push("/ministry/inspection");
                    else if (d.type.includes("Commission"))
                      router.push("/ministry/commission");
                  }}
                  className={cx(
                    "cursor-pointer transition-colors",
                    d.priority
                      ? "bg-rose-50/30 hover:bg-rose-50"
                      : urgent
                        ? "bg-amber-50/30 hover:bg-amber-50"
                        : "hover:bg-teal-50/30",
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
                    <span
                      className={cx(
                        "inline-flex items-center rounded-md text-[11px] font-semibold px-2 py-0.5",
                        d.type.includes("Inspection")
                          ? "bg-cyan-50 text-cyan-700"
                          : d.type.includes("Commission")
                            ? "bg-teal-50 text-teal-700"
                            : "bg-amber-50 text-amber-700",
                      )}
                    >
                      {d.type}
                    </span>
                  </td>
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
                      Traiter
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
  icon: IconComponent;
  label: string;
  value: string;
  tone: "teal" | "cyan" | "amber" | "emerald";
}) {
  const toneMap: Record<string, string> = {
    teal: "bg-teal-50 text-teal-700",
    cyan: "bg-cyan-50 text-cyan-700",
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
