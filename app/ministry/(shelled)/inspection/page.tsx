"use client";

import { useState } from "react";
import {
  Card,
  PageHeader,
  Button,
  CategoryPill,
  StatusBadge,
  Field,
  Textarea,
  Input,
  Select,
} from "@/components/ui";
import { Icons, type IconComponent } from "@/components/icons";
import { cx } from "@/lib/cx";

const MISSIONS = [
  {
    id: "ins-001",
    numero: "2026-D-00128",
    licence: "Licence pharmacie",
    entreprise: "AGROVALOR SARL",
    adresse: "Riviera Faya, Cocody — Lot 247",
    cat: "D-Sys",
    om: "OM-2026-00214",
    planifiee: "22/04/2026",
    inspecteur: "M. K. Yao",
    status: "PendingInspection",
    distance: "8 km",
  },
  {
    id: "ins-002",
    numero: "2026-C-00211",
    licence: "Importateur cosmétiques",
    entreprise: "BEAUTÉ AFRIQUE",
    adresse: "Treichville, Zone Portuaire — entrepôt 4B",
    cat: "C-Risk",
    om: "OM-2026-00231",
    planifiee: "24/04/2026",
    inspecteur: "Mme N. Touré",
    status: "PendingInspection",
    distance: "12 km",
  },
  {
    id: "ins-003",
    numero: "2026-D-00041",
    licence: "Licence pharmacie",
    entreprise: "OFFICINE LA GRÂCE",
    adresse: "Yopougon, Marché Wassakara",
    cat: "D-Sys",
    om: "OM-2026-00198",
    planifiee: "25/04/2026",
    inspecteur: "M. K. Yao",
    status: "PendingInspection",
    distance: "18 km",
  },
];

