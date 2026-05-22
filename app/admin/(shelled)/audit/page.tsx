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

type Severity = "info" | "warn" | "alert";
type AuditAction =
  | "login"
  | "submit"
  | "instruct"
  | "validate"
  | "sign"
  | "reject"
  | "config"
  | "user"
  | "export";

type Event = {
  id: string;
  ts: string;
  actor: string;
  actorColor: string;
  role: string;
  ip: string;
  action: AuditAction;
  message: string;
  target?: string;
  severity: Severity;
};

const EVENTS: Event[] = [
  {
    id: "e1",
    ts: "Aujourd'hui · 14:22:08",
    actor: "Pr. K. Adou",
    actorColor: "bg-purple-700",
    role: "Directeur Général",
    ip: "10.42.18.7",
    action: "sign",
    message: "Signature électronique apposée sur la licence",
    target: "CEPICI-2026-D-00041",
    severity: "info",
  },
  {
    id: "e2",
    ts: "Aujourd'hui · 14:08:42",
    actor: "M. T. Bamba",
    actorColor: "bg-indigo-600",
    role: "Instructeur DPM",
    ip: "10.42.18.31",
    action: "instruct",
    message: "Recevabilité confirmée sur le dossier",
    target: "2026-D-00128",
    severity: "info",
  },
  {
    id: "e3",
    ts: "Aujourd'hui · 11:20:15",
    actor: "Mme A. Diallo",
    actorColor: "bg-violet-600",
    role: "Directrice DPM",
    ip: "10.42.18.12",
    action: "validate",
    message: "Validation hiérarchique transmise pour signature",
    target: "2026-D-00041",
    severity: "info",
  },
  {
    id: "e4",
    ts: "Aujourd'hui · 09:48:33",
    actor: "S. Konaté",
    actorColor: "bg-rose-600",
    role: "Admin Central",
    ip: "10.42.18.2",
    action: "config",
    message: "Modification du workflow de la catégorie C-Risk (ajout étape inspection complémentaire)",
    severity: "warn",
  },
  {
    id: "e5",
    ts: "Aujourd'hui · 09:14:02",
    actor: "Investisseur",
    actorColor: "bg-emerald-600",
    role: "AGROVALOR SARL",
    ip: "41.190.84.122",
    action: "submit",
    message: "Soumission d'une nouvelle demande de licence pharmacie",
    target: "2026-D-00128",
    severity: "info",
  },
  {
    id: "e6",
    ts: "Hier · 16:30:48",
    actor: "Mme Y. Diakité",
    actorColor: "bg-indigo-500",
    role: "Instructeur",
    ip: "10.42.18.44",
    action: "reject",
    message: "Demande de complément envoyée — photo d'identité de mauvaise qualité",
    target: "2026-C-00211",
    severity: "warn",
  },
  {
    id: "e7",
    ts: "Hier · 14:08:00",
    actor: "S. Konaté",
    actorColor: "bg-rose-600",
    role: "Admin Central",
    ip: "10.42.18.2",
    action: "user",
    message: "Nouveau compte créé : Désiré Goré (admin-local Min. Construction)",
    severity: "info",
  },
  {
    id: "e8",
    ts: "Hier · 12:42:18",
    actor: "Pr. K. Adou",
    actorColor: "bg-purple-700",
    role: "Directeur Général",
    ip: "41.78.12.5",
    action: "login",
    message: "Connexion depuis une nouvelle adresse IP (réseau extérieur)",
    severity: "alert",
  },
  {
    id: "e9",
    ts: "Hier · 11:08:55",
    actor: "S. Konaté",
    actorColor: "bg-rose-600",
    role: "Admin Central",
    ip: "10.42.18.2",
    action: "export",
    message: "Export CSV — 1 284 dossiers actifs (reporting mensuel)",
    severity: "info",
  },
  {
    id: "e10",
    ts: "Lundi · 18:22:01",
    actor: "Système",
    actorColor: "bg-ink-700",
    role: "Job nocturne",
    ip: "—",
    action: "config",
    message: "Génération automatique des notifications J-90 sur 184 licences",
    severity: "info",
  },
];

const ACTION_META: Record<AuditAction, { label: string; icon: IconComponent; color: string }> = {
  login: { label: "Connexion", icon: Icons.User, color: "bg-ink-100 text-ink-700" },
  submit: { label: "Soumission", icon: Icons.Send, color: "bg-brand-100 text-brand-700" },
  instruct: { label: "Instruction", icon: Icons.ClipboardList, color: "bg-indigo-100 text-indigo-700" },
  validate: { label: "Validation", icon: Icons.ShieldCheck, color: "bg-violet-100 text-violet-700" },
  sign: { label: "Signature", icon: Icons.PenTool, color: "bg-purple-100 text-purple-700" },
  reject: { label: "Rejet/Complément", icon: Icons.AlertTriangle, color: "bg-amber-100 text-amber-700" },
  config: { label: "Configuration", icon: Icons.Settings, color: "bg-ink-100 text-ink-700" },
  user: { label: "Utilisateur", icon: Icons.Users, color: "bg-cyan-100 text-cyan-700" },
  export: { label: "Export", icon: Icons.Download, color: "bg-emerald-100 text-emerald-700" },
};

