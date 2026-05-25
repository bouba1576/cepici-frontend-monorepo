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
  Select,
} from "@/components/ui";
import { Icons } from "@/components/icons";
import { cx } from "@/lib/cx";

const TO_EMIT = [
  {
    id: "av-001",
    numero: "2026-D-00128",
    licence: "Licence pharmacie",
    entreprise: "AGROVALOR SARL",
    cat: "D-Sys",
    type: "Avis post-inspection",
    inspecteur: "M. K. Yao",
    inspectionDate: "22 avr. 2026",
    status: "PendingValidation",
    priority: false,
  },
  {
    id: "av-002",
    numero: "2026-D-00041",
    licence: "Licence pharmacie",
    entreprise: "OFFICINE LA GRÂCE",
    cat: "D-Sys",
    type: "Avis post-commission",
    inspecteur: "M. K. Yao",
    inspectionDate: "18 avr. 2026",
    status: "PendingValidation",
    priority: true,
  },
  {
    id: "av-003",
    numero: "2026-C-00211",
    licence: "Importateur cosmétiques",
    entreprise: "BEAUTÉ AFRIQUE",
    cat: "C-Risk",
    type: "Avis post-inspection",
    inspecteur: "Mme N. Touré",
    inspectionDate: "15 avr. 2026",
    status: "PendingValidation",
    priority: false,
  },
];

export default function MinistryValidationPage() {
  const [selected, setSelected] = useState<string>(TO_EMIT[0].id);
  const item = TO_EMIT.find((t) => t.id === selected) || TO_EMIT[0];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Avis & validations"
        title="Avis à émettre pour le CEPICI"
        subtitle="Les rapports d'inspection et délibérations terminés sont à transformer en avis officiel transmis au CEPICI."
      />

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 overflow-hidden">
          <div className="px-4 py-3 border-b border-ink-100">
            <h3 className="font-semibold text-ink-900 text-sm">
              File des avis ({TO_EMIT.length})
            </h3>
          </div>
          <div className="divide-y divide-ink-100">
            {TO_EMIT.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelected(t.id)}
                className={cx(
                  "w-full text-left px-4 py-3.5 hover:bg-teal-50/30",
                  selected === t.id &&
                    "bg-teal-50/50 border-l-4 border-[#0d4a4a]",
                )}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-xs font-semibold text-ink-800">
                    {t.numero}
                  </span>
                  <CategoryPill cat={t.cat} size="xs" />
                  {t.priority && (
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-rose-100 text-rose-700 px-1.5 py-0.5 rounded">
                      ⚠ Urgent
                    </span>
                  )}
                </div>
                <div className="text-sm font-medium text-ink-900 truncate">
                  {t.licence}
                </div>
                <div className="text-[11px] text-ink-500 truncate mt-0.5">
                  {t.entreprise}
                </div>
                <div className="mt-2 flex items-center justify-between text-[10px] text-ink-500">
                  <span>{t.type}</span>
                  <span className="tabular-nums">{t.inspectionDate}</span>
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
                  {item.numero}
                </span>
                <CategoryPill cat={item.cat} />
                <StatusBadge status={item.status} />
              </div>
              <h2 className="mt-1 text-xl font-bold text-ink-900">
                {item.licence}
              </h2>
              <div className="mt-1 text-sm text-ink-600">{item.entreprise}</div>
            </div>
          </div>

          <div className="rounded-xl bg-teal-50/40 border border-teal-200/50 p-5">
            <h3 className="font-semibold text-ink-900 text-sm mb-3">
              Synthèse du dossier
            </h3>
            <div className="grid md:grid-cols-2 gap-3 text-sm">
              <Info label="Type d&apos;avis demandé" value={item.type} />
              <Info label="Inspecteur" value={item.inspecteur} />
              <Info label="Inspection effectuée" value={item.inspectionDate} />
              <Info
                label="Conformité globale"
                value={
                  <span className="inline-flex items-center gap-1 text-emerald-700">
                    <Icons.CheckCircle size={12} /> Favorable
                  </span>
                }
              />
              <Info
                label="Pièces examinées"
                value="9/9 conformes"
              />
              <Info
                label="Réserves"
                value="2 mineures (déjà corrigées)"
              />
            </div>
          </div>

          <div className="mt-6">
            <h3 className="font-semibold text-ink-900 text-sm mb-3">
              Documents joints
            </h3>
            <div className="space-y-2">
              {[
                "Rapport d&apos;inspection terrain",
                "Photos de l&apos;établissement",
                "PV de commission (si applicable)",
                "Annexes techniques",
              ].map((d) => (
                <div
                  key={d}
                  className="flex items-center gap-3 rounded-lg border border-ink-200 p-3 bg-white"
                >
                  <Icons.FileText
                    size={16}
                    className="text-teal-600 flex-shrink-0"
                  />
                  <div
                    className="flex-1 text-sm font-medium text-ink-800"
                    dangerouslySetInnerHTML={{ __html: d }}
                  />
                  <button
                    type="button"
                    className="text-xs text-teal-700 hover:underline"
                  >
                    Consulter
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-ink-100">
            <h3 className="font-semibold text-ink-900 text-sm mb-3">
              Émettre l&apos;avis
            </h3>
            <div className="grid grid-cols-3 gap-2">
              <Button
                variant="success"
                icon={Icons.CheckCircle}
                className="w-full"
              >
                Avis favorable
              </Button>
              <Button
                variant="secondary"
                icon={Icons.AlertTriangle}
                className="w-full"
              >
                Favorable avec réserves
              </Button>
              <Button
                variant="danger"
                icon={Icons.XCircle}
                className="w-full"
              >
                Avis défavorable
              </Button>
            </div>

            <div className="mt-4">
              <Field
                label="Motivation de l&apos;avis"
                required
                hint="Sera transmis au CEPICI et figure sur le PV final"
              >
                <Textarea
                  rows={4}
                  placeholder="Justifiez votre avis sur la base de l&apos;inspection, des pièces et de la conformité réglementaire…"
                />
              </Field>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Field label="Validité de l&apos;avis">
                <Select defaultValue="def">
                  <option value="def">Définitif (transmission immédiate)</option>
                  <option value="prov">Provisoire (à confirmer en commission)</option>
                </Select>
              </Field>
              <Field
                label="Co-signataire (facultatif)"
                hint="Pour les avis cat. D"
              >
                <Select defaultValue="">
                  <option value="">— Aucun —</option>
                  <option>Pr. K. Adou (Président commission)</option>
                  <option>Mme A. Diallo (Directrice DPM)</option>
                </Select>
              </Field>
            </div>

            <Button
              size="lg"
              className="w-full mt-5 bg-[#0d4a4a] hover:bg-[#0a3838]"
              icon={Icons.Send}
            >
              Transmettre l&apos;avis au CEPICI
            </Button>
          </div>
        </Card>
      </div>
    </div>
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
