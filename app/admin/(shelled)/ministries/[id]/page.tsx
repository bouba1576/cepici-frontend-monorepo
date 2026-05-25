"use client";

import { useState } from "react";
import { useParams, notFound } from "next/navigation";
import {
  Card,
  PageHeader,
  Button,
  Avatar,
  Tabs,
  type Tab,
  Field,
  Input,
} from "@/components/ui";
import { Icons, type IconComponent } from "@/components/icons";
import { cx } from "@/lib/cx";
import { MINISTRIES, type ApiKey, type Ministry } from "@/lib/ministries-data";

export default function MinistryDetailPage() {
  const params = useParams<{ id: string }>();
  const ministry = MINISTRIES.find((m) => m.id === params.id);

  if (!ministry) {
    notFound();
  }

  const [tab, setTab] = useState("overview");

  const tabs: Tab[] = [
    { id: "overview", label: "Vue d'ensemble" },
    { id: "users", label: "Agents", count: ministry.agentsCount },
    { id: "api-keys", label: "Clés API", count: ministry.apiKeys.length },
    { id: "activity", label: "Activité" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb={[
          { label: "Ministères", href: "/admin/ministries" },
          { label: ministry.name },
        ]}
        title={ministry.name}
        subtitle={`${ministry.sector} · Connecté depuis le ${formatDate(ministry.createdAt)}`}
        eyebrow={`Ministère ${ministry.code}`}
        actions={
          <>
            <Button variant="secondary" icon={Icons.Settings}>
              Paramètres
            </Button>
            <Button variant="danger" icon={Icons.AlertTriangle}>
              Suspendre l&apos;accès
            </Button>
          </>
        }
      />

      {/* Hero card */}
      <Card className="overflow-hidden">
        <div
          className={cx(
            "h-28 bg-gradient-to-br relative",
            ministry.gradient,
          )}
        >
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }} />
        </div>
        <div className="p-6 flex items-start gap-6 -mt-12">
          <div
            className={cx(
              "h-24 w-24 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white text-2xl font-bold ring-4 ring-white flex-shrink-0",
              ministry.gradient,
            )}
          >
            {ministry.code}
          </div>
          <div className="flex-1 mt-12 grid md:grid-cols-4 gap-4">
            <Stat
              icon={Icons.Users}
              label="Agents habilités"
              value={ministry.agentsCount}
            />
            <Stat
              icon={Icons.Microscope}
              label="Inspecteurs"
              value={ministry.inspectorsCount}
            />
            <Stat
              icon={Icons.FileText}
              label="Dossiers en cours"
              value={ministry.inflightDossiers}
            />
            <Stat
              icon={Icons.Lock}
              label="Clés API actives"
              value={
                ministry.apiKeys.filter((k) => k.status === "active").length
              }
            />
          </div>
        </div>
      </Card>

      <Tabs tabs={tabs} current={tab} onChange={setTab} />

      <div className="fade-up" key={tab}>
        {tab === "overview" && <OverviewTab ministry={ministry} />}
        {tab === "users" && <UsersTab ministry={ministry} />}
        {tab === "api-keys" && <ApiKeysTab ministry={ministry} />}
        {tab === "activity" && <ActivityTab ministry={ministry} />}
      </div>
    </div>
  );
}

// ─── Overview tab ─────────────────────────────────────────────────────────