export default function InspectionPage() {
  const [selected, setSelected] = useState<string>(MISSIONS[0].id);
  const mission = MISSIONS.find((m) => m.id === selected) || MISSIONS[0];
  const [verdict, setVerdict] = useState<
    "" | "favorable" | "reserves" | "defavorable"
  >("");

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Inspection terrain"
        title="Mes missions d'inspection"
        subtitle="Préparez et rédigez les rapports des inspections sur le terrain assignées par le CEPICI."
        actions={
          <>
            <Button variant="secondary" icon={Icons.Calendar}>
              Planning
            </Button>
            <Button icon={Icons.MapPin}>Itinéraire du jour</Button>
          </>
        }
      />

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 overflow-hidden">
          <div className="px-4 py-3 border-b border-ink-100">
            <h3 className="font-semibold text-ink-900 text-sm">
              Missions planifiées ({MISSIONS.length})
            </h3>
          </div>
          <div className="divide-y divide-ink-100">
            {MISSIONS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelected(m.id)}
                className={cx(
                  "w-full text-left px-4 py-3.5 hover:bg-teal-50/30",
                  selected === m.id &&
                    "bg-teal-50/50 border-l-4 border-[#0d4a4a]",
                )}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-xs font-semibold text-ink-800">
                    {m.numero}
                  </span>
                  <CategoryPill cat={m.cat} size="xs" />
                </div>
                <div className="text-sm font-medium text-ink-900 truncate">
                  {m.licence}
                </div>
                <div className="text-[11px] text-ink-500 truncate mt-0.5">
                  {m.entreprise}
                </div>
                <div className="mt-2 flex items-center justify-between text-[10px]">
                  <span className="inline-flex items-center gap-1 text-ink-500">
                    <Icons.MapPin size={10} /> {m.distance}
                  </span>
                  <span className="font-semibold text-[#0d4a4a]">
                    {m.planifiee}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-2 p-7">
          <div className="flex items-start justify-between mb-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-bold text-ink-900">
                  {mission.numero}
                </span>
                <CategoryPill cat={mission.cat} />
                <StatusBadge status={mission.status} />
              </div>
              <h2 className="mt-1 text-xl font-bold text-ink-900">
                {mission.licence} — {mission.entreprise}
              </h2>
              <div className="mt-2 flex items-center gap-2 text-xs text-ink-600">
                <Icons.MapPin size={12} />
                {mission.adresse}
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-teal-50/40 border border-teal-200/50 p-5 grid md:grid-cols-3 gap-4 text-sm">
            <Info
              label="Ordre de mission"
              value={<span className="font-mono">{mission.om}</span>}
            />
            <Info label="Date prévue" value={mission.planifiee} />
            <Info label="Inspecteur" value={mission.inspecteur} />
          </div>

          <div className="mt-6">
            <h3 className="font-bold text-ink-900 text-sm uppercase tracking-wider mb-3">
              Grille d&apos;inspection
            </h3>
            <div className="space-y-2">
              {[
                "Conformité du local aux plans déposés",
                "Présence du pharmacien titulaire sur site",
                "État des installations de stockage (chaîne du froid, ventilation)",
                "Conformité du registre des médicaments",
                "Affichage des horaires d'ouverture et de garde",
                "Présence des équipements obligatoires",
              ].map((c, i) => (
                <div
                  key={c}
                  className="flex items-center gap-3 rounded-lg border border-ink-200 p-3 bg-white"
                >
                  <div className="text-[11px] font-bold text-ink-500 tabular-nums w-6">
                    {i + 1}.
                  </div>
                  <div className="flex-1 text-sm text-ink-800">{c}</div>
                  <div className="flex items-center gap-1">
                    <CheckBtn label="Conforme" color="emerald" />
                    <CheckBtn label="Réserve" color="amber" />
                    <CheckBtn label="Non conforme" color="rose" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h3 className="font-bold text-ink-900 text-sm uppercase tracking-wider mb-3">
              Photos &amp; preuves
            </h3>
            <div className="grid grid-cols-4 gap-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="aspect-square rounded-xl ph-stripes border border-ink-200 flex items-center justify-center text-ink-500 text-xs"
                >
                  <span className="bg-white/80 px-2 py-1 rounded font-mono">
                    Photo {i}
                  </span>
                </div>
              ))}
              <button
                type="button"
                className="aspect-square rounded-xl border-2 border-dashed border-ink-300 hover:border-[#0d4a4a] hover:bg-teal-50/30 transition-colors flex flex-col items-center justify-center text-ink-500"
              >
                <Icons.Camera size={20} className="mb-1.5" />
                <span className="text-xs font-medium">Ajouter</span>
              </button>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-ink-100">
            <h3 className="font-bold text-ink-900 text-sm uppercase tracking-wider mb-3">
              Verdict
            </h3>
            <div className="grid grid-cols-3 gap-2 mb-4">
              {[
                {
                  id: "favorable",
                  label: "Avis favorable",
                  desc: "Toutes conformités vérifiées.",
                  icon: Icons.CheckCircle,
                  color: "emerald",
                },
                {
                  id: "reserves",
                  label: "Favorable avec réserves",
                  desc: "Quelques points à corriger sous délai.",
                  icon: Icons.AlertTriangle,
                  color: "amber",
                },
                {
                  id: "defavorable",
                  label: "Avis défavorable",
                  desc: "Non-conformités majeures relevées.",
                  icon: Icons.XCircle,
                  color: "rose",
                },
              ].map((v) => {
                const selectedV = verdict === v.id;
                const Icon = v.icon as IconComponent;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVerdict(v.id as typeof verdict)}
                    className={cx(
                      "rounded-xl border-2 p-3 text-left transition-all",
                      selectedV
                        ? v.color === "emerald"
                          ? "border-emerald-500 bg-emerald-50/40"
                          : v.color === "amber"
                            ? "border-amber-500 bg-amber-50/40"
                            : "border-rose-500 bg-rose-50/40"
                        : "border-ink-200 hover:border-ink-300",
                    )}
                  >
                    <Icon
                      size={18}
                      className={cx(
                        "mb-2",
                        v.color === "emerald"
                          ? "text-emerald-600"
                          : v.color === "amber"
                            ? "text-amber-700"
                            : "text-rose-600",
                      )}
                    />
                    <div className="font-semibold text-sm text-ink-900">
                      {v.label}
                    </div>
                    <div className="text-xs text-ink-500 mt-0.5">{v.desc}</div>
                  </button>
                );
              })}
            </div>

            <Field
              label="Commentaire du rapport"
              hint="Sera intégré au PDF officiel signé"
            >
              <Textarea
                rows={5}
                placeholder="Synthèse de la visite, observations particulières, recommandations…"
              />
            </Field>

            <Button
              size="lg"
              className="w-full mt-4 bg-[#0d4a4a] hover:bg-[#0a3838]"
              icon={Icons.Send}
              disabled={!verdict}
            >
              Soumettre le rapport au CEPICI
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

function CheckBtn({
  label,
  color,
}: {
  label: string;
  color: "emerald" | "amber" | "rose";
}) {
  const [active, setActive] = useState(false);
  const colorMap: Record<string, { active: string; inactive: string }> = {
    emerald: {
      active: "bg-emerald-600 text-white border-emerald-600",
      inactive:
        "bg-white text-emerald-700 border-emerald-200 hover:bg-emerald-50",
    },
    amber: {
      active: "bg-amber-600 text-white border-amber-600",
      inactive: "bg-white text-amber-700 border-amber-200 hover:bg-amber-50",
    },
    rose: {
      active: "bg-rose-600 text-white border-rose-600",
      inactive: "bg-white text-rose-700 border-rose-200 hover:bg-rose-50",
    },
  };
  return (
    <button
      type="button"
      onClick={() => setActive(!active)}
      className={cx(
        "h-7 px-2.5 rounded-md text-[11px] font-semibold border transition-all",
        active ? colorMap[color].active : colorMap[color].inactive,
      )}
    >
      {label}
    </button>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div>
      <div className="text-[11px] text-teal-700 uppercase tracking-wider font-semibold">
        {label}
      </div>
      <div className="text-ink-900 font-medium mt-0.5">{value}</div>
    </div>
  );
}
