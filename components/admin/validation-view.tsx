"use client";

import { useState } from "react";
import {
  Card,
  Button,
  CategoryPill,
  PageHeader,
  StatusBadge,
} from "@/components/ui";
import { Icons } from "@/components/icons";
import { cx } from "@/lib/cx";
import type { CategoryKey } from "@/lib/mock-data";

type Mode = "validation" | "signature";

type Dossier = {
  numero: string;
  licence: string;
  entreprise: string;
  cat: CategoryKey;
  instructeur: string;
  avis: "Favorable" | "Défavorable";
  urgent: boolean;
};

const QUEUE: Dossier[] = [
  {
    numero: "2026-A-00412",
    licence: "Autorisation restaurant",
    entreprise: "LE BAOBAB SARL",
    cat: "A",
    instructeur: "M. T. Bamba",
    avis: "Favorable",
    urgent: false,
  },
  {
    numero: "2026-D-00128",
    licence: "Licence pharmacie",
    entreprise: "AGROVALOR SARL",
    cat: "D-Sys",
    instructeur: "Mme F. Coulibaly",
    avis: "Favorable",
    urgent: true,
  },
  {
    numero: "2026-B-00087",
    licence: "Débit de boissons Cat. 2",
    entreprise: "CHEZ FATOU",
    cat: "B",
    instructeur: "M. T. Bamba",
    avis: "Favorable",
    urgent: false,
  },
  {
    numero: "2026-C-00211",
    licence: "Importateur cosmétiques",
    entreprise: "BEAUTÉ AFRIQUE",
    cat: "C-Risk",
    instructeur: "Mme F. Coulibaly",
    avis: "Défavorable",
    urgent: false,
  },
];