function OverviewTab({ ministry }: { ministry: Ministry }) {
  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <Card className="p-6">
          <h3 className="font-semibold text-ink-900 mb-4">
            Administrateur local
          </h3>
          <div className="flex items-center gap-4">
            <div
              className={cx(
                "h-14 w-14 rounded-xl bg-gradient-to-br text-white flex items-center justify-center text-sm font-bold flex-shrink-0",
                ministry.gradient,
              )}
            >
              {ministry.adminName
                .split(" ")
                .map((s) => s[0])
                .slice(0, 2)
                .join("")}
            </div>
            <div className="flex-1">
              <div className="font-semibold text-ink-900">
                {ministry.adminName}
              </div>
              <div className="text-sm text-ink-500 font-mono">
                {ministry.adminEmail}
              </div>
              <div className="mt-2 flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1 text-emerald-700 text-xs font-medium bg-emerald-50 px-2 py-0.5 rounded">
                  <Icons.ShieldCheck size={11} /> 2FA actif
                </span>
                <span className="inline-flex items-center gap-1 text-ink-600 text-xs font-medium bg-ink-100 px-2 py-0.5 rounded">
                  <Icons.Users size={11} /> Admin local
                </span>
              </div>
            </div>
            <Button size="sm" variant="secondary" icon={Icons.Edit}>
              Modifier
            </Button>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold text-ink-900 mb-4">
            Configuration du ministère
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Nom officiel">
              <Input defaultValue={ministry.name} />
            </Field>
            <Field label="Code court">
              <Input defaultValue={ministry.code} className="font-mono" />
            </Field>
            <Field label="Secteur d'activité" className="md:col-span-2">
              <Input defaultValue={ministry.sector} />
            </Field>
            <Field label="Email institutionnel">
              <Input defaultValue={`contact@${ministry.id}.gov.ci`} />
            </Field>
            <Field label="Téléphone du standard">
              <Input defaultValue="+225 27 20 21 00 00" />
            </Field>
          </div>
          <div className="mt-5 pt-5 border-t border-ink-100 flex justify-end gap-2">
            <Button variant="ghost">Annuler</Button>
            <Button icon={Icons.Check}>Enregistrer</Button>
          </div>
        </Card>
      </div>

      <aside className="space-y-4">
        <Card className="p-5 bg-gradient-to-br from-brand-50 to-white">
          <div className="text-[11px] uppercase tracking-widest text-brand-700 font-bold mb-2">
            Onboarding
          </div>
          <h4 className="font-bold text-ink-900">État de la configuration</h4>
          <div className="mt-3 space-y-2 text-sm">
            <CheckRow done label="Convention signée" />
            <CheckRow done label="Administrateur désigné" />
            <CheckRow done label="Clés API émises" />
            <CheckRow
              done={ministry.status === "active"}
              label="Workflow déployé en production"
            />
            <CheckRow done={ministry.status === "active"} label="2FA activé sur tous les agents" />
          </div>
        </Card>

        <Card className="p-5">
          <div className="text-[11px] uppercase tracking-widest text-ink-500 font-semibold mb-3">
            Contact CEPICI référent
          </div>
          <div className="flex items-center gap-3">
            <Avatar
              name="S. Konaté"
              colorClass="bg-rose-600"
              size="sm"
            />
            <div>
              <div className="text-sm font-semibold text-ink-900">
                S. Konaté
              </div>
              <div className="text-[11px] text-ink-500">
                Admin Central CEPICI
              </div>
            </div>
          </div>
          <Button
            size="sm"
            variant="secondary"
            icon={Icons.Mail}
            className="w-full mt-4"
          >
            Contacter
          </Button>
        </Card>
      </aside>
    </div>
  );
}

function CheckRow({ done, label }: { done: boolean; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <div
        className={cx(
          "h-4 w-4 rounded-full flex items-center justify-center flex-shrink-0",
          done ? "bg-emerald-500 text-white" : "border-2 border-ink-300",
        )}
      >
        {done && <Icons.Check size={10} />}
      </div>
      <span className={cx("text-xs", done ? "text-ink-800" : "text-ink-500")}>
        {label}
      </span>
    </div>
  );
}

// ─── Users tab ────────────────────────────────────────────────────────────

