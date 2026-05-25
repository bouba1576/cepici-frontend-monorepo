"use client";

import Link from "next/link";
import {
  Card,
  PageHeader,
  Button,
  CategoryPill,
} from "@/components/ui";
import { Icons, type IconComponent } from "@/components/icons";
import { cx } from "@/lib/cx";
import {
  LICENCE_CATALOG,
  LICENCE_CATEGORIES,
  type CategoryKey,
} from "@/lib/mock-data";

const CATEGORY_TONE: Record<
  (typeof LICENCE_CATEGORIES)[CategoryKey]["color"],
  string
> = {
  emerald: "border-emerald-300 bg-emerald-50",
  indigo: "border-indigo-300 bg-indigo-50",
  amber: "border-amber-300 bg-amber-50",
  orange: "border-orange-300 bg-orange-50",
  rose: "border-rose-300 bg-rose-50",
  fuchsia: "border-fuchsia-300 bg-fuchsia-50",
};

const CATEGORY_TEXT: Record<
  (typeof LICENCE_CATEGORIES)[CategoryKey]["color"],
  string
> = {
  emerald: "text-emerald-700",
  indigo: "text-indigo-700",
  amber: "text-amber-700",
  orange: "text-orange-700",
  rose: "text-rose-700",
  fuchsia: "text-fuchsia-700",
};

export default function CategoriesPage() {
  const categories = Object.entries(LICENCE_CATEGORIES) as [
    CategoryKey,
    (typeof LICENCE_CATEGORIES)[CategoryKey],
  ][];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Configuration · Référentiel"
        title="Catégories de licences"
        subtitle="6 catégories réglementaires définies par le CEPICI. Chaque catégorie centralise un workflow, un modèle de formulaire (demande &amp; renouvellement), une liste de pièces par défaut et un texte légal type — hérités par les licences correspondantes."
        actions={
          <Button variant="secondary" icon={Icons.Eye}>
            Matrice de couverture
          </Button>
        }
      />

      <div className="grid grid-cols-4 gap-4">
        <KpiTile
          label="Catégories définies"
          value={`${categories.length}`}
          sub="A → D-Risk"
          tone="brand"
        />
        <KpiTile
          label="Licences référencées"
          value={`${LICENCE_CATALOG.length * 32}`}
          sub="toutes catégories"
          tone="ink"
        />
        <KpiTile
          label="Configs complètes"
          value="5 / 6"
          sub="100% complétées"
          tone="emerald"
        />
        <KpiTile
          label="À finaliser"
          value="1"
          sub="D-Risk · workflow"
          tone="amber"
        />
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {categories.map(([key, c]) => {
          const licencesCount = LICENCE_CATALOG.filter(
            (l) => l.category === key,
          ).length;
          const completeness = completenessFor(key);

          return (
            <Link
              key={key}
              href={`/admin/categories/${encodeURIComponent(key)}`}
              className="group bg-white rounded-xl border border-ink-200 overflow-hidden hover:border-brand-300 hover:shadow-card transition-all"
            >
              {/* Header gradient */}
              <div
                className={cx(
                  "h-2 border-b",
                  CATEGORY_TONE[c.color].split(" ")[0],
                )}
                style={{
                  background: `linear-gradient(to right, var(--color-${c.color}-300), var(--color-${c.color}-500))`,
                }}
              />

              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <CategoryPill cat={key} size="md" />
                    <h3 className="mt-2 font-bold text-ink-900 text-base leading-tight">
                      {c.label}
                    </h3>
                    <p className="text-xs text-ink-500 mt-0.5">{c.subtitle}</p>
                  </div>
                  <div
                    className={cx(
                      "text-3xl font-bold tabular-nums leading-none",
                      CATEGORY_TEXT[c.color],
                    )}
                  >
                    {key}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <Stat
                    label="Licences"
                    value={`${licencesCount * 8}`}
                  />
                  <Stat label="Étapes workflow" value={`${c.steps}`} />
                </div>

                {/* Config checklist */}
                <div className="space-y-1.5 pt-3 border-t border-ink-100">
                  <div className="text-[10px] uppercase tracking-widest text-ink-500 font-bold mb-1.5">
                    Configurations
                  </div>
                  <ConfigRow
                    icon={Icons.Workflow}
                    label="Workflow"
                    status={completeness.workflow}
                  />
                  <ConfigRow
                    icon={Icons.FileText}
                    label="Formulaire de demande"
                    status={completeness.formDemande}
                  />
                  <ConfigRow
                    icon={Icons.RefreshCw}
                    label="Formulaire de renouvellement"
                    status={completeness.formRenouvellement}
                  />
                  <ConfigRow
                    icon={Icons.Paperclip}
                    label="Pièces requises par défaut"
                    status={completeness.pieces}
                  />
                  <ConfigRow
                    icon={Icons.ScrollText}
                    label="Texte légal type"
                    status={completeness.legal}
                  />
                </div>

                <div className="mt-4 pt-3 border-t border-ink-100 flex items-center justify-between">
                  <span className="text-[11px] text-ink-500">
                    {countComplete(completeness)} / 5 complétées
                  </span>
                  <div className="text-xs text-brand-700 font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Configurer <Icons.ArrowRight size={11} />
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

type ConfigStatus = "complete" | "partial" | "missing";

function completenessFor(key: CategoryKey): {
  workflow: ConfigStatus;
  formDemande: ConfigStatus;
  formRenouvellement: ConfigStatus;
  pieces: ConfigStatus;
  legal: ConfigStatus;
} {
  // Mock: D-Risk has incomplete workflow, others are complete.
  if (key === "D-Risk") {
    return {
      workflow: "partial",
      formDemande: "complete",
      formRenouvellement: "complete",
      pieces: "complete",
      legal: "complete",
    };
  }
  return {
    workflow: "complete",
    formDemande: "complete",
    formRenouvellement: "complete",
    pieces: "complete",
    legal: "complete",
  };
}

function countComplete(c: ReturnType<typeof completenessFor>): number {
  return Object.values(c).filter((s) => s === "complete").length;
}

function ConfigRow({
  icon: Icon,
  label,
  status,
}: {
  icon: IconComponent;
  label: string;
  status: ConfigStatus;
}) {
  return (
    <div className="flex items-center justify-between gap-2 text-xs">
      <div className="flex items-center gap-2 min-w-0">
        <Icon size={12} className="text-ink-400 flex-shrink-0" />
        <span className="text-ink-700 truncate">{label}</span>
      </div>
      <StatusBadge status={status} />
    </div>
  );
}

function StatusBadge({ status }: { status: ConfigStatus }) {
  const map: Record<
    ConfigStatus,
    { label: string; className: string; icon: IconComponent }
  > = {
    complete: {
      label: "OK",
      className: "bg-emerald-50 text-emerald-700",
      icon: Icons.Check,
    },
    partial: {
      label: "Partielle",
      className: "bg-amber-50 text-amber-700",
      icon: Icons.AlertTriangle,
    },
    missing: {
      label: "Manquante",
      className: "bg-rose-50 text-rose-700",
      icon: Icons.X,
    },
  };
  const s = map[status];
  const Icon = s.icon;
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded flex-shrink-0",
        s.className,
      )}
    >
      <Icon size={9} />
      {s.label}
    </span>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-ink-50/40 px-2 py-1.5">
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
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: string;
  sub: string;
  tone: "brand" | "ink" | "emerald" | "amber";
}) {
  const toneMap: Record<string, string> = {
    brand: "text-brand-700",
    ink: "text-ink-700",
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
