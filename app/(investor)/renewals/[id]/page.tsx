"use client";

import { Fragment, useState, type ReactNode } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Card,
  Button,
  Field,
  Input,
  CategoryPill,
  HelpChip,
} from "@/components/ui";
import { Icons, type IconComponent, type IconName } from "@/components/icons";
import { cx } from "@/lib/cx";
import { ACTIVE_LICENCES, COMPANY } from "@/lib/mock-data";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

type StepId = "review" | "updates" | "docs" | "confirm" | "payment";

const STEPS: {
  id: StepId;
  label: string;
  icon: IconName;
  description: (fees: number) => string;
}[] = [
  {
    id: "review",
    label: "Récapitulatif",
    icon: "Eye",
    description: () => "Confirmez les éléments inchangés",
  },
  {
    id: "updates",
    label: "Mises à jour",
    icon: "Edit",
    description: () =>
      "Modifiez ce qui a changé depuis la délivrance",
  },
  {
    id: "docs",
    label: "Pièces à actualiser",
    icon: "Paperclip",
    description: () => "Certaines pièces doivent être renouvelées",
  },
  {
    id: "confirm",
    label: "Confirmation",
    icon: "CheckCircle",
    description: () => "Vérifiez avant paiement",
  },
  {
    id: "payment",
    label: "Paiement",
    icon: "CreditCard",
    description: (fees) =>
      `${fees.toLocaleString("fr-FR")} XOF — frais de renouvellement`,
  },
];

