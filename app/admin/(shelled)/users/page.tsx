"use client";

import { useState } from "react";
import {
  Card,
  PageHeader,
  Button,
  Avatar,
  Input,
} from "@/components/ui";
import { Icons } from "@/components/icons";
import { cx } from "@/lib/cx";
import { ROLES, type RoleKey } from "@/lib/mock-data";

const USERS: {
  name: string;
  email: string;
  role: RoleKey;
  service: string;
  lastSeen: string;
  status: "active" | "invited" | "disabled";
  twoFa: boolean;
  initialsColor: string;
}[] = [
  {
    name: "Inès Bamba",
    email: "i.bamba@cepici.ci",
    role: "instructeur",
    service: "DPM — Min. Santé",
    lastSeen: "Il y a 5 min",
    status: "active",
    twoFa: true,
    initialsColor: "bg-indigo-600",
  },
  {
    name: "Aïcha Diallo",
    email: "a.diallo@cepici.ci",
    role: "directeur",
    service: "DPM — Min. Santé",
    lastSeen: "Il y a 1 h",
    status: "active",
    twoFa: true,
    initialsColor: "bg-violet-600",
  },
  {
    name: "Kouassi Yao",
    email: "k.yao@sante.gouv.ci",
    role: "inspecteur",
    service: "Inspecteur DPM",
    lastSeen: "Aujourd'hui 8h12",
    status: "active",
    twoFa: true,
    initialsColor: "bg-cyan-600",
  },
  {
    name: "Fanta Coulibaly",
    email: "f.coulibaly@sante.gouv.ci",
    role: "secretaire-commission",
    service: "Commission DPM",
    lastSeen: "Hier",
    status: "active",
    twoFa: true,
    initialsColor: "bg-teal-600",
  },
  {
    name: "Henri Béhi",
    email: "h.behi@sante.gouv.ci",
    role: "president-commission",
    service: "Commission DPM",
    lastSeen: "Il y a 3 j",
    status: "active",
    twoFa: false,
    initialsColor: "bg-teal-700",
  },
  {
    name: "Pr. K. Adou",
    email: "k.adou@cepici.ci",
    role: "signataire",
    service: "Direction Générale",
    lastSeen: "Il y a 2 j",
    status: "active",
    twoFa: true,
    initialsColor: "bg-purple-700",
  },
  {
    name: "S. Konaté",
    email: "s.konate@cepici.ci",
    role: "admin-central",
    service: "DSI CEPICI",
    lastSeen: "Il y a 30 min",
    status: "active",
    twoFa: true,
    initialsColor: "bg-rose-600",
  },
  {
    name: "Désiré Goré",
    email: "d.gore@construction.gouv.ci",
    role: "admin-local",
    service: "Min. Construction",
    lastSeen: "—",
    status: "invited",
    twoFa: false,
    initialsColor: "bg-emerald-700",
  },
];

export default function UsersPage() {
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<"all" | RoleKey>("all");

  const filtered = USERS.filter((u) => {
    if (roleFilter !== "all" && u.role !== roleFilter) return false;
    if (
      query &&
      !`${u.name} ${u.email} ${u.service}`
        .toLowerCase()
        .includes(query.toLowerCase())
    )
      return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Administration"
        title="Utilisateurs de la plateforme"
        subtitle="Agents instructeurs, directeurs, signataires, membres de commission et administrateurs."
        actions={
          <>
            <Button variant="secondary" icon={Icons.Download}>
              Exporter
            </Button>
            <Button icon={Icons.Plus}>Inviter un agent</Button>
          </>
        }
      />

      <div className="grid grid-cols-4 gap-4">
        <KpiTile label="Agents actifs" value={`${USERS.filter((u) => u.status === "active").length}`} sub="sur 284 inscrits" />
        <KpiTile label="Invitations en attente" value={`${USERS.filter((u) => u.status === "invited").length}`} sub="depuis 7 jours" tone="amber" />
        <KpiTile label="2FA activé" value={`${Math.round((USERS.filter((u) => u.twoFa).length / USERS.length) * 100)}%`} sub="objectif 100%" tone="emerald" />
        <KpiTile label="Comptes désactivés" value="3" sub="cette année" tone="ink" />
      </div>

      <Card className="p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[260px]">
            <Icons.Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <Input
              placeholder="Rechercher un agent par nom, email, service…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as typeof roleFilter)}
            className="h-10 px-3 bg-white border border-ink-200 rounded-md text-sm text-ink-900"
          >
            <option value="all">Tous les rôles</option>
            {(Object.keys(ROLES) as RoleKey[]).map((k) => (
              <option key={k} value={k}>
                {ROLES[k].label}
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
              <th className="px-4 py-3 text-left">Sécurité</th>
              <th className="px-4 py-3 text-left">Statut</th>
              <th className="px-4 py-3 text-left">Dernière connexion</th>
              <th className="px-4 py-3 text-right" />
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {filtered.map((u) => (
              <tr key={u.email} className="hover:bg-brand-50/30">
                <td className="px-6 py-3 flex items-center gap-3">
                  <Avatar name={u.name} colorClass={u.initialsColor} />
                  <div>
                    <div className="font-medium text-ink-900">{u.name}</div>
                    <div className="text-[11px] text-ink-500">{u.email}</div>
                  </div>
                </td>
                <td className="px-4 py-3 text-ink-700">{ROLES[u.role].label}</td>
                <td className="px-4 py-3 text-ink-700 text-xs">{u.service}</td>
                <td className="px-4 py-3">
                  {u.twoFa ? (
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
                      u.status === "active"
                        ? "bg-emerald-50 text-emerald-700"
                        : u.status === "invited"
                          ? "bg-amber-50 text-amber-700"
                          : "bg-ink-100 text-ink-700",
                    )}
                  >
                    <span
                      className={cx(
                        "h-1.5 w-1.5 rounded-full",
                        u.status === "active"
                          ? "bg-emerald-500"
                          : u.status === "invited"
                            ? "bg-amber-500"
                            : "bg-ink-400",
                      )}
                    />
                    {u.status === "active"
                      ? "Actif"
                      : u.status === "invited"
                        ? "Invité"
                        : "Désactivé"}
                  </span>
                </td>
                <td className="px-4 py-3 text-ink-500 text-xs tabular-nums">
                  {u.lastSeen}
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
  tone = "brand",
}: {
  label: string;
  value: string;
  sub: string;
  tone?: "brand" | "amber" | "emerald" | "ink";
}) {
  const toneMap: Record<string, string> = {
    brand: "text-brand-700",
    amber: "text-amber-700",
    emerald: "text-emerald-700",
    ink: "text-ink-700",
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
