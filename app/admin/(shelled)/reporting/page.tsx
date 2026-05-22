"use client";

import { useState } from "react";
import {
  Card,
  PageHeader,
  Button,
  StatCard,
  CategoryPill,
} from "@/components/ui";
import { Icons, type IconComponent } from "@/components/icons";
import { cx } from "@/lib/cx";
import {
  VOLUME_BY_CAT,
  MINISTRIES_LOAD,
  LICENCE_CATALOG,
  LICENCE_CATEGORIES,
} from "@/lib/mock-data";

type Period = "7j" | "30j" | "90j" | "Année";

export default function ReportingPage() {
  const [period, setPeriod] = useState<Period>("30j");
  const [scope, setScope] = useState<"all" | "min" | "cat">("all");

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Reporting"
        title="Reporting &amp; exports"
        subtitle="Pilotage statistique de l'activité d'instruction : volumes, délais, taux, satisfaction."
        actions={
          <>
            <div className="flex items-center bg-white border border-ink-200 rounded-md p-0.5">
              {(["7j", "30j", "90j", "Année"] as Period[]).map((p) => (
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

      <Card className="p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-xs uppercase tracking-widest text-ink-500 font-semibold">
            Périmètre :
          </span>
          {(
            [
              { id: "all", label: "Plateforme entière" },
              { id: "min", label: "Par ministère" },
              { id: "cat", label: "Par catégorie" },
            ] as const
          ).map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setScope(s.id)}
              className={cx(
                "h-8 px-3 rounded-md text-xs font-semibold transition-colors",
                scope === s.id
                  ? "bg-ink-900 text-white"
                  : "bg-white border border-ink-200 text-ink-700 hover:border-ink-300",
              )}
            >
              {s.label}
            </button>
          ))}
          <div className="ml-auto flex items-center gap-2">
            <Button variant="ghost" size="sm" icon={Icons.FileText}>
              CSV
            </Button>
            <Button variant="ghost" size="sm" icon={Icons.FileText}>
              Excel
            </Button>
            <Button variant="ghost" size="sm" icon={Icons.FileText}>
              PDF
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-4 gap-4">
        <StatCard
          label="Dossiers traités"
          value="2 814"
          delta="+18%"
          trend="up"
          sub={`sur ${period}`}
          icon={Icons.FileText}
        />
        <StatCard
          label="Délai moyen global"
          value="14,8 j"
          delta="−2,1 j"
          trend="up"
          sub="toutes catégories"
          icon={Icons.Clock}
        />
        <StatCard
          label="Taux d'approbation"
          value="78%"
          delta="+3 pts"
          trend="up"
          sub="hors compléments"
          icon={Icons.CheckCircle}
        />
        <StatCard
          label="Taux de respect SLA"
          value="82%"
          delta="−1 pt"
          trend="alert"
          sub="objectif 90%"
          icon={Icons.ShieldCheck}
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card className="col-span-2 p-6">
          <div className="flex items-center justify-between mb-1">
            <div>
              <h3 className="font-semibold text-ink-900">
                Évolution mensuelle des dossiers
              </h3>
              <p className="text-xs text-ink-500 mt-0.5">
                Soumis · Délivrés · Rejetés — 12 derniers mois
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <Legend color="bg-brand-500" label="Soumis" />
              <Legend color="bg-emerald-500" label="Délivrés" />
              <Legend color="bg-rose-500" label="Rejetés" />
            </div>
          </div>
          <EvolutionChart />
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold text-ink-900">Répartition par statut</h3>
          <p className="text-xs text-ink-500 mt-0.5">État courant — temps réel</p>
          <StatusDonut />
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card className="col-span-2 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-ink-900">
                Volume par catégorie
              </h3>
              <p className="text-xs text-ink-500 mt-0.5">
                Nouvelles demandes &amp; renouvellements
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <Legend color="bg-brand-500" label="Nouvelles" />
              <Legend color="bg-brand-200" label="Renouvellements" />
            </div>
          </div>
          <CategoryBarChart />
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold text-ink-900">Top licences demandées</h3>
          <p className="text-xs text-ink-500 mt-0.5">{period} · 10 premières</p>
          <div className="mt-4 space-y-2.5">
            {LICENCE_CATALOG.slice(0, 6).map((l, i) => {
              const max = LICENCE_CATALOG.length * 24;
              const value = Math.round((LICENCE_CATALOG.length - i) * 18 + 30);
              const pct = (value / max) * 100;
              return (
                <div key={l.id}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-medium text-ink-800 truncate max-w-[70%]">
                      {l.libelle}
                    </span>
                    <span className="tabular-nums text-ink-700 font-semibold">
                      {value}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-ink-100 overflow-hidden">
                    <div
                      className="h-full bg-brand-500 rounded-full"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-semibold text-ink-900">
              Performance par administration
            </h3>
            <p className="text-xs text-ink-500 mt-0.5">
              Délai · taux d&apos;approbation · conformité SLA
            </p>
          </div>
          <Button variant="ghost" size="sm" iconRight={Icons.ArrowRight}>
            Détail par service
          </Button>
        </div>
        <table className="w-full text-sm">
          <thead className="text-[11px] uppercase tracking-wider text-ink-500 font-medium">
            <tr className="border-b border-ink-100">
              <th className="text-left py-2">Administration</th>
              <th className="text-right py-2">En cours</th>
              <th className="text-right py-2">Délai</th>
              <th className="text-right py-2">Approbation</th>
              <th className="text-right py-2">Conformité SLA</th>
              <th className="text-left py-2 pl-6">Tendance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {MINISTRIES_LOAD.map((m, i) => {
              const trend = i % 2 === 0 ? "up" : i % 3 === 0 ? "down" : "stable";
              return (
                <tr key={m.name} className="hover:bg-brand-50/30">
                  <td className="py-3 font-medium text-ink-800">{m.name}</td>
                  <td className="py-3 text-right tabular-nums font-semibold text-ink-900">
                    {m.inflight}
                  </td>
                  <td className="py-3 text-right tabular-nums text-ink-700">
                    {m.delai}
                  </td>
                  <td className="py-3 text-right tabular-nums">
                    <span className="text-ink-800 font-semibold">
                      {Math.round(60 + Math.random() * 35)}%
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <span
                      className={cx(
                        "inline-flex items-center rounded-md text-xs font-bold px-2 py-0.5 tabular-nums",
                        m.satisfied >= 85
                          ? "bg-emerald-50 text-emerald-700"
                          : m.satisfied >= 75
                            ? "bg-amber-50 text-amber-700"
                            : "bg-rose-50 text-rose-700",
                      )}
                    >
                      {m.satisfied}%
                    </span>
                  </td>
                  <td className="py-3 pl-6">
                    <TrendSpark trend={trend} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>

      <div className="grid grid-cols-3 gap-4">
        <Card className="p-6">
          <h3 className="font-semibold text-ink-900 text-sm">
            Délais moyens par catégorie
          </h3>
          <p className="text-xs text-ink-500 mt-0.5">
            Réel vs cible réglementaire
          </p>
          <div className="mt-5 space-y-3.5">
            {Object.entries(LICENCE_CATEGORIES).map(([key, c]) => {
              const actual = c.steps * 3.2;
              const target = c.steps * 2.5;
              const ratio = Math.min(100, (actual / (target * 1.5)) * 100);
              return (
                <div key={key}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <div className="flex items-center gap-2">
                      <CategoryPill cat={key} size="xs" />
                    </div>
                    <div className="tabular-nums">
                      <span className="font-semibold text-ink-900">
                        {actual.toFixed(1)} j
                      </span>
                      <span className="text-ink-400"> / cible {target} j</span>
                    </div>
                  </div>
                  <div className="relative h-1.5 rounded-full bg-ink-100 overflow-hidden">
                    <div
                      className={cx(
                        "h-full rounded-full",
                        actual <= target
                          ? "bg-emerald-500"
                          : actual <= target * 1.2
                            ? "bg-amber-500"
                            : "bg-rose-500",
                      )}
                      style={{ width: `${ratio}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold text-ink-900 text-sm">
            Indicateurs financiers
          </h3>
          <p className="text-xs text-ink-500 mt-0.5">Frais perçus — {period}</p>
          <div className="mt-5 space-y-4">
            <BigNumber
              label="Recettes encaissées"
              value="287,4 M XOF"
              delta="+14%"
              icon={Icons.CreditCard}
              tone="emerald"
            />
            <BigNumber
              label="Paysecurhb"
              value="184,2 M"
              delta="64% du volume"
              icon={Icons.CreditCard}
              tone="brand"
            />
            <BigNumber
              label="Tresorpay"
              value="103,2 M"
              delta="36% du volume"
              icon={Icons.CreditCard}
              tone="ink"
            />
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold text-ink-900 text-sm">
            Rapports planifiés
          </h3>
          <p className="text-xs text-ink-500 mt-0.5">Génération automatique</p>
          <div className="mt-5 space-y-2">
            {[
              { name: "Bilan hebdomadaire", next: "Vendredi 18h00", format: "PDF" },
              { name: "Reporting mensuel DG", next: "1er du mois", format: "PDF + Excel" },
              { name: "Audit trimestriel", next: "30/06/2026", format: "PDF" },
              { name: "Statistiques Open Data", next: "Quotidien", format: "JSON/CSV" },
            ].map((r) => (
              <div
                key={r.name}
                className="flex items-center gap-3 rounded-lg border border-ink-200 p-3"
              >
                <Icons.Calendar
                  size={14}
                  className="text-brand-600 flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-ink-800 truncate">
                    {r.name}
                  </div>
                  <div className="text-[11px] text-ink-500">
                    Prochaine : {r.next} · {r.format}
                  </div>
                </div>
                <button
                  type="button"
                  className="text-ink-400 hover:text-ink-900"
                >
                  <Icons.Settings size={14} />
                </button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className={cx("h-2.5 w-2.5 rounded", color)} />
      {label}
    </div>
  );
}

function EvolutionChart() {
  const months = [
    "Jun", "Jul", "Aoû", "Sep", "Oct", "Nov",
    "Déc", "Jan", "Fév", "Mar", "Avr", "Mai",
  ];
  const submitted = [180, 210, 195, 240, 268, 290, 305, 280, 312, 340, 358, 372];
  const delivered = [148, 172, 162, 198, 220, 238, 252, 235, 264, 284, 298, 316];
  const rejected = [22, 28, 24, 32, 36, 38, 41, 35, 38, 42, 44, 41];
  const max = Math.max(...submitted);

  return (
    <div className="mt-6">
      <div className="flex items-end justify-between gap-3 h-56">
        {months.map((m, i) => {
          const s = (submitted[i] / max) * 100;
          const d = (delivered[i] / max) * 100;
          const r = (rejected[i] / max) * 100;
          return (
            <div
              key={m}
              className="flex-1 flex flex-col items-center gap-2 h-full"
            >
              <div
                className="flex-1 flex items-end gap-1 w-full justify-center"
                style={{ height: "180px" }}
              >
                <div className="flex-1 max-w-[10px] flex flex-col-reverse">
                  <div
                    className="bg-brand-500 rounded-t"
                    style={{ height: `${s}%` }}
                  />
                </div>
                <div className="flex-1 max-w-[10px] flex flex-col-reverse">
                  <div
                    className="bg-emerald-500 rounded-t"
                    style={{ height: `${d}%` }}
                  />
                </div>
                <div className="flex-1 max-w-[10px] flex flex-col-reverse">
                  <div
                    className="bg-rose-500 rounded-t"
                    style={{ height: `${r}%` }}
                  />
                </div>
              </div>
              <div className="text-[10px] font-semibold text-ink-500 mt-1">
                {m}
              </div>
            </div>
          );
        })}
      </div>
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
            Dossiers
          </div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-1 text-xs w-full">
        {segments.map((s) => (
          <div key={s.label} className="flex items-center justify-between gap-2">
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

function CategoryBarChart() {
  const max = Math.max(...VOLUME_BY_CAT.map((d) => d.total));
  return (
    <div className="mt-6 flex items-end justify-between gap-4 h-56">
      {VOLUME_BY_CAT.map((d) => {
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
            <div className="text-xs font-semibold text-ink-700 mt-1">
              {d.cat}
            </div>
            <div className="text-[11px] text-ink-500 tabular-nums">
              {d.total}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TrendSpark({ trend }: { trend: "up" | "down" | "stable" }) {
  const points =
    trend === "up"
      ? "0,18 12,15 24,12 36,8 48,5"
      : trend === "down"
        ? "0,5 12,8 24,12 36,15 48,18"
        : "0,12 12,10 24,13 36,11 48,12";
  const color =
    trend === "up"
      ? "text-emerald-600"
      : trend === "down"
        ? "text-rose-600"
        : "text-ink-400";
  return (
    <svg
      width="50"
      height="22"
      viewBox="0 0 50 22"
      className={cx("inline-block", color)}
    >
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BigNumber({
  label,
  value,
  delta,
  icon: Icon,
  tone,
}: {
  label: string;
  value: string;
  delta: string;
  icon: IconComponent;
  tone: "brand" | "emerald" | "ink";
}) {
  const toneMap: Record<string, string> = {
    brand: "bg-brand-50 text-brand-700",
    emerald: "bg-emerald-50 text-emerald-700",
    ink: "bg-ink-100 text-ink-700",
  };
  return (
    <div className="flex items-center gap-3">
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
          <div className="text-lg font-bold text-ink-900 tabular-nums">
            {value}
          </div>
          <div className="text-[11px] text-ink-500">{delta}</div>
        </div>
      </div>
    </div>
  );
}
