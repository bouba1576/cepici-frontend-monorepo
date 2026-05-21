"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  Button,
  CategoryPill,
  RiskBadge,
  PageHeader,
  StatCard,
} from "@/components/ui";
import { Icons, type IconComponent } from "@/components/icons";
import { cx } from "@/lib/cx";
import { FIFO_QUEUE, MINISTRIES_LOAD, VOLUME_BY_CAT } from "@/lib/mock-data";

export default function AdminDashboard() {
  const router = useRouter();
  const [period, setPeriod] = useState("30j");

  return (
    <div>
      <PageHeader
        eyebrow="Pilotage"
        title="Tableau de bord CEPICI"
        subtitle="Vue d'ensemble de l'activité d'instruction sur l'ensemble du périmètre."
        actions={
          <>
            <div className="flex items-center bg-white border border-ink-200 rounded-md p-0.5">
              {["7j", "30j", "90j", "Année"].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPeriod(p)}
                  className={cx(
                    "px-3 h-8 rounded text-xs font-medium",
                    period === p
                      ? "bg-ink-900 text-white"
                      : "text-ink-600 hover:text-ink-900",
                  )}
                >
                  {p}
                </button>
              ))}
            </div>
            <Button variant="secondary" icon={Icons.Download}>
              Exporter
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Dossiers actifs"
          value="1 284"
          delta="+12%"
          trend="up"
          sub="vs mois dernier"
          icon={Icons.FileText}
        />
        <StatCard
          label="Délai moyen Cat. A"
          value="4,2 j"
          delta="−0,8j"
          trend="up"
          sub="objectif < 5 j"
          icon={Icons.Clock}
        />
        <StatCard
          label="Taux d'approbation"
          value="78 %"
          delta="+3 pts"
          trend="up"
          sub="30 derniers jours"
          icon={Icons.CheckCircle}
        />
        <StatCard
          label="Dossiers à instruire"
          value="47"
          delta="8 urgents"
          trend="alert"
          sub="votre file FIFO"
          icon={Icons.AlertTriangle}
        />
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card className="col-span-2 p-6">
          <div className="flex items-center justify-between mb-1">
            <div>
              <h3 className="font-semibold text-ink-900">
                Volume des dossiers par catégorie
              </h3>
              <p className="text-xs text-ink-500 mt-0.5">
                Nouvelles demandes et renouvellements — {period}
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded bg-brand-500" /> Nouvelles
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded bg-brand-200" /> Renouvellements
              </div>
            </div>
          </div>
          <CategoryBarChart />
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold text-ink-900">Répartition par statut</h3>
          <p className="text-xs text-ink-500 mt-0.5">État courant</p>
          <StatusDonut />
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card className="col-span-2 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-ink-900">
                À traiter en priorité
              </h3>
              <p className="text-xs text-ink-500 mt-0.5">
                Tête de la file FIFO — 8 dossiers les plus anciens
              </p>
            </div>
            <Button
              size="sm"
              variant="ghost"
              iconRight={Icons.ArrowRight}
              onClick={() => router.push("/admin/fifo")}
            >
              Voir toute la file
            </Button>
          </div>

          <div className="-mx-2">
            {FIFO_QUEUE.slice(0, 6).map((d, i) => (
              <button
                key={d.numero}
                type="button"
                onClick={() =>
                  router.push(`/admin/instruction?dossier=${d.numero}`)
                }
                className="w-full flex items-center gap-4 px-3 py-3 hover:bg-brand-50/40 rounded-lg text-left"
              >
                <div className="text-xs font-semibold text-ink-400 tabular-nums w-6">
                  #{i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-ink-800">
                      {d.numero}
                    </span>
                    <CategoryPill cat={d.cat} size="xs" />
                    {d.risque && <RiskBadge level={d.risque} />}
                    {d.priority && (
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-rose-100 text-rose-700 px-1.5 py-0.5 rounded">
                        Déclassé
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-ink-800 mt-0.5 truncate">
                    {d.licence}{" "}
                    <span className="text-ink-500">· {d.entreprise}</span>
                  </div>
                </div>
                <div className="text-xs text-ink-500 tabular-nums whitespace-nowrap">
                  {d.attente}
                </div>
                <Icons.ChevronRight size={16} className="text-ink-300" />
              </button>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold text-ink-900">
            Charge par administration
          </h3>
          <p className="text-xs text-ink-500 mt-0.5">
            Dossiers en cours · délai moyen · satisfaction
          </p>
          <div className="mt-4 space-y-3">
            {MINISTRIES_LOAD.map((m) => (
              <div key={m.name}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-ink-800 text-[13px] truncate flex-1 pr-2">
                    {m.name}
                  </span>
                  <span className="tabular-nums font-semibold text-ink-900">
                    {m.inflight}
                  </span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-ink-100 overflow-hidden">
                  <div
                    className={cx(
                      "h-full rounded-full",
                      m.satisfied >= 85
                        ? "bg-emerald-500"
                        : m.satisfied >= 75
                          ? "bg-amber-500"
                          : "bg-rose-500",
                    )}
                    style={{ width: `${m.satisfied}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] text-ink-500 mt-0.5">
                  <span>Délai {m.delai}</span>
                  <span className="tabular-nums">
                    {m.satisfied}% conformes
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-4 gap-4 mt-6">
        <MiniStat
          icon={Icons.RefreshCw}
          label="Renouvellements à venir"
          value="184"
          sub="dans les 90 jours"
          tone="amber"
        />
        <MiniStat
          icon={Icons.AlertTriangle}
          label="Réclamations ouvertes"
          value="12"
          sub="2 majeures"
          tone="rose"
        />
        <MiniStat
          icon={Icons.Microscope}
          label="Inspections planifiées"
          value="34"
          sub="cette semaine"
          tone="cyan"
        />
        <MiniStat
          icon={Icons.Users}
          label="Sessions de commission"
          value="6"
          sub="ce mois"
          tone="indigo"
        />
      </div>
    </div>
  );
}

function CategoryBarChart() {
  const data = VOLUME_BY_CAT;
  const max = Math.max(...data.map((d) => d.total));
  return (
    <div className="mt-6 flex items-end justify-between gap-4 h-56 pl-8 pr-2">
      {data.map((d) => {
        const newPct = (d.new / max) * 100;
        const renewPct = (d.renew / max) * 100;
        return (
          <div
            key={d.cat}
            className="flex-1 flex flex-col items-center gap-2 h-full"
          >
            <div
              className="flex-1 flex items-end gap-1 w-full justify-center"
              style={{ height: "180px" }}
            >
              <div className="flex-1 max-w-[28px] flex flex-col-reverse">
                <div
                  className="bg-brand-500 rounded-t"
                  style={{ height: `${newPct}%` }}
                />
              </div>
              <div className="flex-1 max-w-[28px] flex flex-col-reverse">
                <div
                  className="bg-brand-200 rounded-t"
                  style={{ height: `${renewPct}%` }}
                />
              </div>
            </div>
            <div className="text-xs font-semibold text-ink-700 mt-1">{d.cat}</div>
            <div className="text-[11px] text-ink-500 tabular-nums">{d.total}</div>
          </div>
        );
      })}
    </div>
  );
}

function StatusDonut() {
  const segments = [
    { label: "À instruire", value: 286, color: "#f59e0b" },
    { label: "En instruction", value: 412, color: "#6366f1" },
    { label: "En commission", value: 124, color: "#0d9488" },
    { label: "En inspection", value: 89, color: "#06b6d4" },
    { label: "À signer", value: 67, color: "#a855f7" },
    { label: "Délivrés", value: 306, color: "#10b981" },
  ];
  const total = segments.reduce((s, x) => s + x.value, 0);

  let cursor = 0;
  const stops = segments
    .map((s) => {
      const start = (cursor / total) * 360;
      cursor += s.value;
      const end = (cursor / total) * 360;
      return `${s.color} ${start}deg ${end}deg`;
    })
    .join(", ");

  return (
    <div className="mt-4 flex flex-col items-center">
      <div className="relative h-44 w-44">
        <div
          className="absolute inset-0 rounded-full"
          style={{ background: `conic-gradient(${stops})` }}
        />
        <div className="absolute inset-5 rounded-full bg-white flex items-center justify-center flex-col">
          <div className="text-3xl font-semibold text-ink-900 tabular-nums leading-none">
            {total.toLocaleString("fr-FR")}
          </div>
          <div className="text-[10px] uppercase tracking-widest text-ink-500 mt-1">
            Dossiers actifs
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-1 text-xs w-full">
        {segments.map((s) => (
          <div
            key={s.label}
            className="flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <span
                className="h-2.5 w-2.5 rounded-full flex-shrink-0"
                style={{ background: s.color }}
              />
              <span className="text-ink-600 truncate">{s.label}</span>
            </div>
            <span className="font-semibold text-ink-900 tabular-nums">
              {s.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MiniStat({
  icon: Icon,
  label,
  value,
  sub,
  tone,
}: {
  icon: IconComponent;
  label: string;
  value: string;
  sub: string;
  tone: "amber" | "rose" | "cyan" | "indigo";
}) {
  const toneMap: Record<string, string> = {
    amber: "bg-amber-50 text-amber-700",
    rose: "bg-rose-50 text-rose-700",
    cyan: "bg-cyan-50 text-cyan-700",
    indigo: "bg-indigo-50 text-indigo-700",
  };
  return (
    <div className="bg-white rounded-xl border border-ink-200 p-4 flex items-center gap-3">
      <div
        className={cx(
          "h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0",
          toneMap[tone],
        )}
      >
        <Icon size={18} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs text-ink-500">{label}</div>
        <div className="flex items-baseline gap-2">
          <div className="text-xl font-semibold text-ink-900 tabular-nums">
            {value}
          </div>
          <div className="text-[11px] text-ink-500">{sub}</div>
        </div>
      </div>
    </div>
  );
}
