"use client";

import { useState } from "react";
import {
  Card,
  PageHeader,
  Button,
  CategoryPill,
  StatusBadge,
  Field,
  Select,
} from "@/components/ui";
import { Icons } from "@/components/icons";
import { cx } from "@/lib/cx";

const TO_SIGN = [
  {
    id: "sig-001",
    numero: "2026-D-00128",
    licence: "Licence pharmacie",
    entreprise: "AGROVALOR SARL",
    cat: "D-Sys",
    instructeur: "M. T. Bamba",
    validePar: "Mme A. Diallo",
    valideLe: "Aujourd'hui 11:20",
    montant: 250000,
    priority: true,
  },
  {
    id: "sig-002",
    numero: "2026-D-00041",
    licence: "Licence pharmacie",
    entreprise: "OFFICINE LA GRÂCE",
    cat: "D-Sys",
    instructeur: "Mme Y. Diakité",
    validePar: "Mme A. Diallo",
    valideLe: "Hier 15:45",
    montant: 250000,
    priority: false,
  },
];

export default function SignaturePage() {
  const [selected, setSelected] = useState(TO_SIGN[0].id);
  const item = TO_SIGN.find((t) => t.id === selected) || TO_SIGN[0];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Signature finale"
        title="Licences en attente de signature DG"
        subtitle="Apposez votre signature électronique pour finaliser la délivrance."
        actions={
          <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold bg-purple-100 text-purple-700">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-500 pulse-dot" />
            Niveau d&apos;habilitation : DG
          </span>
        }
      />

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 overflow-hidden">
          <div className="px-4 py-3 border-b border-ink-100">
            <h3 className="font-semibold text-ink-900 text-sm">
              À signer ({TO_SIGN.length})
            </h3>
          </div>
          <div className="divide-y divide-ink-100">
            {TO_SIGN.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelected(t.id)}
                className={cx(
                  "w-full text-left px-4 py-3.5 hover:bg-purple-50/30",
                  selected === t.id &&
                    "bg-purple-50/60 border-l-4 border-purple-600",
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
                <div className="mt-2 text-[10px] text-ink-500">
                  Validé par {t.validePar} · {t.valideLe}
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
                <StatusBadge status="PendingSignature" />
              </div>
              <h2 className="mt-1 text-xl font-bold text-ink-900">
                {item.licence}
              </h2>
              <div className="mt-1 text-sm text-ink-600">{item.entreprise}</div>
            </div>
          </div>

          <div className="rounded-xl bg-gradient-to-br from-purple-50/60 to-white border border-purple-200/50 p-5 mb-5">
            <h3 className="font-semibold text-ink-900 text-sm mb-3">
              Aperçu de la licence
            </h3>
            <div className="aspect-[4/3] bg-white rounded-xl border-2 border-purple-200 p-6 relative overflow-hidden">
              <div className="text-center">
                <div className="text-[10px] uppercase tracking-widest font-bold text-ink-500">
                  République de Côte d&apos;Ivoire
                </div>
                <div className="text-xs text-ink-500 italic">
                  Union · Discipline · Travail
                </div>
                <div className="mt-4 text-lg font-bold text-ink-900">
                  {item.licence}
                </div>
                <div className="mt-1 font-mono text-xs text-ink-500">
                  CEPICI-2026-{item.numero}
                </div>
                <div className="mt-3 text-sm text-ink-700">
                  Délivrée à <strong>{item.entreprise}</strong>
                </div>
              </div>

              <div className="absolute bottom-6 right-6">
                <div className="h-16 w-16 rounded border-2 border-dashed border-purple-300 flex items-center justify-center text-purple-400 text-[10px] font-semibold uppercase tracking-wider">
                  Signature
                </div>
              </div>

              <div className="absolute top-4 right-4 h-12 w-12 ph-stripes rounded border border-ink-200 flex items-center justify-center">
                <Icons.QrCode size={20} className="text-ink-400" />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-5">
            <Field label="Mode de signature">
              <Select defaultValue="cert">
                <option value="cert">Certificat électronique qualifié</option>
                <option value="otp">Code OTP via SMS</option>
                <option value="biometric">Empreinte biométrique</option>
              </Select>
            </Field>
            <Field label="Validité de la signature" hint="Période de conservation">
              <Select defaultValue="10ans">
                <option value="10ans">10 ans (légal)</option>
                <option value="15ans">15 ans (recommandé)</option>
              </Select>
            </Field>
          </div>

          <div className="rounded-lg bg-amber-50 border border-amber-200 p-4 flex items-start gap-2 mb-5">
            <Icons.AlertTriangle
              size={14}
              className="text-amber-700 mt-0.5 flex-shrink-0"
            />
            <div className="text-xs text-amber-900">
              <strong>Avertissement.</strong> Votre signature électronique a la
              même valeur juridique qu&apos;une signature manuscrite (cf.
              article 5 de la loi 2013-546 sur les transactions électroniques).
              Vérifiez le contenu avant de signer.
            </div>
          </div>

          <div className="flex items-center justify-between">
            <Button variant="ghost" icon={Icons.AlertTriangle}>
              Renvoyer en validation
            </Button>
            <div className="flex items-center gap-2">
              <Button variant="secondary" icon={Icons.Download}>
                Télécharger l&apos;aperçu
              </Button>
              <Button
                className="bg-purple-600 hover:bg-purple-700"
                size="lg"
                icon={Icons.PenTool}
              >
                Signer et délivrer
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
