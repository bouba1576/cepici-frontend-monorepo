"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Card,
  PageHeader,
  Button,
  Input,
} from "@/components/ui";
import { Icons } from "@/components/icons";
import { cx } from "@/lib/cx";
import { MINISTRIES, type Ministry } from "@/lib/ministries-data";

export default function MinistriesPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | Ministry["status"]
  >("all");

  const filtered = MINISTRIES.filter((m) => {
    if (statusFilter !== "all" && m.status !== statusFilter) return false;
    if (
      query &&
      !`${m.name} ${m.sector} ${m.adminName}`
        .toLowerCase()
        .includes(query.toLowerCase())
    )
      return false;
    return true;
  });

  const totalDossiers = MINISTRIES.reduce(
    (acc, m) => acc + m.inflightDossiers,
    0,
  );
  const totalAgents = MINISTRIES.reduce((acc, m) => acc + m.agentsCount, 0);
  const expiringSoon = MINISTRIES.reduce(
    (acc, m) =>
      acc +
      m.apiKeys.filter(
        (k) =>
          k.expiresAt &&
          new Date(k.expiresAt).getTime() - Date.now() <
            90 * 24 * 60 * 60 * 1000,
      ).length,
    0,
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Configuration · Intégrations"
        title="Ministères &amp; clés API"
        subtitle="Administrations partenaires connectées à la plateforme. Chaque ministère dispose d'un administrateur local et de clés d'authentification API."
        actions={
          <>
            <Button variant="secondary" icon={Icons.Download}>
              Exporter
            </Button>
            <Button icon={Icons.Plus}>Onboarder un ministère</Button>
          </>
        }
      />

      <div className="grid grid-cols-4 gap-4">
        <KpiTile
          icon={Icons.Building}
          label="Ministères connectés"
          value={`${MINISTRIES.filter((m) => m.status === "active").length}`}
          sub={`sur ${MINISTRIES.length} référencés`}
          tone="brand"
        />
        <KpiTile
          icon={Icons.Users}
          label="Agents habilités"
          value={totalAgents.toLocaleString("fr-FR")}
          sub="tous ministères"
          tone="ink"
        />
        <KpiTile
          icon={Icons.FileText}
          label="Dossiers en cours"
          value={totalDossiers.toLocaleString("fr-FR")}
          sub="périmètre complet"
          tone="indigo"
        />
        <KpiTile
          icon={Icons.AlertTriangle}
          label="Clés à renouveler"
          value={`${expiringSoon}`}
          sub="dans les 90 jours"
          tone="amber"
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
              placeholder="Rechercher un ministère, un secteur ou un admin…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="flex items-center bg-ink-50 border border-ink-200 rounded-md p-0.5">
            {(["all", "active", "onboarding", "disabled"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatusFilter(s)}
                className={cx(
                  "h-8 px-3 rounded text-xs font-semibold transition-colors",
                  statusFilter === s
                    ? "bg-ink-900 text-white"
                    : "text-ink-600 hover:text-ink-900",
                )}
              >
                {s === "all"
                  ? "Tous"
                  : s === "active"
                    ? "Actifs"
                    : s === "onboarding"
                      ? "Onboarding"
                      : "Désactivés"}
              </button>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((m) => (
          <MinistryCard key={m.id} ministry={m} />
        ))}
      </div>
    </div>
  );
}

