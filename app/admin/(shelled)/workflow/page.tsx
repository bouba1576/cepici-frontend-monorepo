"use client";

import { Fragment, useState, type ReactNode } from "react";
import {
  Card,
  Button,
  PageHeader,
  Select,
} from "@/components/ui";
import { Icons, type IconComponent } from "@/components/icons";
import { cx } from "@/lib/cx";
import {
  WORKFLOW_D_SYS,
  LICENCE_CATEGORIES,
  type CategoryKey,
} from "@/lib/mock-data";
import { useTweaks } from "@/components/tweaks-provider";

// Returns the workflow subset for a given category
function workflowForCategory(cat: CategoryKey) {
  const steps = LICENCE_CATEGORIES[cat].steps;
  return WORKFLOW_D_SYS.slice(0, steps);
}

const ROLE_ICON: Record<string, IconComponent> = {
  Investisseur: Icons.User,
  Système: Icons.Workflow,
  Instructeur: Icons.ClipboardList,
  Directeur: Icons.ShieldCheck,
  Inspecteur: Icons.Microscope,
  Secrétaire: Icons.Calendar,
  Membres: Icons.Users,
  "DG / Ministre": Icons.PenTool,
};

export default function WorkflowPage() {
  const { tweaks, setTweak } = useTweaks();
  const cat = tweaks.category;
  const workflow = workflowForCategory(cat);
  const catInfo = LICENCE_CATEGORIES[cat];

  return (
    <div>
      <PageHeader
        eyebrow="Configuration · Elsa Workflows v3"
        title="Concepteur de workflow"
        subtitle={`Workflow d'instruction — ${catInfo.label}`}
        actions={
          <>
            <Select
              className="h-9 w-auto"
              value={cat}
              onChange={(e) => setTweak("category", e.target.value as CategoryKey)}
            >
              {(Object.entries(LICENCE_CATEGORIES) as [
                CategoryKey,
                (typeof LICENCE_CATEGORIES)[CategoryKey],
              ][]).map(([k, c]) => (
                <option key={k} value={k}>
                  {c.label}
                </option>
              ))}
            </Select>
            <Button variant="secondary" icon={Icons.Eye}>
              Aperçu
            </Button>
            <Button icon={Icons.Send}>Publier</Button>
          </>
        }
      />

      <div className="grid grid-cols-12 gap-5">
        {/* Left: node palette */}
        <div className="col-span-12 lg:col-span-2 space-y-3">
          <Card className="p-3">
            <div className="text-[10px] uppercase tracking-widest text-ink-500 font-semibold mb-2 px-1">
              Activités
            </div>
            <div className="space-y-1">
              {[
                {
                  l: "Tâche manuelle",
                  i: Icons.ClipboardList,
                  c: "text-brand-700 bg-brand-50",
                },
                {
                  l: "Décision auto",
                  i: Icons.Workflow,
                  c: "text-indigo-700 bg-indigo-50",
                },
                {
                  l: "Validation",
                  i: Icons.ShieldCheck,
                  c: "text-violet-700 bg-violet-50",
                },
                {
                  l: "Signature",
                  i: Icons.PenTool,
                  c: "text-purple-700 bg-purple-50",
                },
                {
                  l: "Inspection",
                  i: Icons.Microscope,
                  c: "text-cyan-700 bg-cyan-50",
                },
                {
                  l: "Commission",
                  i: Icons.Users,
                  c: "text-teal-700 bg-teal-50",
                },
                {
                  l: "Notification email",
                  i: Icons.Mail,
                  c: "text-amber-700 bg-amber-50",
                },
                {
                  l: "Branchement (if)",
                  i: Icons.ArrowUpDown,
                  c: "text-rose-700 bg-rose-50",
                },
              ].map((n) => {
                const Icon = n.i;
                return (
                  <div
                    key={n.l}
                    className={cx(
                      "flex items-center gap-2 px-2.5 py-2 rounded-md cursor-grab text-xs font-medium",
                      n.c,
                    )}
                  >
                    <Icon size={13} />
                    {n.l}
                  </div>
                );
              })}
            </div>
          </Card>

          <Card className="p-3">
            <div className="text-[10px] uppercase tracking-widest text-ink-500 font-semibold mb-2 px-1">
              Validation
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2 text-emerald-700">
                <Icons.CheckCircle size={13} /> Workflow valide
              </div>
              <div className="flex items-center gap-2 text-ink-600">
                {workflow.length} étapes définies
              </div>
              <div className="flex items-center gap-2 text-ink-600">
                Délai max : {workflow.length * 3.5}j
              </div>
            </div>
          </Card>
        </div>

        {/* Center: canvas */}
        <div className="col-span-12 lg:col-span-7">
          <Card className="overflow-hidden">
            <div className="px-4 py-2.5 border-b border-ink-100 bg-ink-50/40 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <span className="font-medium text-ink-700">
                  v3.2 · Modifié il y a 4 heures
                </span>
                <span className="text-ink-400">·</span>
                <span className="text-amber-700 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />{" "}
                  Brouillon non publié
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  className="h-7 px-2 rounded text-[11px] hover:bg-ink-100"
                >
                  100%
                </button>
                <button
                  type="button"
                  className="h-7 w-7 rounded hover:bg-ink-100 flex items-center justify-center"
                >
                  <Icons.Plus size={12} />
                </button>
                <button
                  type="button"
                  className="h-7 w-7 rounded hover:bg-ink-100 flex items-center justify-center"
                >
                  <Icons.RefreshCw size={12} />
                </button>
              </div>
            </div>

            <div
              className="bg-ink-50/40 p-6 h-[640px] overflow-y-auto"
              style={{
                backgroundImage:
                  "radial-gradient(circle, #dde2ed 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            >
              <WorkflowGraph workflow={workflow} />
            </div>
          </Card>
        </div>

        {/* Right: properties + version history */}
        <div className="col-span-12 lg:col-span-3 space-y-3">
          <Card className="p-4">
            <div className="text-[10px] uppercase tracking-widest text-ink-500 font-semibold mb-2">
              Étape sélectionnée
            </div>
            <div className="flex items-center gap-2 mb-3">
              <div className="h-8 w-8 rounded-lg bg-cyan-50 text-cyan-700 flex items-center justify-center">
                <Icons.Microscope size={14} />
              </div>
              <div>
                <div className="font-semibold text-ink-900 text-sm">
                  Inspection terrain
                </div>
                <div className="text-[10px] text-ink-500">ID: inspect</div>
              </div>
            </div>

            <div className="space-y-3">
              <PropertyField label="Libellé">
                <input
                  className="w-full h-8 px-2 text-xs bg-white border border-ink-200 rounded"
                  defaultValue="Inspection terrain"
                />
              </PropertyField>
              <PropertyField label="Rôle assigné">
                <select className="w-full h-8 px-2 text-xs bg-white border border-ink-200 rounded">
                  <option>Inspecteur</option>
                  <option>Inspecteur senior</option>
                </select>
              </PropertyField>
              <PropertyField label="Délai maximal (jours)">
                <input
                  className="w-full h-8 px-2 text-xs bg-white border border-ink-200 rounded"
                  defaultValue="7"
                  type="number"
                />
              </PropertyField>
              <PropertyField label="Notification email">
                <label className="flex items-center gap-2 text-xs">
                  <input type="checkbox" defaultChecked /> À l&apos;assignation
                </label>
              </PropertyField>
            </div>

            <div className="mt-4 pt-3 border-t border-ink-100">
              <div className="text-[10px] uppercase tracking-widest text-ink-500 font-semibold mb-2">
                Conditions de transition
              </div>
              <div className="rounded-md bg-ink-50/60 border border-ink-200 p-2.5 text-[11px]">
                <span className="font-mono text-brand-700">si</span>{" "}
                rapport.avis == &apos;favorable&apos;
                <br />
                <span className="font-mono text-brand-700">alors</span> → Revue
                de fond
                <br />
                <span className="font-mono text-brand-700">sinon</span> → Rejet
              </div>
            </div>
          </Card>

          {/* Version history */}
          <Card className="p-4">
            <div className="text-[10px] uppercase tracking-widest text-ink-500 font-semibold mb-2">
              Historique des versions
            </div>
            {[
              {
                v: "v3.2",
                date: "Aujourd'hui",
                auth: "S. Konaté",
                current: true,
              },
              { v: "v3.1", date: "11 mars 2026", auth: "S. Konaté" },
              { v: "v3.0", date: "5 nov. 2025", auth: "S. Konaté" },
              { v: "v2.0", date: "12 sept. 2025", auth: "A. Diallo" },
            ].map((v) => (
              <div
                key={v.v}
                className={cx(
                  "py-2 border-t border-ink-100 first:border-0 text-xs",
                  v.current && "bg-brand-50/30 -mx-2 px-2 rounded",
                )}
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono font-semibold text-ink-800">
                    {v.v}
                  </span>
                  {v.current && (
                    <span className="text-[9px] font-bold bg-brand-100 text-brand-700 px-1.5 rounded-full">
                      Actuelle
                    </span>
                  )}
                </div>
                <div className="text-[10px] text-ink-500">
                  {v.date} · {v.auth}
                </div>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}

function PropertyField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="text-[10px] text-ink-500 mb-1">{label}</div>
      {children}
    </div>
  );
}

type WorkflowStep = (typeof WORKFLOW_D_SYS)[number];

function WorkflowGraph({
  workflow,
}: {
  workflow: readonly WorkflowStep[];
}) {
  const typeColor: Record<string, string> = {
    start: "bg-brand-600 text-white border-brand-700",
    end: "bg-emerald-600 text-white border-emerald-700",
    auto: "bg-indigo-50 border-indigo-300 text-indigo-800",
    task: "bg-white border-ink-300 text-ink-900",
  };

  return (
    <div className="flex flex-col items-center">
      {workflow.map((step, i) => {
        const Icon = ROLE_ICON[step.role] ?? Icons.Activity;
        const isSelected = step.id === "inspect";
        const isDarkBg = step.type === "start" || step.type === "end";
        return (
          <Fragment key={step.id}>
            <div
              className={cx(
                "w-72 rounded-lg border-2 shadow-sm transition-all cursor-pointer",
                typeColor[step.type],
                isSelected && "ring-4 ring-brand-300/40",
              )}
            >
              <div className="px-3 py-2.5 flex items-center gap-2.5">
                <div
                  className={cx(
                    "h-8 w-8 rounded-md flex items-center justify-center flex-shrink-0",
                    isDarkBg ? "bg-white/20" : "bg-ink-100",
                  )}
                >
                  <Icon size={14} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold truncate">
                    {step.label}
                  </div>
                  <div
                    className={cx(
                      "text-[10px] mt-0.5",
                      isDarkBg ? "text-white/80" : "text-ink-500",
                    )}
                  >
                    {step.role}
                    {step.type === "auto" && " · Automatique"}
                  </div>
                </div>
                <div
                  className={cx(
                    "text-[10px] font-mono font-semibold tabular-nums",
                    isDarkBg ? "text-white/70" : "text-ink-400",
                  )}
                >
                  #{i + 1}
                </div>
              </div>
            </div>
            {i < workflow.length - 1 && (
              <div className="h-6 flex flex-col items-center">
                <div className="w-px flex-1 bg-ink-300" />
                <Icons.ChevronDown
                  size={14}
                  className="text-ink-400 -mt-1"
                />
              </div>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
