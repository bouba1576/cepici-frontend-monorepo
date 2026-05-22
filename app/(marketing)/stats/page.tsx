"use client";

import { Card } from "@/components/ui";
import { Icons, type IconComponent } from "@/components/icons";
import { cx } from "@/lib/cx";
import { VOLUME_BY_CAT, MINISTRIES_LOAD } from "@/lib/mock-data";

export default function StatsPage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-ink-900 via-brand-900 to-ink-900 text-white py-16 overflow-hidden">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-xs uppercase tracking-widest text-lime-300 font-bold mb-3">
            Open Data · Statistiques publiques
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight max-w-3xl">
            La transparence,{" "}
            <span className="text-lime-400">par les chiffres.</span>
          </h1>
          <p className="mt-4 text-ink-300 max-w-2xl">
            Suivez en temps réel l&apos;activité de la plateforme e.Licences :
            volumes, délais, taux d&apos;approbation par administration et par
            catégorie.
          </p>
        </div>
      </section>

      <section className="py-16 bg-ink-50/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            <BigKpi
              icon={Icons.FileText}
              label="Dossiers traités"
              value="14 286"
              sub="depuis le lancement"
              trend="+8%"
            />
            <BigKpi
              icon={Icons.CheckCircle}
              label="Licences délivrées"
              value="9 814"
              sub="en 2025–2026"
              trend="+12%"
            />
            <BigKpi
              icon={Icons.Clock}
              label="Délai moyen Cat. A"
              value="4,2 j"
              sub="objectif 5 j"
              trend="−0,8 j"
            />
            <BigKpi
              icon={Icons.Users}
              label="Investisseurs inscrits"
              value="6 247"
              sub="entreprises actives"
              trend="+18%"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <Card className="lg:col-span-2 p-7">
              <h3 className="font-bold text-ink-900 text-lg">
                Volume par catégorie de licence
              </h3>
              <p className="text-xs text-ink-500 mt-0.5">
                Nouvelles demandes &amp; renouvellements — 12 derniers mois
              </p>
              <CatChart />
            </Card>

            <Card className="p-7">
              <h3 className="font-bold text-ink-900 text-lg">
                Répartition par catégorie
              </h3>
              <p className="text-xs text-ink-500 mt-0.5">Part dans les dossiers</p>
              <Donut />
            </Card>
          </div>

          <Card className="p-7 mt-4">
            <h3 className="font-bold text-ink-900 text-lg">
              Performance par administration
            </h3>
            <p className="text-xs text-ink-500 mt-0.5">
              Dossiers en cours · délai moyen · taux de conformité
            </p>
            <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {MINISTRIES_LOAD.map((m) => (
                <div
                  key={m.name}
                  className="rounded-xl border border-ink-200 p-4"
                >
                  <div className="text-sm font-semibold text-ink-900">
                    {m.name}
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <div className="text-ink-500 uppercase tracking-wider text-[10px] font-semibold">
                        En cours
                      </div>
                      <div className="font-bold text-ink-900 tabular-nums text-lg">
                        {m.inflight}
                      </div>
                    </div>
                    <div>
                      <div className="text-ink-500 uppercase tracking-wider text-[10px] font-semibold">
                        Délai
                      </div>
                      <div className="font-bold text-ink-900 tabular-nums text-lg">
                        {m.delai}
                      </div>
                    </div>
                    <div>
                      <div className="text-ink-500 uppercase tracking-wider text-[10px] font-semibold">
                        Conforme
                      </div>
                      <div
                        className={cx(
                          "font-bold tabular-nums text-lg",
                          m.satisfied >= 85
                            ? "text-emerald-600"
                            : m.satisfied >= 75
                              ? "text-amber-600"
                              : "text-rose-600",
                        )}
                      >
                        {m.satisfied}%
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}

function BigKpi({
  icon: Icon,
  label,
  value,
  sub,
  trend,
}: {
  icon: IconComponent;
  label: string;
  value: string;
  sub: string;
  trend: string;
}) {
  return (
    <Card className="p-6">
      <div className="flex items-start justify-between">
        <div className="h-11 w-11 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
          <Icon size={20} />
        </div>
        <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
          {trend}
        </span>
      </div>
      <div className="mt-5 text-3xl font-bold text-ink-900 tabular-nums tracking-tight">
        {value}
      </div>
      <div className="mt-1 text-xs font-medium text-ink-700">{label}</div>
      <div className="text-[11px] text-ink-500 mt-0.5">{sub}</div>
    </Card>
  );
}

function CatChart() {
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

function Donut() {
  const segments = VOLUME_BY_CAT.map((d, i) => ({
    label: d.cat,
    value: d.total,
    color: ["#10b981", "#6366f1", "#f59e0b", "#fb923c", "#f43f5e", "#d946ef"][i],
  }));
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