function MinistryCard({ ministry }: { ministry: Ministry }) {
  const activeKeys = ministry.apiKeys.filter((k) => k.status === "active");
  const expiringSoon = ministry.apiKeys.some(
    (k) =>
      k.expiresAt &&
      new Date(k.expiresAt).getTime() - Date.now() <
        90 * 24 * 60 * 60 * 1000,
  );

  return (
    <Link
      href={`/admin/ministries/${ministry.id}`}
      className="block bg-white rounded-xl border border-ink-200 p-5 hover:border-brand-300 hover:shadow-card transition-all group"
    >
      <div className="flex items-start gap-3 mb-4">
        <div
          className={cx(
            "h-12 w-12 rounded-lg bg-gradient-to-br flex items-center justify-center text-white text-sm font-bold tracking-tight flex-shrink-0",
            ministry.gradient,
          )}
        >
          {ministry.code}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <StatusPill status={ministry.status} />
            {expiringSoon && (
              <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded inline-flex items-center gap-0.5">
                <Icons.AlertTriangle size={9} /> Clé exp.
              </span>
            )}
          </div>
          <div className="font-semibold text-ink-900 text-sm leading-snug truncate">
            {ministry.name}
          </div>
          <div className="text-[11px] text-ink-500 truncate mt-0.5">
            {ministry.sector}
          </div>
        </div>
      </div>

      {/* Admin */}
      <div className="rounded-lg bg-ink-50/60 border border-ink-100 p-3 mb-3">
        <div className="text-[10px] uppercase tracking-widest text-ink-500 font-semibold mb-1.5">
          Administrateur local
        </div>
        <div className="flex items-center gap-2">
          <div
            className={cx(
              "h-7 w-7 rounded-full bg-gradient-to-br text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0",
              ministry.gradient,
            )}
          >
            {ministry.adminName
              .split(" ")
              .map((s) => s[0])
              .slice(0, 2)
              .join("")}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium text-ink-900 truncate">
              {ministry.adminName}
            </div>
            <div className="text-[10px] text-ink-500 truncate font-mono">
              {ministry.adminEmail}
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 text-center mb-3">
        <Stat label="Agents" value={ministry.agentsCount} />
        <Stat label="Inspecteurs" value={ministry.inspectorsCount} />
        <Stat label="Dossiers" value={ministry.inflightDossiers} />
      </div>

      {/* API keys summary */}
      <div className="pt-3 border-t border-ink-100">
        <div className="flex items-center justify-between text-xs">
          <span className="text-ink-500 inline-flex items-center gap-1.5">
            <Icons.Lock size={11} /> Clés API
          </span>
          <span className="font-semibold text-ink-800 tabular-nums">
            {activeKeys.length} actives
          </span>
        </div>
        <div className="mt-2 text-[11px] text-brand-700 font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
          Gérer le ministère <Icons.ArrowRight size={11} />
        </div>
      </div>
    </Link>
  );
}

function StatusPill({ status }: { status: Ministry["status"] }) {
  const map: Record<
    Ministry["status"],
    { label: string; className: string; dot: string }
  > = {
    active: {
      label: "Actif",
      className: "bg-emerald-50 text-emerald-700",
      dot: "bg-emerald-500",
    },
    onboarding: {
      label: "Onboarding",
      className: "bg-amber-50 text-amber-700",
      dot: "bg-amber-500",
    },
    disabled: {
      label: "Désactivé",
      className: "bg-ink-100 text-ink-700",
      dot: "bg-ink-400",
    },
  };
  const s = map[status];
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
        s.className,
      )}
    >
      <span className={cx("h-1.5 w-1.5 rounded-full", s.dot)} />
      {s.label}
    </span>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-md bg-ink-50/40 py-2">
      <div className="text-lg font-bold text-ink-900 tabular-nums leading-none">
        {value}
      </div>
      <div className="text-[10px] uppercase tracking-wider text-ink-500 font-semibold mt-0.5">
        {label}
      </div>
    </div>
  );
}

function KpiTile({
  icon: Icon,
  label,
  value,
  sub,
  tone,
}: {
  icon: typeof Icons.Building;
  label: string;
  value: string;
  sub: string;
  tone: "brand" | "ink" | "indigo" | "amber";
}) {
  const toneMap: Record<string, string> = {
    brand: "bg-brand-50 text-brand-700",
    ink: "bg-ink-100 text-ink-700",
    indigo: "bg-indigo-50 text-indigo-700",
    amber: "bg-amber-50 text-amber-700",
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
        <div className="text-[10px] text-ink-500">{sub}</div>
      </div>
    </Card>
  );
}