const MINISTRY_USERS = [
  {
    name: "Kouassi Yao",
    email: "k.yao@sante.gov.ci",
    role: "Inspecteur",
    twoFa: true,
    lastSeen: "Il y a 5 min",
    inspections: 14,
  },
  {
    name: "Nadia Touré",
    email: "n.toure@sante.gov.ci",
    role: "Inspecteur",
    twoFa: true,
    lastSeen: "Il y a 30 min",
    inspections: 11,
  },
  {
    name: "Henri Béhi",
    email: "h.behi@sante.gov.ci",
    role: "Président commission",
    twoFa: false,
    lastSeen: "Il y a 3 j",
    inspections: 0,
  },
  {
    name: "Fanta Coulibaly",
    email: "f.coulibaly@sante.gov.ci",
    role: "Secrétaire commission",
    twoFa: true,
    lastSeen: "Hier",
    inspections: 0,
  },
  {
    name: "Yvette Kouamé",
    email: "y.kouame@sante.gov.ci",
    role: "Membre commission",
    twoFa: true,
    lastSeen: "Il y a 2 j",
    inspections: 0,
  },
];

function UsersTab({ ministry }: { ministry: Ministry }) {
  return (
    <Card className="overflow-hidden">
      <div className="px-6 py-4 border-b border-ink-100 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-ink-900">
            Agents habilités — {ministry.code}
          </h3>
          <p className="text-xs text-ink-500 mt-0.5">
            {ministry.agentsCount} agents · 2FA recommandé pour tous
          </p>
        </div>
        <Button icon={Icons.Plus}>Habiliter un agent</Button>
      </div>
      <table className="w-full text-sm">
        <thead className="bg-ink-50/50 text-[11px] uppercase tracking-wider text-ink-500 font-medium">
          <tr>
            <th className="px-6 py-3 text-left">Agent</th>
            <th className="px-4 py-3 text-left">Rôle</th>
            <th className="px-4 py-3 text-right">Activité (mois)</th>
            <th className="px-4 py-3 text-left">Sécurité</th>
            <th className="px-4 py-3 text-left">Dernière connexion</th>
            <th className="px-4 py-3 text-right" />
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-100">
          {MINISTRY_USERS.map((u) => (
            <tr key={u.email} className="hover:bg-ink-50/30">
              <td className="px-6 py-3 flex items-center gap-3">
                <Avatar
                  name={u.name}
                  colorClass={
                    u.role.includes("Inspecteur")
                      ? "bg-cyan-600"
                      : u.role.includes("Président")
                        ? "bg-teal-700"
                        : "bg-teal-600"
                  }
                />
                <div>
                  <div className="font-medium text-ink-900">{u.name}</div>
                  <div className="text-[11px] text-ink-500 font-mono">
                    {u.email}
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 text-ink-700">{u.role}</td>
              <td className="px-4 py-3 text-right tabular-nums">
                {u.role === "Inspecteur" ? (
                  <span className="font-semibold text-ink-800">
                    {u.inspections} insp.
                  </span>
                ) : (
                  <span className="text-ink-400">—</span>
                )}
              </td>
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
              <td className="px-4 py-3 text-ink-500 text-xs">{u.lastSeen}</td>
              <td className="px-4 py-3 text-right">
                <button
                  type="button"
                  className="h-7 w-7 rounded-md hover:bg-ink-100 text-ink-500"
                >
                  <Icons.Edit size={13} className="mx-auto" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

// ─── API keys tab ─────────────────────────────────────────────────────────

function ApiKeysTab({ ministry }: { ministry: Ministry }) {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border-2 border-amber-200 bg-amber-50/40 p-4 flex items-start gap-3">
        <Icons.ShieldAlert
          size={18}
          className="text-amber-700 mt-0.5 flex-shrink-0"
        />
        <div className="flex-1">
          <h4 className="font-semibold text-amber-900 text-sm">
            Sécurité des clés API
          </h4>
          <p className="text-xs text-amber-900 mt-1 leading-relaxed">
            Les clés secrètes ne sont visibles qu&apos;à la création. Le CEPICI
            recommande une rotation annuelle minimale. Toute compromission doit
            être signalée à <strong>sec@cepici.ci</strong> dans les 24 heures
            (loi 2013-450).
          </p>
        </div>
        <Button
          size="sm"
          className="flex-shrink-0"
          icon={Icons.Plus}
        >
          Générer une nouvelle clé
        </Button>
      </div>

      <div className="space-y-4">
        {ministry.apiKeys.map((k) => (
          <ApiKeyCard key={k.id} apiKey={k} />
        ))}
      </div>
    </div>
  );
}

function ApiKeyCard({ apiKey: k }: { apiKey: ApiKey }) {
  const [reveal, setReveal] = useState(false);
  const isExpiringSoon =
    k.expiresAt &&
    new Date(k.expiresAt).getTime() - Date.now() < 90 * 24 * 60 * 60 * 1000;

  return (
    <Card className="overflow-hidden">
      <div
        className={cx(
          "px-5 py-3 border-b flex items-center justify-between",
          k.environment === "production"
            ? "bg-rose-50/60 border-rose-200"
            : "bg-ink-50/60 border-ink-100",
        )}
      >
        <div className="flex items-center gap-3">
          <div
            className={cx(
              "h-8 w-8 rounded-md flex items-center justify-center",
              k.environment === "production"
                ? "bg-rose-600 text-white"
                : "bg-ink-700 text-white",
            )}
          >
            <Icons.Lock size={14} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-ink-900 text-sm">
                {k.label}
              </span>
              <span
                className={cx(
                  "text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded",
                  k.environment === "production"
                    ? "bg-rose-100 text-rose-700"
                    : "bg-ink-200 text-ink-700",
                )}
              >
                {k.environment}
              </span>
              {k.status === "active" ? (
                <span className="inline-flex items-center gap-1 text-emerald-700 text-[11px] font-semibold">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />{" "}
                  Active
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-ink-500 text-[11px] font-semibold">
                  <span className="h-1.5 w-1.5 rounded-full bg-ink-400" />{" "}
                  Révoquée
                </span>
              )}
              {isExpiringSoon && (
                <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded inline-flex items-center gap-0.5">
                  <Icons.AlertTriangle size={9} /> Expire bientôt
                </span>
              )}
            </div>
            <div className="text-[11px] text-ink-500 font-mono mt-0.5">
              {k.id}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button size="sm" variant="ghost" icon={Icons.RefreshCw}>
            Rotation
          </Button>
          <Button size="sm" variant="ghost" icon={Icons.XCircle}>
            Révoquer
          </Button>
        </div>
      </div>

      <div className="p-5 space-y-4">
        <div>
          <div className="text-[11px] uppercase tracking-widest text-ink-500 font-semibold mb-1.5">
            Clé publique
          </div>
          <div className="flex items-center gap-2">
            <code className="flex-1 font-mono text-xs bg-ink-50 border border-ink-200 rounded-md px-3 py-2 text-ink-800 truncate">
              {k.publicKey}
            </code>
            <button
              type="button"
              className="h-9 px-3 rounded-md text-xs font-semibold bg-white border border-ink-200 hover:bg-ink-50 inline-flex items-center gap-1.5"
            >
              <Icons.Edit size={12} /> Copier
            </button>
          </div>
        </div>

        <div>
          <div className="text-[11px] uppercase tracking-widest text-ink-500 font-semibold mb-1.5">
            Clé secrète
          </div>
          <div className="flex items-center gap-2">
            <code className="flex-1 font-mono text-xs bg-ink-900 text-lime-300 rounded-md px-3 py-2 truncate">
              {reveal
                ? `sk_${k.environment === "production" ? "live" : "test"}_${k.id.split("_")[1].toUpperCase()}_a8f43c2e9b1d7f6e8c4a`
                : k.secretMask}
            </code>
            <button
              type="button"
              onClick={() => setReveal(!reveal)}
              className="h-9 px-3 rounded-md text-xs font-semibold bg-white border border-ink-200 hover:bg-ink-50 inline-flex items-center gap-1.5"
            >
              <Icons.Eye size={12} /> {reveal ? "Masquer" : "Révéler"}
            </button>
          </div>
          <div className="mt-1.5 text-[11px] text-ink-500">
            La clé secrète n&apos;est visible qu&apos;à la création. Stockez-la
            de manière sécurisée (gestionnaire de secrets, variable
            d&apos;environnement).
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 pt-3 border-t border-ink-100">
          <Field label="Créée le">
            <div className="text-sm font-medium text-ink-900 tabular-nums">
              {formatDate(k.createdAt)}
            </div>
          </Field>
          <Field label="Dernière rotation">
            <div className="text-sm font-medium text-ink-900 tabular-nums">
              {formatDate(k.lastRotated)}
            </div>
          </Field>
          <Field label="Expiration">
            <div
              className={cx(
                "text-sm font-medium tabular-nums",
                isExpiringSoon ? "text-amber-700" : "text-ink-900",
              )}
            >
              {k.expiresAt ? formatDate(k.expiresAt) : "—"}
            </div>
          </Field>
        </div>

        <div className="pt-3 border-t border-ink-100">
          <div className="text-[11px] uppercase tracking-widest text-ink-500 font-semibold mb-2">
            Scopes ({k.scopes.length})
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            {k.scopes.map((s) => (
              <span
                key={s}
                className="font-mono text-[11px] bg-brand-50 text-brand-700 border border-brand-100 rounded-md px-2 py-0.5"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}

// ─── Activity tab ─────────────────────────────────────────────────────────

function ActivityTab({ ministry }: { ministry: Ministry }) {
  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-2 p-6">
        <h3 className="font-semibold text-ink-900 mb-4">
          Volume d&apos;activité — 12 derniers mois
        </h3>
        <div className="flex items-end justify-between gap-2 h-48">
          {[
            32, 41, 38, 52, 58, 64, 72, 68, 81, 92, 88, 96,
          ].map((v, i) => {
            const max = 100;
            const pct = (v / max) * 100;
            return (
              <div
                key={i}
                className="flex-1 flex flex-col items-center gap-1.5"
              >
                <div
                  className={cx(
                    "w-full rounded-t bg-gradient-to-t",
                    ministry.gradient,
                  )}
                  style={{ height: `${pct}%`, minHeight: 4 }}
                />
                <div className="text-[10px] text-ink-500 tabular-nums">
                  {v}
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-2 grid grid-cols-12 gap-2 text-[10px] text-ink-400 text-center">
          {["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"].map(
            (m) => (
              <div key={m}>{m}</div>
            ),
          )}
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="font-semibold text-ink-900 mb-4">Performance</h3>
        <div className="space-y-4">
          <Metric label="Délai moyen d'instruction" value="32 j" trend="−4j" />
          <Metric label="Taux d'approbation" value="81%" trend="+3pts" />
          <Metric label="SLA respecté" value="84%" trend="−1pt" />
          <Metric
            label="Réclamations ouvertes"
            value="2"
            trend="−1"
          />
        </div>
      </Card>
    </div>
  );
}

function Metric({
  label,
  value,
  trend,
}: {
  label: string;
  value: string;
  trend: string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs text-ink-600">{label}</span>
        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
          {trend}
        </span>
      </div>
      <div className="text-2xl font-bold text-ink-900 tabular-nums">
        {value}
      </div>
    </div>
  );
}

// ─── Helpers ──────────────────────────────────────────────────────────────

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: IconComponent;
  label: string;
  value: number;
}) {
  return (
    <div className="bg-white rounded-lg border border-ink-200 p-3 flex items-center gap-2">
      <div className="h-9 w-9 rounded-md bg-brand-50 text-brand-700 flex items-center justify-center">
        <Icon size={15} />
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-widest text-ink-500 font-semibold">
          {label}
        </div>
        <div className="text-lg font-bold text-ink-900 tabular-nums leading-none">
          {value}
        </div>
      </div>
    </div>
  );
}
