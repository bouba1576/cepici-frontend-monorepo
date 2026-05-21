"use client";

import { useRouter } from "next/navigation";
import { Card, Button, PageHeader, StatCard } from "@/components/ui";
import { Icons } from "@/components/icons";
import { cx } from "@/lib/cx";

export default function MinistryDashboard() {
  const router = useRouter();

  return (
    <div>
      <PageHeader
        eyebrow="Ministère de la Santé · DPM"
        title="Activité du service"
        subtitle="Vue d'ensemble — dossiers, inspections, commissions"
      />

      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Dossiers en cours"
          value="184"
          delta="+8"
          trend="up"
          sub="cette semaine"
          icon={Icons.FileText}
        />
        <StatCard
          label="Inspections planifiées"
          value="14"
          delta="3 urgentes"
          trend="alert"
          sub="d'ici 7 jours"
          icon={Icons.Microscope}
        />
        <StatCard
          label="Prochaine commission"
          value="J−3"
          sub="14 mai · 7 dossiers"
          icon={Icons.Users}
        />
        <StatCard
          label="Délai moyen du service"
          value="32 j"
          delta="−4j"
          trend="up"
          sub="vs trimestre précédent"
          icon={Icons.Clock}
        />
      </div>

      <div className="grid grid-cols-12 gap-5">
        <Card className="col-span-7 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-ink-900">Agenda de la semaine</h3>
              <p className="text-xs text-ink-500 mt-0.5">
                Inspections et commissions à venir
              </p>
            </div>
            <Button size="sm" variant="ghost" icon={Icons.Calendar}>
              Voir le calendrier
            </Button>
          </div>

          <div className="space-y-2.5">
            {[
              { date: "Lun. 12", time: "09h00", type: "Inspection", title: "Pharmacie Officine La Grâce — Yopougon", color: "cyan", dossier: "2026-D-00041" },
              { date: "Mar. 13", time: "14h00", type: "Inspection", title: "Vétérinaire Dr. Koné — Marcory", color: "cyan", dossier: "2026-C-00099" },
              { date: "Mer. 14", time: "09h00", type: "Commission", title: "Délibération sur 7 dossiers pharmacies", color: "teal", dossier: "Multi" },
              { date: "Mer. 14", time: "15h00", type: "Inspection", title: "Cosmétiques Beauté Afrique — Treichville", color: "cyan", dossier: "2026-C-00211" },
              { date: "Ven. 16", time: "10h30", type: "Commission", title: "Délibération inspection — cat. D", color: "teal", dossier: "Multi" },
            ].map((e, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-3 rounded-lg hover:bg-ink-50/60 border border-ink-100"
              >
                <div className="text-center w-14 flex-shrink-0">
                  <div className="text-[10px] uppercase tracking-wider text-ink-500 font-semibold">
                    {e.date.split(" ")[0]}
                  </div>
                  <div className="text-xl font-semibold text-ink-900 tabular-nums leading-none">
                    {e.date.split(" ")[1]}
                  </div>
                  <div className="text-[10px] text-ink-500 mt-0.5 tabular-nums">
                    {e.time}
                  </div>
                </div>
                <div
                  className={cx(
                    "h-10 w-1 rounded",
                    e.color === "cyan" ? "bg-cyan-500" : "bg-teal-500",
                  )}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={cx(
                        "text-[10px] font-bold uppercase tracking-wider rounded px-1.5 py-0.5",
                        e.color === "cyan"
                          ? "bg-cyan-100 text-cyan-700"
                          : "bg-teal-100 text-teal-700",
                      )}
                    >
                      {e.type}
                    </span>
                    <span className="font-mono text-[11px] text-ink-500">
                      {e.dossier}
                    </span>
                  </div>
                  <div className="text-sm text-ink-800 mt-0.5 truncate">
                    {e.title}
                  </div>
                </div>
                <Icons.ChevronRight size={16} className="text-ink-300" />
              </div>
            ))}
          </div>
        </Card>

        <div className="col-span-5 space-y-4">
          <Card className="p-5 bg-gradient-to-br from-cyan-50 to-teal-50 border-cyan-200">
            <div className="flex items-center gap-2 text-cyan-700 mb-2">
              <Icons.Microscope size={14} />
              <div className="text-xs font-semibold uppercase tracking-wider">
                Action requise
              </div>
            </div>
            <h4 className="font-semibold text-ink-900">
              3 rapports d&apos;inspection à finaliser
            </h4>
            <p className="text-sm text-ink-600 mt-1">
              Vous avez visité ces sites mais n&apos;avez pas encore soumis le
              rapport.
            </p>
            <div className="mt-3 space-y-1.5">
              {[
                "Pharmacie La Riviera — 22 avr.",
                "Clinique vét. Bonaventure — 18 avr.",
                "Importateur cosmétiques — 15 avr.",
              ].map((s, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 text-sm text-ink-700"
                >
                  <Icons.AlertTriangle
                    size={12}
                    className="text-amber-600 flex-shrink-0"
                  />{" "}
                  {s}
                </div>
              ))}
            </div>
            <Button
              size="sm"
              className="mt-4"
              onClick={() => router.push("/ministry/inspection")}
              iconRight={Icons.ArrowRight}
            >
              Reprendre les rapports
            </Button>
          </Card>

          <Card className="p-5">
            <div className="text-[11px] uppercase tracking-widest text-ink-500 font-semibold mb-2">
              Charge de travail
            </div>
            <div className="space-y-2.5 mt-3">
              <Workload label="Inspections terrain" v={14} max={20} color="cyan" />
              <Workload label="Rapports en cours" v={3} max={5} color="amber" />
              <Workload label="Sessions commission" v={2} max={4} color="teal" />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Workload({
  label,
  v,
  max,
  color,
}: {
  label: string;
  v: number;
  max: number;
  color: "cyan" | "amber" | "teal";
}) {
  const pct = (v / max) * 100;
  const colors: Record<string, string> = {
    cyan: "bg-cyan-500",
    amber: "bg-amber-500",
    teal: "bg-teal-500",
  };
  return (
    <div>
      <div className="flex justify-between text-xs">
        <span className="text-ink-700">{label}</span>
        <span className="tabular-nums font-medium text-ink-900">
          {v} / {max}
        </span>
      </div>
      <div className="mt-1 h-1.5 rounded-full bg-ink-100 overflow-hidden">
        <div
          className={cx("h-full rounded-full", colors[color])}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