export default function RenewalWizardPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const licence =
    ACTIVE_LICENCES.find((l) => l.id === params.id) || ACTIVE_LICENCES[0];

  const [stepIdx, setStepIdx] = useState(0);
  const step = STEPS[stepIdx];
  const progress = ((stepIdx + 1) / STEPS.length) * 100;

  const next = () =>
    stepIdx < STEPS.length - 1
      ? setStepIdx(stepIdx + 1)
      : router.push("/tracking/dos-001");
  const prev = () =>
    stepIdx === 0 ? router.push("/renewals") : setStepIdx(stepIdx - 1);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <button
          type="button"
          onClick={() => router.push("/renewals")}
          className="text-sm text-ink-600 hover:text-brand-700 inline-flex items-center gap-1.5"
        >
          <Icons.ArrowLeft size={14} /> Retour à mes renouvellements
        </button>
        <div className="text-xs text-ink-500">
          Brouillon sauvegardé automatiquement
        </div>
      </div>

      {/* Header card with stepper */}
      <Card className="p-6 mb-6 bg-gradient-to-r from-brand-50 via-white to-amber-50 border-brand-200">
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center flex-shrink-0">
            <Icons.RefreshCw size={22} />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] uppercase tracking-widest font-bold bg-brand-600 text-white px-2 py-0.5 rounded">
                Renouvellement
              </span>
              <CategoryPill cat={licence.category} />
              <span className="text-xs text-ink-500 font-mono">
                {licence.numero}
              </span>
            </div>
            <h1 className="mt-2 text-xl font-semibold text-ink-900">
              {licence.licenceLibelle}
            </h1>
            <p className="text-sm text-ink-600 mt-0.5">
              {licence.ministere} · Licence en vigueur jusqu&apos;au{" "}
              {formatDate(licence.expire)}
            </p>
          </div>
          <div className="text-right flex-shrink-0">
            <div className="text-[11px] uppercase tracking-widest text-ink-500 font-semibold">
              Frais de renouvellement
            </div>
            <div className="text-xl font-semibold text-ink-900 tabular-nums">
              {licence.fees.toLocaleString("fr-FR")} XOF
            </div>
            <div className="text-[11px] text-emerald-700 mt-0.5">
              Identique à la délivrance
            </div>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs font-medium text-ink-600">
              Étape{" "}
              <span className="text-ink-900 font-semibold">{stepIdx + 1}</span>{" "}
              sur {STEPS.length}
            </div>
            <div className="text-xs text-ink-500 tabular-nums">
              {Math.round(progress)}% complété
            </div>
          </div>
          <div className="h-1.5 rounded-full bg-ink-100 overflow-hidden">
            <div
              className="h-full bg-brand-500 transition-all duration-500 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-5 flex items-center gap-1">
            {STEPS.map((s, i) => {
              const Icon = Icons[s.icon] as IconComponent;
              const status =
                i < stepIdx ? "done" : i === stepIdx ? "current" : "pending";
              return (
                <Fragment key={s.id}>
                  <button
                    type="button"
                    onClick={() => i < stepIdx && setStepIdx(i)}
                    className={cx(
                      "flex flex-col items-center px-3 py-2 rounded-lg transition-colors min-w-[120px]",
                      status === "done" && "cursor-pointer hover:bg-ink-50",
                      status === "current" && "bg-brand-50",
                    )}
                  >
                    <div
                      className={cx(
                        "h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0",
                        status === "done"
                          ? "bg-emerald-500 text-white"
                          : status === "current"
                            ? "bg-brand-600 text-white ring-4 ring-brand-100"
                            : "bg-white border-2 border-ink-200 text-ink-400",
                      )}
                    >
                      {status === "done" ? (
                        <Icons.Check size={14} />
                      ) : (
                        <Icon size={14} />
                      )}
                    </div>
                    <div
                      className={cx(
                        "text-[11px] font-semibold mt-1.5 text-center leading-tight",
                        status === "current"
                          ? "text-brand-700"
                          : status === "done"
                            ? "text-ink-700"
                            : "text-ink-400",
                      )}
                    >
                      {s.label}
                    </div>
                  </button>
                  {i < STEPS.length - 1 && (
                    <div
                      className={cx(
                        "flex-1 h-0.5 mt-[-20px]",
                        i < stepIdx ? "bg-emerald-300" : "bg-ink-200",
                      )}
                    />
                  )}
                </Fragment>
              );
            })}
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="p-7" key={step.id}>
            <div className="fade-up">
              <div className="mb-6">
                <div className="text-[11px] uppercase tracking-widest text-brand-600 font-semibold">
                  Étape {stepIdx + 1} / {STEPS.length}
                </div>
                <h2 className="mt-1 text-2xl font-semibold text-ink-900 tracking-tight">
                  {step.label}
                </h2>
                <p className="mt-1.5 text-sm text-ink-500">
                  {step.description(licence.fees)}
                </p>
              </div>

              {step.id === "review" && <RenewalReview />}
              {step.id === "updates" && <RenewalUpdates />}
              {step.id === "docs" && <RenewalDocs />}
              {step.id === "confirm" && <RenewalConfirm licence={licence} />}
              {step.id === "payment" && <RenewalPayment licence={licence} />}
            </div>

            <div className="flex items-center justify-between mt-8 pt-6 border-t border-ink-100">
              <Button variant="ghost" icon={Icons.ArrowLeft} onClick={prev}>
                {stepIdx === 0 ? "Annuler" : "Étape précédente"}
              </Button>
              <div className="flex items-center gap-3">
                <Button variant="secondary">Sauvegarder le brouillon</Button>
                <Button
                  iconRight={Icons.ArrowRight}
                  onClick={next}
                  size="md"
                >
                  {stepIdx === STEPS.length - 1
                    ? "Payer et soumettre"
                    : "Continuer"}
                </Button>
              </div>
            </div>
          </Card>
        </div>

        <aside className="space-y-4">
          <Card className="p-5 bg-brand-50 border-brand-200">
            <div className="flex items-center gap-2 text-brand-700 mb-2">
              <Icons.RefreshCw size={14} />
              <div className="text-xs font-semibold uppercase tracking-wider">
                Pourquoi c&apos;est plus rapide
              </div>
            </div>
            <ul className="text-sm text-ink-700 space-y-2 mt-2">
              <li className="flex gap-2">
                <Icons.Check
                  size={13}
                  className="text-emerald-600 mt-0.5 flex-shrink-0"
                />{" "}
                Formulaire pré-rempli
              </li>
              <li className="flex gap-2">
                <Icons.Check
                  size={13}
                  className="text-emerald-600 mt-0.5 flex-shrink-0"
                />{" "}
                Pièces déjà validées réutilisées
              </li>
              <li className="flex gap-2">
                <Icons.Check
                  size={13}
                  className="text-emerald-600 mt-0.5 flex-shrink-0"
                />{" "}
                Mêmes circuit et délais que la 1ère demande
              </li>
              <li className="flex gap-2">
                <Icons.Check
                  size={13}
                  className="text-emerald-600 mt-0.5 flex-shrink-0"
                />{" "}
                Aucune interruption de votre activité
              </li>
            </ul>
          </Card>

          {(licence.category.startsWith("C") ||
            licence.category.startsWith("D")) && (
            <Card className="p-5 bg-amber-50 border-amber-200">
              <div className="flex items-center gap-2 text-amber-800 mb-2">
                <Icons.Calendar size={14} />
                <div className="text-xs font-semibold uppercase tracking-wider">
                  Catégorie {licence.category}
                </div>
              </div>
              <p className="text-sm text-ink-700">
                Une <span className="font-semibold">inspection</span> et une{" "}
                <span className="font-semibold">commission</span> seront
                organisées. Déposez votre dossier au moins{" "}
                <span className="font-semibold">90 jours</span> avant
                l&apos;échéance.
              </p>
              <div className="mt-3 pt-3 border-t border-amber-200 text-xs text-ink-700 space-y-1">
                <div className="flex justify-between">
                  <span>Date limite de dépôt</span>
                  <span className="font-semibold tabular-nums">
                    15 juil. 2026
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Commission prévue</span>
                  <span className="font-semibold tabular-nums">12 août 2026</span>
                </div>
              </div>
            </Card>
          )}

          <Card className="p-5">
            <div className="text-[11px] uppercase tracking-widest text-ink-500 font-semibold mb-3">
              Licence actuelle
            </div>
            <div className="space-y-2 text-sm">
              <KV2 k="Délivrée" v={formatDate(licence.delivree)} />
              <KV2 k="Expire" v={formatDate(licence.expire)} />
              <KV2
                k="Signataire"
                v={licence.signataire.split(" — ")[0]}
                small
              />
              <KV2 k="QR Code" v={licence.qrCode} mono />
            </div>
            <button
              type="button"
              className="mt-3 text-xs text-brand-600 font-medium inline-flex items-center gap-1 hover:gap-2 transition-all"
            >
              <Icons.Eye size={12} /> Voir la licence en cours
            </button>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function KV2({
  k,
  v,
  mono,
  small,
}: {
  k: string;
  v: string;
  mono?: boolean;
  small?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-2">
      <span className="text-[11px] text-ink-500 flex-shrink-0">{k}</span>
      <span
        className={cx(
          "font-medium text-ink-800 text-right",
          mono ? "font-mono text-[10px]" : small ? "text-[11px]" : "text-xs",
        )}
      >
        {v}
      </span>
    </div>
  );
}

