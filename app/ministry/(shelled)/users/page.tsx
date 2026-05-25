"use client";

import { useState } from "react";
import {
  Card,
  PageHeader,
  Button,
  Avatar,
  Input,
} from "@/components/ui";
import { Icons, type IconComponent } from "@/components/icons";
import { cx } from "@/lib/cx";

type AgentRole =
  | "inspecteur"
  | "membre-commission"
  | "president-commission"
  | "secretaire"
  | "chef-service";

const AGENTS: {
  name: string;
  email: string;
  role: AgentRole;
  service: string;
  lastSeen: string;
  status: "active" | "leave" | "disabled";
  twoFa: boolean;
  initialsColor: string;
  inspections: number;
}[] = [
  {
    name: "Kouassi Yao",
    email: "k.yao@sante.gov.ci",
    role: "inspecteur",
    service: "Inspection terrain",
    lastSeen: "Il y a 5 min",
    status: "active",
    twoFa: true,
    initialsColor: "bg-cyan-600",
    inspections: 14,
  },
  {
    name: "Nadia Touré",
    email: "n.toure@sante.gov.ci",
    role: "inspecteur",
    service: "Inspection terrain",
    lastSeen: "Il y a 30 min",
    status: "active",
    twoFa: true,
    initialsColor: "bg-cyan-700",
    inspections: 11,
  },
  {
    name: "Henri Béhi",
    email: "h.behi@sante.gov.ci",
    role: "president-commission",
    service: "Commission DPM",
    lastSeen: "Il y a 3 j",
    status: "active",
    twoFa: false,
    initialsColor: "bg-teal-700",
    inspections: 0,
  },
  {
    name: "Fanta Coulibaly",
    email: "f.coulibaly@sante.gov.ci",
    role: "secretaire",
    service: "Commission DPM",
    lastSeen: "Hier",
    status: "active",
    twoFa: true,
    initialsColor: "bg-teal-600",
    inspections: 0,
  },
  {
    name: "Yvette Kouamé",
    email: "y.kouame@sante.gov.ci",
    role: "membre-commission",
    service: "Commission DPM",
    lastSeen: "Il y a 2 j",
    status: "active",
    twoFa: true,
    initialsColor: "bg-teal-600",
    inspections: 0,
  },
  {
    name: "Dr. M. Ouattara",
    email: "m.ouattara@sante.gov.ci",
    role: "membre-commission",
    service: "Commission DPM",
    lastSeen: "Il y a 4 j",
    status: "active",
    twoFa: true,
    initialsColor: "bg-teal-600",
    inspections: 0,
  },
  {
    name: "Adama Bamba",
    email: "a.bamba@sante.gov.ci",
    role: "chef-service",
    service: "Direction DPM",
    lastSeen: "Aujourd'hui 8h12",
    status: "active",
    twoFa: true,
    initialsColor: "bg-emerald-700",
    inspections: 0,
  },
  {
    name: "Bertin Sylla",
    email: "b.sylla@sante.gov.ci",
    role: "inspecteur",
    service: "Inspection terrain",
    lastSeen: "—",
    status: "leave",
    twoFa: true,
    initialsColor: "bg-cyan-500",
    inspections: 0,
  },
];

const ROLE_LABEL: Record<AgentRole, string> = {
  inspecteur: "Inspecteur",
  "membre-commission": "Membre commission",
  "president-commission": "Président commission",
  secretaire: "Secrétaire",
  "chef-service": "Chef de service",
};

