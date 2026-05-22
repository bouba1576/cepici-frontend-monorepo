"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Card,
  PageHeader,
  Button,
  CategoryPill,
  StatusBadge,
  Tabs,
  type Tab,
} from "@/components/ui";
import { Icons, type IconComponent } from "@/components/icons";
import { cx } from "@/lib/cx";
import {
  ACTIVE_LICENCES,
  RENEWAL_HISTORY,
  type CategoryKey,
} from "@/lib/mock-data";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export default function RenewalsPage() {
  const [tab, setTab] = useState("active");
  const licences = ACTIVE_LICENCES;
  const urgent = licences.filter((l) => l.daysLeft <= 90);

  const tabs: Tab[] = [
    { id: "active", label: "Licences actives", count: licences.length },
    {
      id: "history",
      label: "Historique de renouvellements",
      count: RENEWAL_HISTORY.length,
    },
    { id: "calendar", label: "Calendrier prévisionnel" },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Renouvellement"
        title="Mes licences à renouveler"
        subtitle="Anticipez le renouvellement pour éviter toute interruption d'activité. Vos formulaires sont pré-remplis avec vos données actuelles."
      />

      {urgent.length > 0 && (
        <div className="rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-300 p-5 mb-6 flex items-start gap-4">
          <div className="h-12 w-12 rounded-lg bg-amber-500 text-white flex items-center justify-center flex-shrink-0">
            <Icons.AlertTriangle size={22} />
          </div>
          <div className="flex-1">
            <div className="font-semibold text-ink-900">
              {urgent.length} licence{urgent.length > 1 ? "s" : ""} à renouveler
              dans les 90 jours
            </div>
            <p className="text-sm text-ink-700 mt-1">
              Le renouvellement de votre{" "}
              <span className="font-medium">{urgent[0].licenceLibelle}</span>{" "}
              approche. Lancez la démarche dès maintenant pour rester dans les
              délais réglementaires.
            </p>
          </div>
          <Link href={`/renewals/${urgent[0].id}`}>
            <Button icon={Icons.RefreshCw}>Renouveler maintenant</Button>
          </Link>
        </div>
      )}

      <Tabs tabs={tabs} current={tab} onChange={setTab} />

      <div className="mt-6">
        {tab === "active" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {licences.map((l) => (
              <RenewableCard key={l.id} licence={l} />
            ))}
          </div>
        )}

        {tab === "history" && (
          <Card className="overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-ink-50/50 text-[11px] uppercase tracking-wider text-ink-500">
                <tr>
                  <th className="px-6 py-3 text-left">Réf. renouvellement</th>
                  <th className="px-4 py-3 text-left">Licence</th>
                  <th className="px-4 py-3 text-left">Date</th>
                  <th className="px-4 py-3 text-left">Période</th>
                  <th className="px-4 py-3 text-left">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100">
                {RENEWAL_HISTORY.map((r) => (
                  <tr key={r.numero} className="hover:bg-brand-50/30">
                    <td className="px-6 py-3.5 font-mono text-xs font-semibold text-ink-800">
                      {r.numero}
                    </td>
                    <td className="px-4 py-3.5 text-ink-800">{r.licence}</td>
                    <td className="px-4 py-3.5 text-ink-600 tabular-nums">
                      {r.date}
                    </td>
                    <td className="px-4 py-3.5 text-ink-700">{r.validite}</td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={r.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}

        {tab === "calendar" && <RenewalCalendar licences={licences} />}
      </div>
    </div>
  );
}

function RenewableCard({
  licence,
}: {
  licence: (typeof ACTIVE_LICENCES)[number];
}) {
  type Tier = "rose" | "amber" | "brand" | "ink";
  const tier: { c: Tier; label: string; icon: IconComponent } =
    licence.daysLeft <= 15
      ? { c: "rose", label: "Critique", icon: Icons.AlertTriangle }
      : licence.daysLeft <= 60
        ? { c: "amber", label: "Rappel J−15", icon: Icons.Clock }
        : licence.daysLeft <= 90
          ? { c: "amber", label: "Rappel envoyé", icon: Icons.Bell }
          : licence.daysLeft <= 180
            ? { c: "brand", label: "Anticipation", icon: Icons.Calendar }
            : { c: "ink", label: "Valide", icon: Icons.CheckCircle };

  const tierBg: Record<Tier, string> = {
    rose: "bg-rose-50 text-rose-700 border-rose-200",
    amber: "bg-amber-50 text-amber-800 border-amber-200",
    brand: "bg-brand-50 text-brand-800 border-brand-200",
    ink: "bg-ink-50 text-ink-700 border-ink-200",
  };

  const TierIcon = tier.icon;
  const progressPct = Math.max(
    0,
    Math.min(100, 100 - (licence.daysLeft / 365) * 100),
  );

  return (
    <Card className="overflow-hidden hover:border-brand-300 transition-colors">
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <CategoryPill cat={licence.category} size="xs" />
              <span className="font-mono text-[10px] text-ink-500">
                {licence.numero}
              </span>
            </div>
            <h3 className="font-semibold text-ink-900 leading-snug">
              {licence.licenceLibelle}
            </h3>
            <div className="text-xs text-ink-500 mt-0.5">{licence.ministere}</div>
          </div>
          <span
            className={cx(
              "text-[10px] font-bold uppercase tracking-wider rounded-md border px-1.5 py-0.5 flex items-center gap-1 flex-shrink-0",
              tierBg[tier.c],
            )}
          >
            <TierIcon size={10} /> {tier.label}
          </span>
        </div>

        <div className="rounded-lg bg-ink-50/60 border border-ink-100 p-3 mt-4">
          <div className="flex items-baseline justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-widest text-ink-500 font-semibold">
                Expire le
              </div>
              <div className="text-sm font-semibold text-ink-900 tabular-nums mt-0.5">
                {formatDate(licence.expire)}
              </div>
            </div>
            <div className="text-right">
              <div
                className={cx(
                  "text-2xl font-semibold tabular-nums leading-none",
                  licence.daysLeft <= 60
                    ? "text-rose-600"
                    : licence.daysLeft <= 180
                      ? "text-amber-700"
                      : "text-ink-900",
                )}
              >
                J−{licence.daysLeft}
              </div>
              <div className="text-[10px] text-ink-500 mt-1">
                jours restants
              </div>
            </div>
          </div>

          <div className="mt-3">
            <div className="h-1.5 rounded-full bg-ink-200 overflow-hidden">
              <div
                className={cx(
                  "h-full rounded-full transition-all",
                  licence.daysLeft <= 60
                    ? "bg-rose-500"
                    : licence.daysLeft <= 180
                      ? "bg-amber-500"
                      : "bg-brand-500",
                )}
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-ink-500 mt-1">
              <span>Délivrée {formatDate(licence.delivree)}</span>
              <span>{Math.round(progressPct)}% de la période écoulée</span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <button
            type="button"
            className="text-xs text-ink-500 hover:text-brand-700 inline-flex items-center gap-1"
          >
            <Icons.Download size={12} /> Licence actuelle PDF
          </button>
          <Link href={`/renewals/${licence.id}`}>
            <Button
              size="sm"
              icon={Icons.RefreshCw}
              variant={licence.daysLeft <= 90 ? "primary" : "secondary"}
            >
              {licence.daysLeft <= 90
                ? "Renouveler"
                : "Anticiper le renouvellement"}
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}

function RenewalCalendar({
  licences,
}: {
  licences: typeof ACTIVE_LICENCES;
}) {
  const months = [
    { idx: 0, label: "Mai 2026", refMonth: 4 },
    { idx: 1, label: "Juin 2026", refMonth: 5 },
    { idx: 2, label: "Juil. 2026", refMonth: 6 },
    { idx: 3, label: "Août 2026", refMonth: 7 },
    { idx: 4, label: "Sept. 2026", refMonth: 8 },
    { idx: 5, label: "Oct. 2026", refMonth: 9 },
    { idx: 6, label: "Nov. 2026", refMonth: 10 },
    { idx: 7, label: "Déc. 2026", refMonth: 11 },
  ];

  return (
    <Card className="p-6">
      <div className="text-sm font-semibold text-ink-900 mb-4">
        Échéances prévisionnelles
      </div>
      <div className="space-y-4">
        {months.map((m) => {
          const inThisMonth = licences.filter(
            (l) => new Date(l.expire).getMonth() === m.refMonth,
          );
          return (
            <div key={m.label} className="flex gap-4">
              <div className="w-24 text-xs font-semibold text-ink-600 pt-1.5">
                {m.label}
              </div>
              <div className="flex-1 border-l-2 border-ink-100 pl-4 pb-1">
                {inThisMonth.length === 0 ? (
                  <div className="text-xs text-ink-400 py-1.5">
                    Aucune échéance
                  </div>
                ) : (
                  inThisMonth.map((l) => (
                    <div
                      key={l.id}
                      className="bg-amber-50 border border-amber-200 rounded-md p-2.5 mb-1.5 flex items-center gap-3"
                    >
                      <Icons.RefreshCw size={14} className="text-amber-700" />
                      <div className="flex-1">
                        <div className="text-sm font-medium text-ink-900">
                          {l.licenceLibelle}
                        </div>
                        <div className="text-[11px] text-ink-500">
                          {l.numero} · expire le {formatDate(l.expire)}
                        </div>
                      </div>
                      <Link
                        href={`/renewals/${l.id}`}
                        className="text-xs text-brand-700 font-semibold hover:underline"
                      >
                        Renouveler
                      </Link>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

// Re-export for [id]/page.tsx convenience
export type { CategoryKey };
