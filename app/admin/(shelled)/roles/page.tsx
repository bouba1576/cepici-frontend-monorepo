"use client";

import { useState } from "react";
import {
  Card,
  PageHeader,
  Button,
  Input,
} from "@/components/ui";
import { Icons, type IconComponent } from "@/components/icons";
import { cx } from "@/lib/cx";
import {
  ROLE_DEFINITIONS,
  type RoleDefinition,
  type Permission,
} from "@/lib/ministries-data";

const PORTAL_LABEL: Record<RoleDefinition["portal"], string> = {
  public: "Investisseur",
  admin: "Back-office CEPICI",
  ministry: "Ministère partenaire",
};

const PORTAL_STYLE: Record<RoleDefinition["portal"], string> = {
  public: "bg-brand-50 text-brand-700 border-brand-200",
  admin: "bg-ink-100 text-ink-700 border-ink-200",
  ministry: "bg-teal-50 text-teal-700 border-teal-200",
};

const SCOPE_LABEL: Record<RoleDefinition["scope"], string> = {
  global: "Plateforme entière",
  ministry: "Un ministère",
  service: "Un service",
  personal: "Compte personnel",
};

export default function RolesPage() {
  const [query, setQuery] = useState("");
  const [portalFilter, setPortalFilter] = useState<
    "all" | RoleDefinition["portal"]
  >("all");
  const [selected, setSelected] = useState<RoleDefinition>(
    ROLE_DEFINITIONS[1], // instructeur par défaut
  );

  const filtered = ROLE_DEFINITIONS.filter((r) => {
    if (portalFilter !== "all" && r.portal !== portalFilter) return false;
    if (
      query &&
      !`${r.label} ${r.description} ${r.key}`
        .toLowerCase()
        .includes(query.toLowerCase())
    )
      return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Sécurité · IAM"
        title="Rôles &amp; permissions"
        subtitle="10 rôles métier définis dans le PRD. Permissions héritées du référentiel IAM Keycloak."
        actions={
          <>
            <Button variant="secondary" icon={Icons.Download}>
              Exporter la matrice
            </Button>
            <Button icon={Icons.Plus}>Nouveau rôle</Button>
          </>
        }
      />

      <div className="grid grid-cols-4 gap-4">
        <KpiTile
          label="Rôles définis"
          value={`${ROLE_DEFINITIONS.length}`}
          sub="tous systèmes"
          tone="brand"
        />
        <KpiTile
          label="Rôles publics"
          value={`${ROLE_DEFINITIONS.filter((r) => r.portal === "public").length}`}
          sub="portail investisseur"
          tone="brand"
        />
        <KpiTile
          label="Rôles CEPICI"
          value={`${ROLE_DEFINITIONS.filter((r) => r.portal === "admin").length}`}
          sub="back-office"
          tone="ink"
        />
        <KpiTile
          label="Rôles ministère"
          value={`${ROLE_DEFINITIONS.filter((r) => r.portal === "ministry").length}`}
          sub="administrations partenaires"
          tone="teal"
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
              placeholder="Rechercher un rôle…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="flex items-center bg-ink-50 border border-ink-200 rounded-md p-0.5">
            {(["all", "public", "admin", "ministry"] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPortalFilter(p)}
                className={cx(
                  "h-8 px-3 rounded text-xs font-semibold transition-colors",
                  portalFilter === p
                    ? "bg-ink-900 text-white"
                    : "text-ink-600 hover:text-ink-900",
                )}
              >
                {p === "all"
                  ? "Tous"
                  : p === "public"
                    ? "Public"
                    : p === "admin"
                      ? "CEPICI"
                      : "Ministère"}
              </button>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 overflow-hidden">
          <div className="px-4 py-3 border-b border-ink-100 flex items-center justify-between">
            <h3 className="font-semibold text-ink-900 text-sm">
              Rôles ({filtered.length})
            </h3>
          </div>
          <div className="divide-y divide-ink-100 max-h-[600px] overflow-y-auto">
            {filtered.map((r) => (
              <button
                key={r.key}
                type="button"
                onClick={() => setSelected(r)}
                className={cx(
                  "w-full text-left px-4 py-3.5 hover:bg-brand-50/30",
                  selected.key === r.key &&
                    "bg-brand-50/60 border-l-4 border-brand-600",
                )}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className={cx(
                      "text-[10px] font-bold uppercase tracking-wider border px-1.5 py-0.5 rounded",
                      PORTAL_STYLE[r.portal],
                    )}
                  >
                    {r.portal === "public"
                      ? "PUB"
                      : r.portal === "admin"
                        ? "ADM"
                        : "MIN"}
                  </span>
                  {r.systemRole && (
                    <span className="text-[10px] font-semibold text-ink-400 inline-flex items-center gap-0.5">
                      <Icons.Lock size={9} /> Système
                    </span>
                  )}
                </div>
                <div className="text-sm font-semibold text-ink-900">
                  {r.label}
                </div>
                <div className="text-[11px] text-ink-500 truncate mt-0.5 font-mono">
                  {r.key}
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px]">
                  <span className="text-ink-500 inline-flex items-center gap-1">
                    <Icons.Users size={11} /> {r.usersCount.toLocaleString("fr-FR")}{" "}
                    util.
                  </span>
                  <span className="text-ink-500">
                    {r.permissions.length} perm.
                  </span>
                </div>
              </button>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-2 p-7">
          <RoleDetail role={selected} />
        </Card>
      </div>
    </div>
  );
}

function RoleDetail({ role }: { role: RoleDefinition }) {
  return (
    <>
      <div className="flex items-start justify-between gap-4 mb-5">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span
              className={cx(
                "text-[10px] font-bold uppercase tracking-wider border px-1.5 py-0.5 rounded",
                PORTAL_STYLE[role.portal],
              )}
            >
              {PORTAL_LABEL[role.portal]}
            </span>
            {role.systemRole && (
              <span className="text-[10px] font-semibold text-ink-500 inline-flex items-center gap-0.5 bg-ink-100 px-1.5 py-0.5 rounded">
                <Icons.Lock size={9} /> Rôle système
              </span>
            )}
          </div>
          <h2 className="text-2xl font-bold text-ink-900">{role.label}</h2>
          <div className="text-xs text-ink-500 font-mono mt-1">{role.key}</div>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="secondary" icon={Icons.Users}>
            {role.usersCount.toLocaleString("fr-FR")} utilisateurs
          </Button>
          <Button
            size="sm"
            icon={Icons.Edit}
            disabled={role.systemRole}
          >
            Éditer
          </Button>
        </div>
      </div>

      <div className="rounded-xl bg-ink-50/60 border border-ink-200 p-5 mb-6">
        <p className="text-sm text-ink-700 leading-relaxed">
          {role.description}
        </p>
        <div className="mt-4 grid md:grid-cols-3 gap-4 text-sm">
          <Info label="Portail" value={PORTAL_LABEL[role.portal]} />
          <Info label="Scope d'application" value={SCOPE_LABEL[role.scope]} />
          <Info
            label="Permissions"
            value={`${role.permissions.length} actions`}
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-ink-900 text-sm uppercase tracking-wider">
            Permissions accordées
          </h3>
          <button
            type="button"
            className="text-xs text-brand-700 hover:underline inline-flex items-center gap-1"
          >
            <Icons.Eye size={12} /> Voir la matrice complète
          </button>
        </div>
        <div className="grid md:grid-cols-2 gap-2">
          {role.permissions.map((p) => (
            <PermissionRow key={p} permission={p} />
          ))}
        </div>
      </div>
    </>
  );
}

const PERMISSION_LABELS: Record<Permission, { label: string; icon: IconComponent }> = {
  "dossier.read": { label: "Consulter les dossiers", icon: Icons.Eye },
  "dossier.instruct": { label: "Instruire un dossier", icon: Icons.ClipboardList },
  "dossier.validate": { label: "Valider un dossier", icon: Icons.ShieldCheck },
  "dossier.sign": { label: "Signer une licence", icon: Icons.PenTool },
  "dossier.reject": { label: "Rejeter / renvoyer", icon: Icons.XCircle },
  "dossier.assign": { label: "Réassigner FIFO", icon: Icons.ArrowUpDown },
  "inspection.create": { label: "Créer une inspection", icon: Icons.Microscope },
  "inspection.report": { label: "Rédiger rapport d'inspection", icon: Icons.FileText },
  "commission.convoke": { label: "Convoquer une commission", icon: Icons.Calendar },
  "commission.vote": { label: "Voter en commission", icon: Icons.Users },
  "commission.sign-pv": { label: "Signer un PV", icon: Icons.PenTool },
  "referentiel.read": { label: "Consulter le référentiel", icon: Icons.Layers },
  "referentiel.write": { label: "Modifier le référentiel", icon: Icons.Edit },
  "workflow.read": { label: "Consulter les workflows", icon: Icons.Workflow },
  "workflow.write": { label: "Éditer les workflows", icon: Icons.Edit },
  "users.read": { label: "Consulter les utilisateurs", icon: Icons.Users },
  "users.write": { label: "Gérer les utilisateurs", icon: Icons.Users },
  "ministry.read": { label: "Consulter les ministères", icon: Icons.Building },
  "ministry.write": { label: "Gérer les ministères", icon: Icons.Building },
  "api-keys.manage": { label: "Gérer les clés API", icon: Icons.Lock },
  "audit.read": { label: "Consulter le journal d'audit", icon: Icons.ScrollText },
  "reports.read": { label: "Consulter les rapports", icon: Icons.BarChart },
  "reports.export": { label: "Exporter les rapports", icon: Icons.Download },
};

function PermissionRow({ permission }: { permission: Permission }) {
  const meta = PERMISSION_LABELS[permission];
  const Icon = meta.icon;
  return (
    <div className="flex items-center gap-2.5 p-2.5 rounded-md border border-ink-200 bg-white">
      <div className="h-7 w-7 rounded-md bg-emerald-50 text-emerald-700 flex items-center justify-center flex-shrink-0">
        <Icon size={13} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-ink-800 truncate">
          {meta.label}
        </div>
        <div className="text-[10px] text-ink-500 font-mono">{permission}</div>
      </div>
      <Icons.Check size={12} className="text-emerald-600 flex-shrink-0" />
    </div>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <div className="text-[11px] text-ink-500 uppercase tracking-wider font-semibold">
        {label}
      </div>
      <div className="text-ink-900 font-medium mt-0.5 text-sm">{value}</div>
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
  tone: "brand" | "ink" | "teal";
}) {
  const toneMap: Record<string, string> = {
    brand: "text-brand-700",
    ink: "text-ink-700",
    teal: "text-teal-700",
  };
  return (
    <Card className="p-5">
      <div className="text-xs text-ink-500 font-medium">{label}</div>
      <div
        className={cx("mt-2 text-3xl font-bold tabular-nums", toneMap[tone])}
      >
        {value}
      </div>
      <div className="text-[11px] text-ink-500 mt-0.5">{sub}</div>
    </Card>
  );
}