export default function MinistryUsersPage() {
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<"all" | AgentRole>("all");

  const filtered = AGENTS.filter((a) => {
    if (roleFilter !== "all" && a.role !== roleFilter) return false;
    if (
      query &&
      !`${a.name} ${a.email} ${a.service}`
        .toLowerCase()
        .includes(query.toLowerCase())
    )
      return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Administration locale"
        title="Agents du service — DPM"
        subtitle="Les agents habilités du Ministère de la Santé · Direction de la Pharmacie et du Médicament."
        actions={
          <>
            <Button variant="secondary" icon={Icons.Download}>
              Exporter
            </Button>
            <Button
              icon={Icons.Plus}
              className="bg-[#0d4a4a] hover:bg-[#0a3838]"
            >
              Habiliter un agent
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-4 gap-4">
        <KpiTile
          label="Agents habilités"
          value={`${AGENTS.filter((u) => u.status === "active").length}`}
          sub="sur 12 du service"
          tone="teal"
        />
        <KpiTile
          label="Inspecteurs actifs"
          value={`${AGENTS.filter((u) => u.role === "inspecteur" && u.status === "active").length}`}
          sub="terrain disponible"
          tone="cyan"
        />
        <KpiTile
          label="2FA activé"
          value={`${Math.round((AGENTS.filter((u) => u.twoFa).length / AGENTS.length) * 100)}%`}
          sub="objectif 100%"
          tone="emerald"
        />
        <KpiTile
          label="En congé"
          value={`${AGENTS.filter((u) => u.status === "leave").length}`}
          sub="cette semaine"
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
              placeholder="Rechercher un agent par nom, email…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <select
            value={roleFilter}
            onChange={(e) =>
              setRoleFilter(e.target.value as typeof roleFilter)
            }
            className="h-10 px-3 bg-white border border-ink-200 rounded-md text-sm text-ink-900"
          >
            <option value="all">Tous les rôles</option>
            {(Object.keys(ROLE_LABEL) as AgentRole[]).map((k) => (
              <option key={k} value={k}>
                {ROLE_LABEL[k]}
              </option>
            ))}
          </select>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-ink-50/50 text-[11px] uppercase tracking-wider text-ink-500 font-medium">
            <tr>
              <th className="px-6 py-3 text-left">Agent</th>
              <th className="px-4 py-3 text-left">Rôle</th>
              <th className="px-4 py-3 text-left">Service</th>
              <th className="px-4 py-3 text-right">Inspections (mois)</th>
              <th className="px-4 py-3 text-left">Sécurité</th>
              <th className="px-4 py-3 text-left">Statut</th>
              <th className="px-4 py-3 text-left">Dernière connexion</th>
              <th className="px-4 py-3 text-right" />
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {filtered.map((a) => (
              <tr key={a.email} className="hover:bg-teal-50/30">
                <td className="px-6 py-3 flex items-center gap-3">
                  <Avatar name={a.name} colorClass={a.initialsColor} />
                  <div>
                    <div className="font-medium text-ink-900">{a.name}</div>
                    <div className="text-[11px] text-ink-500">{a.email}</div>
                  </div>
                </td>
                <td className="px-4 py-3 text-ink-700">
                  {ROLE_LABEL[a.role]}
                </td>
                <td className="px-4 py-3 text-ink-700 text-xs">{a.service}</td>
                <td className="px-4 py-3 text-right tabular-nums">
                  {a.role === "inspecteur" ? (
                    <span className="font-semibold text-ink-800">
                      {a.inspections}
                    </span>
                  ) : (
                    <span className="text-ink-400">—</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  {a.twoFa ? (
                    <span className="inline-flex items-center gap-1 text-emerald-700 text-xs font-medium">
                      <Icons.ShieldCheck size={12} /> 2FA actif
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-amber-700 text-xs font-medium">
                      <Icons.AlertTriangle size={12} /> 2FA absent
                    </span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={cx(
                      "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium",
                      a.status === "active"
                        ? "bg-emerald-50 text-emerald-700"
                        : a.status === "leave"
                          ? "bg-amber-50 text-amber-700"
                          : "bg-ink-100 text-ink-700",
                    )}
                  >
                    <span
                      className={cx(
                        "h-1.5 w-1.5 rounded-full",
                        a.status === "active"
                          ? "bg-emerald-500"
                          : a.status === "leave"
                            ? "bg-amber-500"
                            : "bg-ink-400",
                      )}
                    />
                    {a.status === "active"
                      ? "Actif"
                      : a.status === "leave"
                        ? "En congé"
                        : "Désactivé"}
                  </span>
                </td>
                <td className="px-4 py-3 text-ink-500 text-xs tabular-nums">
                  {a.lastSeen}
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      type="button"
                      className="h-7 w-7 rounded-md hover:bg-ink-100 text-ink-500"
                    >
                      <Icons.Edit size={13} className="mx-auto" />
                    </button>
                    <button
                      type="button"
                      className="h-7 w-7 rounded-md hover:bg-ink-100 text-ink-500"
                    >
                      <Icons.Settings size={13} className="mx-auto" />
                    </button>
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

function KpiTile({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: string;
  sub: string;
  tone: "teal" | "cyan" | "emerald" | "amber";
}) {
  const toneMap: Record<string, string> = {
    teal: "text-teal-700",
    cyan: "text-cyan-700",
    emerald: "text-emerald-700",
    amber: "text-amber-700",
  };
  return (
    <Card className="p-5">
      <div className="text-xs text-ink-500 font-medium">{label}</div>
      <div className={cx("mt-2 text-3xl font-bold tabular-nums", toneMap[tone])}>
        {value}
      </div>
      <div className="text-[11px] text-ink-500 mt-0.5">{sub}</div>
    </Card>
  );
}
