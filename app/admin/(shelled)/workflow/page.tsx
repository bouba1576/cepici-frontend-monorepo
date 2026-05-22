"use client";

import { useState } from "react";
import { Card, PageHeader, Button, CategoryPill } from "@/components/ui";
import { Icons, type IconComponent } from "@/components/icons";
import { cx } from "@/lib/cx";
import {
  WORKFLOW_D_SYS,
  LICENCE_CATEGORIES,
  type CategoryKey,
} from "@/lib/mock-data";

const TYPE_LABEL: Record<string, string> = {
  start: "Démarrage",
  auto: "Automatique",
  task: "Tâche manuelle",
  end: "Finalisation",
};

const TYPE_COLOR: Record<string, { bg: string; text: string; icon: IconComponent }> = {
  start: { bg: "bg-brand-100", text: "text-brand-700", icon: Icons.Send },
  auto: { bg: "bg-ink-100", text: "text-ink-700", icon: Icons.Activity },
  task: { bg: "bg-indigo-100", text: "text-indigo-700", icon: Icons.ClipboardList },
  end: { bg: "bg-emerald-100", text: "text-emerald-700", icon: Icons.Star },
};

export default function WorkflowPage() {
  const [selectedCat, setSelectedCat] = useState<CategoryKey>("D-Sys");
  const cat = LICENCE_CATEGORIES[selectedCat];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Configuration"
        title="Designer de workflow"
        subtitle="Visualisez et modifiez les circuits d'instruction de chaque catégorie de licence."
        actions={
          <>
            <Button variant="secondary" icon={Icons.Download}>
              Exporter BPMN
            </Button>
            <Button icon={Icons.Edit}>Éditer le workflow</Button>
          </>
        }
      />

      <Card className="p-4">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs uppercase tracking-widest text-ink-500 font-semibold mr-2">
            Catégorie :
          </span>
          {(Object.keys(LICENCE_CATEGORIES) as CategoryKey[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setSelectedCat(k)}
              className={cx(
                "h-8 px-3 rounded-md text-xs font-semibold transition-colors inline-flex items-center gap-2",
                selectedCat === k
                  ? "bg-ink-900 text-white"
                  : "bg-white border border-ink-200 text-ink-700 hover:border-ink-300",
              )}
            >
              <CategoryPill cat={k} size="xs" />
              {LICENCE_CATEGORIES[k].steps} étapes
            </button>
          ))}
        </div>
      </Card>

      <Card className="p-7">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-bold text-ink-900 text-lg">{cat.label}</h2>
            <p className="text-sm text-ink-500">{cat.subtitle}</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-ink-900 tabular-nums">
              {cat.steps}
            </div>
            <div className="text-[11px] uppercase tracking-wider text-ink-500 font-semibold">
              étapes
            </div>
          </div>
        </div>

        <div className="space-y-2">
          {WORKFLOW_D_SYS.slice(0, cat.steps).map((s, i) => {
            const co = TYPE_COLOR[s.type] || TYPE_COLOR.task;
            const Icon = co.icon;
            return (
              <div
                key={s.id}
                className="grid grid-cols-12 items-center gap-3 rounded-xl border border-ink-200 bg-white p-3 hover:border-brand-300 transition-colors group"
              >
                <div className="col-span-1 flex justify-center">
                  <div className="h-9 w-9 rounded-md bg-ink-900 text-white text-sm font-bold flex items-center justify-center tabular-nums">
                    {i + 1}
                  </div>
                </div>
                <div className="col-span-1 flex justify-center">
                  <div
                    className={cx(
                      "h-9 w-9 rounded-lg flex items-center justify-center",
                      co.bg,
                      co.text,
                    )}
                  >
                    <Icon size={16} />
                  </div>
                </div>
                <div className="col-span-5">
                  <div className="text-sm font-semibold text-ink-900">
                    {s.label}
                  </div>
                  <div className="text-xs text-ink-500 mt-0.5">
                    Acteur : {s.role}
                  </div>
                </div>
                <div className="col-span-2">
                  <span
                    className={cx(
                      "inline-flex items-center text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded",
                      co.bg,
                      co.text,
                    )}
                  >
                    {TYPE_LABEL[s.type] ?? s.type}
                  </span>
                </div>
                <div className="col-span-2 text-xs text-ink-500">
                  <div className="text-[10px] uppercase tracking-wider font-semibold">
                    SLA
                  </div>
                  <div className="font-bold text-ink-900 tabular-nums">
                    {s.type === "auto" ? "Instantané" : `${2 + i} j`}
                  </div>
                </div>
                <div className="col-span-1 flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    type="button"
                    className="h-7 w-7 rounded-md hover:bg-ink-100 text-ink-500"
                  >
                    <Icons.Edit size={13} className="mx-auto" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          <KpiBlock
            label="Délai moyen actuel"
            value={`${cat.steps * 3} j`}
            sub={`objectif ${cat.steps * 2.5} j`}
          />
          <KpiBlock
            label="Taux de respect SLA"
            value="82%"
            sub="30 derniers jours"
          />
          <KpiBlock
            label="Taux de rejet"
            value="14%"
            sub="dont compléments"
          />
        </div>
      </Card>
    </div>
  );
}

function KpiBlock({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="rounded-xl border border-ink-200 p-4">
      <div className="text-[11px] uppercase tracking-wider text-ink-500 font-semibold">
        {label}
      </div>
      <div className="mt-2 text-2xl font-bold text-ink-900 tabular-nums">
        {value}
      </div>
      <div className="text-[11px] text-ink-500 mt-0.5">{sub}</div>
    </div>
  );
}