export function ValidationView({ mode }: { mode: Mode }) {
  const isSignature = mode === "signature";
  const [selected, setSelected] = useState<Dossier>(QUEUE[1]);

  return (
    <div>
      <PageHeader
        eyebrow={
          isSignature
            ? "Signature finale — DG / Ministre"
            : "Validation hiérarchique — Directeur"
        }
        title={isSignature ? "Licences à signer" : "Dossiers à valider"}
        subtitle={
          isSignature
            ? "Vous êtes la dernière étape avant délivrance. Signez électroniquement pour transmettre la licence à l'investisseur."
            : "Vérifiez l'instruction et transmettez au Directeur Général pour signature."
        }
      />

      <div className="grid grid-cols-12 gap-5">
        {/* Left: queue */}
        <div className="col-span-12 lg:col-span-4">
          <div className="text-xs text-ink-500 mb-2 px-1">
            {QUEUE.length} dossiers en attente
          </div>
          <div className="space-y-2">
            {QUEUE.map((d) => (
              <button
                key={d.numero}
                type="button"
                onClick={() => setSelected(d)}
                className={cx(
                  "w-full text-left p-4 rounded-lg border-2 bg-white transition-all",
                  selected.numero === d.numero
                    ? "border-brand-500 ring-2 ring-brand-100 shadow-sm"
                    : "border-ink-200 hover:border-ink-300",
                )}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="font-mono text-xs font-semibold text-ink-800">
                    {d.numero}
                  </span>
                  <CategoryPill cat={d.cat} size="xs" />
                  {d.urgent && (
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-rose-100 text-rose-700 px-1.5 py-0.5 rounded">
                      Urgent
                    </span>
                  )}
                </div>
                <div className="text-sm font-medium text-ink-900 truncate">
                  {d.licence}
                </div>
                <div className="text-xs text-ink-500 truncate">
                  {d.entreprise}
                </div>
                <div className="mt-2 pt-2 border-t border-ink-100 flex items-center justify-between text-[11px]">
                  <span className="text-ink-500">
                    Instr. {d.instructeur.split(" ").slice(-1)[0]}
                  </span>
                  <span
                    className={cx(
                      "font-semibold",
                      d.avis === "Favorable"
                        ? "text-emerald-600"
                        : "text-rose-600",
                    )}
                  >
                    {d.avis}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right: detail */}
        <div className="col-span-12 lg:col-span-8">
          <ValidationDetail dossier={selected} isSignature={isSignature} />
        </div>
      </div>
    </div>
  );
}

function ValidationDetail({
  dossier,
  isSignature,
}: {
  dossier: Dossier;
  isSignature: boolean;
}) {
  return (
    <Card className="overflow-hidden">
      {/* Header */}
      <div className="p-5 border-b border-ink-100">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="font-mono text-sm font-semibold text-ink-800">
                {dossier.numero}
              </span>
              <CategoryPill cat={dossier.cat} />
              <StatusBadge
                status={isSignature ? "PendingSignature" : "PendingValidation"}
              />
            </div>
            <h2 className="text-lg font-semibold text-ink-900">
              {dossier.licence}
            </h2>
            <div className="text-sm text-ink-500">{dossier.entreprise}</div>
          </div>
          <Button size="sm" variant="ghost" icon={Icons.Eye}>
            Ouvrir le dossier complet
          </Button>
        </div>
      </div>

      {/* Synthèse d'instruction */}
      <div className="p-5 border-b border-ink-100">
        <div className="text-[11px] uppercase tracking-widest text-ink-500 font-semibold mb-3">
          Synthèse de l&apos;instruction
        </div>
        <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Icons.CheckCircle size={16} className="text-emerald-600" />
            <span className="font-semibold text-emerald-800 text-sm">
              Avis favorable de l&apos;instructeur
            </span>
          </div>
          <p className="text-sm text-emerald-900 leading-relaxed">
            Dossier complet et conforme. Le pharmacien titulaire (Dr. AKA
            Yves-Marc) est inscrit régulièrement à l&apos;Ordre des
            pharmaciens depuis 2018. Le local de 85 m² respecte la surface
            minimale réglementaire et se situe à 480 m de la pharmacie la plus
            proche. Le rapport d&apos;inspection (22/04/2026) confirme la
            conformité des installations. La commission de délibération du 14
            mai 2026 a émis un avis favorable à l&apos;unanimité.
          </p>
          <div className="mt-3 pt-3 border-t border-emerald-200 text-xs text-emerald-700 flex items-center gap-3 flex-wrap">
            <span>
              <span className="font-semibold">Instructeur :</span>{" "}
              {dossier.instructeur}
            </span>
            <span>·</span>
            <span>
              <span className="font-semibold">Date :</span> 14 mai 2026 à 11h30
            </span>
          </div>
        </div>
      </div>

      {/* Pièces clés */}
      <div className="p-5 border-b border-ink-100">
        <div className="text-[11px] uppercase tracking-widest text-ink-500 font-semibold mb-3">
          Pièces clés
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {[
            "Rapport d'inspection",
            "PV de commission",
            "Formulaire",
            "Pièces justificatives (8)",
            "Paiement confirmé",
            "Texte légal de référence",
          ].map((p) => (
            <div
              key={p}
              className="flex items-center gap-2 p-2.5 rounded-md bg-ink-50/60 border border-ink-100"
            >
              <Icons.FileText
                size={14}
                className="text-ink-500 flex-shrink-0"
              />
              <span className="text-xs text-ink-800 truncate">{p}</span>
              <Icons.Eye size={12} className="text-ink-400 ml-auto" />
            </div>
          ))}
        </div>
      </div>

      {/* Décision */}
      <div className="p-5 bg-ink-50/40">
        <div className="text-[11px] uppercase tracking-widest text-ink-500 font-semibold mb-3">
          Votre décision
        </div>

        {isSignature ? (
          <div className="space-y-3">
            <div className="rounded-lg border-2 border-brand-300 bg-brand-50/40 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Icons.PenTool size={16} className="text-brand-700" />
                <span className="font-semibold text-ink-900 text-sm">
                  Signature électronique
                </span>
              </div>
              <p className="text-xs text-ink-600 mb-3">
                Une fois signée, la licence sera générée en PDF avec QR Code
                et transmise automatiquement à l&apos;investisseur par email.
              </p>

              <div className="rounded-md bg-white border-2 border-dashed border-brand-200 h-24 flex items-center justify-center text-ink-400">
                <div className="text-center">
                  <Icons.PenTool size={20} className="mx-auto" />
                  <div className="text-xs mt-1">
                    Signature numérique sécurisée (stub Phase 1)
                  </div>
                </div>
              </div>

              <label className="mt-3 flex items-start gap-2 text-xs text-ink-700">
                <input
                  type="checkbox"
                  defaultChecked
                  className="mt-0.5"
                />
                <span>
                  Je certifie avoir pris connaissance de l&apos;ensemble du
                  dossier et j&apos;engage ma responsabilité de signataire
                  conformément au décret n° 2022-781.
                </span>
              </label>
            </div>

            <div className="flex items-center gap-2 justify-end">
              <Button variant="secondary" icon={Icons.XCircle}>
                Refuser la signature
              </Button>
              <Button variant="success" size="lg" icon={Icons.PenTool}>
                Signer et délivrer la licence
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <button
                type="button"
                className="p-4 rounded-lg border-2 border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-left transition-colors"
              >
                <div className="flex items-center gap-2 text-emerald-700 mb-1">
                  <Icons.CheckCircle size={16} />{" "}
                  <span className="font-semibold text-sm">Valider</span>
                </div>
                <div className="text-xs text-emerald-800">
                  Transmettre pour signature au Directeur Général.
                </div>
              </button>
              <button
                type="button"
                className="p-4 rounded-lg border-2 border-rose-300 bg-rose-50 hover:bg-rose-100 text-left transition-colors"
              >
                <div className="flex items-center gap-2 text-rose-700 mb-1">
                  <Icons.XCircle size={16} />{" "}
                  <span className="font-semibold text-sm">
                    Rejeter et renvoyer
                  </span>
                </div>
                <div className="text-xs text-rose-800">
                  Retourne le dossier à l&apos;instructeur avec motif.
                </div>
              </button>
            </div>
            <div className="text-xs text-ink-500 italic">
              La validation transmet automatiquement le dossier à{" "}
              <span className="font-semibold not-italic text-ink-700">
                Pr. K. Adou — DG CEPICI
              </span>
              .
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