// ─── Step bodies ─────────────────────────────────────────────────────────────

function RenewalReview() {
  return (
    <div className="space-y-4">
      <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3 flex items-start gap-2.5">
        <Icons.CheckCircle
          size={16}
          className="text-emerald-600 mt-0.5 flex-shrink-0"
        />
        <p className="text-sm text-emerald-900">
          Toutes les informations ci-dessous proviennent de votre dossier initial
          et de votre profil. Confirmez ou cochez « Modifié » pour les actualiser
          à l&apos;étape suivante.
        </p>
      </div>

      <ReviewBlock title="Entreprise titulaire" status="unchanged">
        <RevKV k="Raison sociale" v={COMPANY.raisonSociale} />
        <RevKV k="RCCM" v={COMPANY.rccm} />
        <RevKV k="NIF" v={COMPANY.nif} />
        <RevKV k="Capital" v={COMPANY.capital} />
        <RevKV k="Représentant" v={COMPANY.representant} />
        <RevKV k="Email" v={COMPANY.email} />
      </ReviewBlock>

      <ReviewBlock title="Établissement" status="changed">
        <RevKV
          k="Intitulé"
          v="Pharmacie de la Riviera Palmeraie"
          changed
        />
        <RevKV
          k="Adresse"
          v="Cocody II Plateaux Vallons — Lot 412 bis"
        />
        <RevKV k="Surface utile" v="85 m²" />
        <RevKV k="Effectif" v="6 personnes (au lieu de 4)" changed />
      </ReviewBlock>

      <ReviewBlock title="Titulaire technique" status="unchanged">
        <RevKV k="Pharmacien" v="Dr. AKA Yves-Marc" />
        <RevKV k="N° Ordre" v="ORDPH-2018-1284" />
      </ReviewBlock>
    </div>
  );
}

