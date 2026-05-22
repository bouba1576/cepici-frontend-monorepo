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

const TO_VALIDATE = [
  {
    id: "val-001",
    numero: "2026-D-00128",
    licence: "Licence pharmacie",
    entreprise: "AGROVALOR SARL",
    cat: "D-Sys",
    status: "PendingValidation",
    instructeur: "M. T. Bamba",
    soumis: "Aujourd'hui 09:14",
    type: "Validation finale",
    priority: false,
  },
  {
    id: "val-002",
    numero: "2026-D-00041",
    licence: "Licence pharmacie",
    entreprise: "OFFICINE LA GRÂCE",
    cat: "D-Sys",
    status: "PendingSignature",
    instructeur: "Mme Y. Diakité",
    soumis: "Hier 16:30",
    type: "Signature DG",
    priority: true,
  },
  {
    id: "val-003",
    numero: "2026-C-00198",
    licence: "Licence transport public",
    entreprise: "TRANSPORT EXPRESS CI",
    cat: "C-Sys",
    status: "PendingValidation",
    instructeur: "M. K. Adou",
    soumis: "Lundi 14:08",
    type: "Validation Directeur",
    priority: false,
  },
  {
    id: "val-004",
    numero: "2026-B-00128",
    licence: "Licence débit boissons",
    entreprise: "CHEZ FATOU",
    cat: "B",
    status: "PendingValidation",
    instructeur: "Mme F. Sylla",
    soumis: "Lundi 11:25",
    type: "Validation Directeur",
    priority: false,
  },
];

export default function ValidationPage() {
  const [selected, setSelected] = useState<string>(TO_VALIDATE[0].id);
  const item = TO_VALIDATE.find((t) => t.id === selected) || TO_VALIDATE[0];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Validation"
        title="Dossiers en attente de votre validation"
        subtitle="Les dossiers ci-dessous nécessitent votre signature ou validation hiérarchique avant délivrance."
        actions={
          <Button variant="secondary" icon={Icons.Filter}>
            Filtrer
          </Button>
        }
      />

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 overflow-hidden">
          <div className="px-4 py-3 border-b border-ink-100">
            <h3 className="font-semibold text-ink-900 text-sm">
              File de validation ({TO_VALIDATE.length})
            </h3>
          </div>
          <div className="divide-y divide-ink-100">
            {TO_VALIDATE.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelected(t.id)}
                className={cx(
                  "w-full text-left px-4 py-3.5 hover:bg-brand-50/30",
                  selected === t.id && "bg-brand-50/60 border-l-4 border-brand-600",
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
                  <span className="tabular-nums">{t.soumis}</span>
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

          <div className="rounded-xl bg-brand-50/40 border border-brand-100 p-5 space-y-3">
            <h3 className="font-semibold text-ink-900 text-sm">
              Synthèse de l&apos;instruction
            </h3>
            <div className="grid md:grid-cols-2 gap-3 text-sm">
              <Info label="Instructeur" value={item.instructeur} />
              <Info label="Type" value={item.type} />
              <Info
                label="Durée d'instruction"
                value="14 jours (objectif 21j)"
              />
              <Info
                label="Inspection terrain"
                value={
                  <span className="inline-flex items-center gap-1 text-emerald-700">
                    <Icons.CheckCircle size={12} /> Favorable
                  </span>
                }
              />
              <Info
                label="Délibération commission"
                value={
                  <span className="inline-flex items-center gap-1 text-emerald-700">
                    <Icons.CheckCircle size={12} /> Avis favorable
                  </span>
                }
              />
              <Info
                label="Pièces"
                value="9/9 validées"
              />
            </div>
          </div>

          <div className="mt-6">
            <h3 className="font-semibold text-ink-900 text-sm mb-3">
              Documents finaux
            </h3>
            <div className="space-y-2">
              {[
                "Rapport d'instruction final",
                "PV de la commission de délibération",
                "Rapport d'inspection — favorable",
                "Projet de licence (PDF)",
              ].map((d) => (
                <div
                  key={d}
                  className="flex items-center gap-3 rounded-lg border border-ink-200 p-3 bg-white"
                >
                  <Icons.FileText
                    size={16}
                    className="text-brand-600 flex-shrink-0"
                  />
                  <div className="flex-1 text-sm font-medium text-ink-800">
                    {d}
                  </div>
                  <button
                    type="button"
                    className="text-xs text-brand-700 hover:underline"
                  >
                    Consulter
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-ink-100">
            <h3 className="font-semibold text-ink-900 text-sm mb-3">
              Votre décision
            </h3>
            <div className="grid grid-cols-3 gap-2">
              <Button
                variant="success"
                icon={Icons.ShieldCheck}
                className="w-full"
              >
                Valider et signer
              </Button>
              <Button
                variant="secondary"
                icon={Icons.AlertTriangle}
                className="w-full"
              >
                Renvoyer en instruction
              </Button>
              <Button
                variant="danger"
                icon={Icons.XCircle}
                className="w-full"
              >
                Rejeter
              </Button>
            </div>

            <div className="mt-4">
              <Field
                label="Commentaire (optionnel)"
                hint="Sera ajouté au PV et visible par l'instructeur"
              >
                <Textarea
                  rows={3}
                  placeholder="Précisez une orientation, une réserve…"
                />
              </Field>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Field label="Mode de signature">
                <Select defaultValue="electronique">
                  <option value="electronique">
                    Signature électronique (certificat)
                  </option>
                  <option value="otp">Signature OTP via SMS</option>
                </Select>
              </Field>
              <Field label="Échéance souhaitée" hint="Pour priorisation">
                <input
                  type="date"
                  defaultValue="2026-05-23"
                  className="w-full h-10 px-3 bg-white border border-ink-200 rounded-md text-sm text-ink-900"
                />
              </Field>
            </div>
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
      <div className="text-[11px] text-ink-500 uppercase tracking-wider font-semibold">
        {label}
      </div>
      <div className="text-ink-900 font-medium mt-0.5">{value}</div>
    </div>
  );
}