export default function AuditPage() {
  const [query, setQuery] = useState("");
  const [severity, setSeverity] = useState<"all" | Severity>("all");
  const [action, setAction] = useState<"all" | AuditAction>("all");

  const filtered = EVENTS.filter((e) => {
    if (severity !== "all" && e.severity !== severity) return false;
    if (action !== "all" && e.action !== action) return false;
    if (
      query &&
      !`${e.actor} ${e.message} ${e.target ?? ""}`
        .toLowerCase()
        .includes(query.toLowerCase())
    )
      return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Sécurité &amp; conformité"
        title="Journal d'audit"
        subtitle="Traçabilité complète de toutes les actions effectuées sur la plateforme — conservation 10 ans."
        actions={
          <>
            <Button variant="secondary" icon={Icons.Download}>
              Exporter le journal
            </Button>
            <Button variant="secondary" icon={Icons.ShieldCheck}>
              Vérifier l&apos;intégrité
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-4 gap-4">
        <KpiTile
          icon={Icons.Activity}
          label="Événements aujourd'hui"
          value="1 248"
          tone="brand"
        />
        <KpiTile
          icon={Icons.AlertTriangle}
          label="Alertes sécurité"
          value="3"
          tone="rose"
        />
        <KpiTile
          icon={Icons.User}
          label="Connexions actives"
          value="42"
          tone="emerald"
        />
        <KpiTile
          icon={Icons.ShieldCheck}
          label="Intégrité chaîne"
          value="100%"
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
              placeholder="Rechercher acteur, dossier, IP, action…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <select
            value={action}
            onChange={(e) =>
              setAction(e.target.value as "all" | AuditAction)
            }
            className="h-10 px-3 bg-white border border-ink-200 rounded-md text-sm text-ink-900"
          >
            <option value="all">Toutes les actions</option>
            {(Object.keys(ACTION_META) as AuditAction[]).map((k) => (
              <option key={k} value={k}>
                {ACTION_META[k].label}
              </option>
            ))}
          </select>
          <div className="flex items-center bg-ink-50 border border-ink-200 rounded-md p-0.5">
            {(["all", "info", "warn", "alert"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSeverity(s)}
                className={cx(
                  "h-8 px-3 rounded text-xs font-semibold transition-colors",
                  severity === s
                    ? "bg-ink-900 text-white"
                    : "text-ink-600 hover:text-ink-900",
                )}
              >
                {s === "all"
                  ? "Tous"
                  : s === "info"
                    ? "Info"
                    : s === "warn"
                      ? "Avertissements"
                      : "Alertes"}
              </button>
            ))}
          </div>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-ink-50/50 text-[11px] uppercase tracking-wider text-ink-500 font-medium">
            <tr>
              <th className="px-4 py-3 text-left w-44">Horodatage</th>
              <th className="px-4 py-3 text-left">Acteur</th>
              <th className="px-4 py-3 text-left">Action</th>
              <th className="px-4 py-3 text-left">Détail</th>
              <th className="px-4 py-3 text-left">IP</th>
              <th className="px-4 py-3 text-left">Niveau</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {filtered.map((e) => {
              const meta = ACTION_META[e.action];
              const Icon = meta.icon;
              return (
                <tr key={e.id} className="hover:bg-brand-50/30">
                  <td className="px-4 py-3 text-xs text-ink-500 tabular-nums whitespace-nowrap">
                    {e.ts}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Avatar
                        name={e.actor}
                        colorClass={e.actorColor}
                        size="sm"
                      />
                      <div>
                        <div className="text-xs font-semibold text-ink-900">
                          {e.actor}
                        </div>
                        <div className="text-[10px] text-ink-500">{e.role}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={cx(
                        "inline-flex items-center gap-1.5 rounded-md text-[11px] font-semibold px-2 py-0.5",
                        meta.color,
                      )}
                    >
                      <Icon size={11} /> {meta.label}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm text-ink-800">{e.message}</div>
                    {e.target && (
                      <div className="font-mono text-[11px] text-brand-700 mt-0.5">
                        {e.target}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-ink-500">
                    {e.ip}
                  </td>
                  <td className="px-4 py-3">
                    <SeverityBadge severity={e.severity} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="px-6 py-4 border-t border-ink-100 flex items-center justify-between text-xs text-ink-500">
          <div>
            Affichage de <strong className="text-ink-900">{filtered.length}</strong>{" "}
            événement{filtered.length > 1 ? "s" : ""} sur les 1 248
            d&apos;aujourd&apos;hui
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              className="h-7 px-2 rounded hover:bg-ink-100 text-ink-600"
            >
              <Icons.ChevronLeft size={14} />
            </button>
            <span className="px-2 font-medium text-ink-800">1 / 42</span>
            <button
              type="button"
              className="h-7 px-2 rounded hover:bg-ink-100 text-ink-600"
            >
              <Icons.ChevronRight size={14} />
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}

function SeverityBadge({ severity }: { severity: Severity }) {
  const map: Record<
    Severity,
    { label: string; className: string; dot: string }
  > = {
    info: {
      label: "Info",
      className: "bg-ink-100 text-ink-700",
      dot: "bg-ink-400",
    },
    warn: {
      label: "Avertissement",
      className: "bg-amber-100 text-amber-800",
      dot: "bg-amber-500",
    },
    alert: {
      label: "Alerte",
      className: "bg-rose-100 text-rose-700",
      dot: "bg-rose-500",
    },
  };
  const s = map[severity];
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium",
        s.className,
      )}
    >
      <span className={cx("h-1.5 w-1.5 rounded-full", s.dot)} />
      {s.label}
    </span>
  );
}

function KpiTile({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: IconComponent;
  label: string;
  value: string;
  tone: "brand" | "rose" | "emerald";
}) {
  const toneMap: Record<string, string> = {
    brand: "bg-brand-50 text-brand-700",
    rose: "bg-rose-50 text-rose-700",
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