function ReviewBlock({
  title,
  children,
  status,
}: {
  title: string;
  children: ReactNode;
  status: "unchanged" | "changed";
}) {
  return (
    <div className="rounded-lg border border-ink-200 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 bg-ink-50/60 border-b border-ink-100">
        <div className="font-medium text-ink-900 text-sm">{title}</div>
        {status === "changed" ? (
          <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">
            À modifier
          </span>
        ) : (
          <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">
            Inchangé
          </span>
        )}
      </div>
      <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3">{children}</div>
    </div>
  );
}

function RevKV({
  k,
  v,
  changed,
}: {
  k: string;
  v: string;
  changed?: boolean;
}) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-[11px] text-ink-500 uppercase tracking-wider">
        {k}
        {changed && (
          <span className="inline-flex items-center gap-0.5 text-[9px] font-bold bg-amber-100 text-amber-800 px-1 py-0.5 rounded">
            MODIF.
          </span>
        )}
      </div>
      <div
        className={cx(
          "text-sm font-medium mt-0.5",
          changed ? "text-amber-900" : "text-ink-800",
        )}
      >
        {v}
      </div>
    </div>
  );
}

function RenewalUpdates() {
  return (
    <div className="space-y-5">
      <HelpChip>2 champs marqués comme « modifié » — actualisez-les</HelpChip>

      <div className="rounded-lg border-2 border-amber-200 bg-amber-50/30 p-4">
        <div className="flex items-center gap-2 mb-3">
          <Icons.Edit size={14} className="text-amber-700" />
          <span className="text-sm font-semibold text-ink-900">Établissement</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Intitulé de l'établissement" required>
            <div className="space-y-1">
              <Input
                defaultValue="Pharmacie de la Riviera Palmeraie"
                className="ring-2 ring-amber-200 border-amber-300"
              />
              <div className="text-[11px] text-ink-500">
                Ancienne valeur :{" "}
                <span className="line-through">Pharmacie La Riviera</span>
              </div>
            </div>
          </Field>
          <Field label="Effectif total" required>
            <div className="space-y-1">
              <Input
                defaultValue="6"
                type="number"
                className="ring-2 ring-amber-200 border-amber-300"
              />
              <div className="text-[11px] text-ink-500">
                Ancienne valeur :{" "}
                <span className="line-through">4 personnes</span>
              </div>
            </div>
          </Field>
        </div>
      </div>

      <div>
        <div className="text-[11px] uppercase tracking-widest text-ink-500 font-semibold mb-2">
          Champs supplémentaires (renouvellement)
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            label="Chiffre d'affaires N-1"
            hint="Indiqué à titre indicatif"
          >
            <Input defaultValue="78 500 000 XOF" />
          </Field>
          <Field label="Nombre de transactions / an">
            <Input defaultValue="32 412" />
          </Field>
          <Field
            label="Motif du renouvellement"
            required
            className="md:col-span-2"
          >
            <select className="w-full h-10 px-3 bg-white border border-ink-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500">
              <option>Renouvellement périodique</option>
              <option>Extension d&apos;activité</option>
              <option>Changement de localisation</option>
            </select>
          </Field>
          <Field
            label="Engagement déontologie (à reconduire)"
            required
            className="md:col-span-2"
          >
            <label className="flex items-start gap-2.5 p-3 rounded-md border border-ink-200 bg-white">
              <input
                type="checkbox"
                defaultChecked
                className="mt-0.5 text-brand-600"
              />
              <span className="text-sm text-ink-700">
                Je m&apos;engage à respecter le Code de déontologie et signale
                tout changement substantiel. Cet engagement est valable jusqu&apos;au
                prochain renouvellement.
              </span>
            </label>
          </Field>
        </div>
      </div>
    </div>
  );
}

function RenewalDocs() {
  return (
    <div className="space-y-4">
      <HelpChip>
        3 pièces à actualiser · 5 pièces reprises automatiquement
      </HelpChip>

      {/* Reusable */}
      <div className="rounded-lg border border-emerald-200 bg-emerald-50/30 overflow-hidden">
        <div className="px-4 py-2.5 bg-emerald-50 border-b border-emerald-100 flex items-center gap-2">
          <Icons.CheckCircle size={14} className="text-emerald-600" />
          <span className="text-sm font-semibold text-emerald-900">
            Pièces réutilisées de votre dossier initial
          </span>
        </div>
        <div className="p-3 space-y-1.5">
          {[
            {
              name: "Diplôme de docteur en pharmacie",
              date: "Téléversée le 12/04/2024 — toujours valable",
            },
            {
              name: "Attestation Ordre des pharmaciens",
              date: "Téléversée le 12/04/2024 — toujours valable",
            },
            {
              name: "Plan du local (échelle 1/50)",
              date: "Téléversée le 12/04/2024 — toujours valable",
            },
            {
              name: "Bail commercial",
              date: "Téléversée le 12/04/2024 — toujours valable",
            },
            {
              name: "Photo d'identité du pharmacien",
              date: "Téléversée le 12/04/2024 — toujours valable",
            },
          ].map((d, i) => (
            <div key={i} className="flex items-center gap-3 px-2 py-1.5">
              <Icons.FileText
                size={14}
                className="text-emerald-600 flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="text-sm text-ink-800 truncate">{d.name}</div>
                <div className="text-[11px] text-ink-500">{d.date}</div>
              </div>
              <button
                type="button"
                className="text-xs text-brand-600 font-medium hover:underline"
              >
                Remplacer
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* To refresh */}
      <div className="rounded-lg border-2 border-amber-200 bg-amber-50/20 overflow-hidden">
        <div className="px-4 py-2.5 bg-amber-50 border-b border-amber-100 flex items-center gap-2">
          <Icons.AlertTriangle size={14} className="text-amber-700" />
          <span className="text-sm font-semibold text-amber-900">
            Pièces à téléverser à nouveau (caducité)
          </span>
        </div>
        <div className="p-3 space-y-2">
          {[
            {
              name: "Certificat de salubrité",
              hint: "Doit dater de moins de 6 mois",
            },
            {
              name: "Casier judiciaire",
              hint: "Doit dater de moins de 3 mois",
            },
            {
              name: "Attestation de régularité fiscale",
              hint: "Émise par la DGI au cours des 3 derniers mois",
            },
          ].map((d, i) => (
            <div
              key={i}
              className="rounded-md border border-amber-200 bg-white p-3 flex items-center gap-3"
            >
              <div className="h-9 w-9 rounded-md bg-amber-100 text-amber-700 flex items-center justify-center">
                <Icons.AlertTriangle size={15} />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-ink-900">
                  {d.name} <span className="text-rose-500">*</span>
                </div>
                <div className="text-[11px] text-ink-500">{d.hint}</div>
              </div>
              <Button size="xs" variant="soft" icon={Icons.Upload}>
                Téléverser
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RenewalConfirm({
  licence,
}: {
  licence: (typeof ACTIVE_LICENCES)[number];
}) {
  const delai = licence.category.startsWith("D")
    ? "60 jours"
    : licence.category.startsWith("C")
      ? "35 jours"
      : licence.category === "B"
        ? "21 jours"
        : "5 jours";

  return (
    <div className="space-y-5">
      <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3">
        <Icons.CheckCircle
          size={20}
          className="text-emerald-600 mt-0.5 flex-shrink-0"
        />
        <div>
          <div className="font-medium text-emerald-900">
            Votre dossier de renouvellement est complet
          </div>
          <div className="text-sm text-emerald-800 mt-0.5">
            8 pièces fournies (dont 5 reprises de l&apos;historique). 2 champs
            actualisés.
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-ink-200 overflow-hidden">
        <div className="px-4 py-2.5 bg-ink-50/60 border-b border-ink-100">
          <div className="font-semibold text-ink-900 text-sm">
            Synthèse de votre demande de renouvellement
          </div>
        </div>
        <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 text-sm">
          <SynthRow k="Licence renouvelée" v={licence.licenceLibelle} />
          <SynthRow k="Référence actuelle" v={licence.numero} mono />
          <SynthRow
            k="Période actuelle"
            v={`${formatDate(licence.delivree)} → ${formatDate(licence.expire)}`}
          />
          <SynthRow k="Nouvelle période" v="Calcul à la signature" highlight />
          <SynthRow k="Mises à jour" v="2 champs · 3 pièces actualisées" />
          <SynthRow k="Pièces réutilisées" v="5 documents" />
          <SynthRow k="Délai estimé" v={delai} />
          <SynthRow
            k="Frais de renouvellement"
            v={`${licence.fees.toLocaleString("fr-FR")} XOF`}
            highlight
          />
        </div>
      </div>

      <div className="rounded-lg bg-amber-50 border border-amber-200 p-3 flex items-start gap-2.5">
        <Icons.AlertTriangle
          size={16}
          className="text-amber-600 mt-0.5 flex-shrink-0"
        />
        <p className="text-sm text-amber-900">
          En soumettant ce renouvellement, vous certifiez l&apos;exactitude des
          informations actualisées. Votre licence actuelle reste valable
          jusqu&apos;à délivrance de la nouvelle.
        </p>
      </div>
    </div>
  );
}

function SynthRow({
  k,
  v,
  mono,
  highlight,
}: {
  k: string;
  v: string;
  mono?: boolean;
  highlight?: boolean;
}) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-wider text-ink-500">{k}</div>
      <div
        className={cx(
          "font-medium mt-0.5",
          mono ? "font-mono text-xs" : "text-sm",
          highlight ? "text-brand-700" : "text-ink-800",
        )}
      >
        {v}
      </div>
    </div>
  );
}

function RenewalPayment({
  licence,
}: {
  licence: (typeof ACTIVE_LICENCES)[number];
}) {
  const [method, setMethod] = useState<"paysecurhb" | "tresorpay">(
    "paysecurhb",
  );
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-ink-200 overflow-hidden">
        <div className="px-5 py-4 bg-gradient-to-br from-brand-700 via-brand-800 to-ink-900 text-white">
          <div className="text-xs uppercase tracking-widest text-lime-300 font-semibold">
            Montant à régler
          </div>
          <div className="text-4xl font-semibold tabular-nums mt-1">
            {licence.fees.toLocaleString("fr-FR")}{" "}
            <span className="text-base font-normal text-brand-200">XOF</span>
          </div>
          <div className="text-xs text-brand-100 mt-2">
            Frais de renouvellement · Identique à la délivrance · TVA incluse
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {(
          [
            {
              id: "paysecurhb" as const,
              label: "Paysecurhb",
              desc: "Mobile money · Carte bancaire",
            },
            {
              id: "tresorpay" as const,
              label: "Tresorpay",
              desc: "Virement Trésor public ivoirien",
            },
          ]
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMethod(m.id)}
            className={cx(
              "p-4 rounded-lg border-2 text-left",
              method === m.id
                ? "border-brand-500 bg-brand-50 ring-2 ring-brand-100"
                : "border-ink-200 bg-white hover:border-ink-300",
            )}
          >
            <div className="font-semibold text-ink-900">{m.label}</div>
            <div className="text-xs text-ink-500 mt-0.5">{m.desc}</div>
          </button>
        ))}
      </div>

      <div className="rounded-lg bg-ink-50 p-4 flex items-start gap-3">
        <Icons.ShieldCheck
          size={18}
          className="text-emerald-600 mt-0.5 flex-shrink-0"
        />
        <div className="text-sm text-ink-700">
          <span className="font-medium text-ink-900">
            Paiement 100% sécurisé.
          </span>{" "}
          Vous serez redirigé vers la page sécurisée de l&apos;opérateur de
          paiement choisi.
        </div>
      </div>
    </div>
  );
}
