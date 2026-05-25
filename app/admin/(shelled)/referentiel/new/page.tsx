"use client";

import { Fragment, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  PageHeader,
  Button,
  Field,
  Input,
  Textarea,
  Select,
  CategoryPill,
} from "@/components/ui";
import { Icons, type IconComponent } from "@/components/icons";
import { cx } from "@/lib/cx";
import {
  LICENCE_CATEGORIES,
  type CategoryKey,
} from "@/lib/mock-data";
import { MINISTRIES } from "@/lib/ministries-data";

type StepId = "identity" | "rules" | "docs" | "workflow" | "review";

const STEPS: { id: StepId; label: string; icon: IconComponent }[] = [
  { id: "identity", label: "Identité", icon: Icons.FileText },
  { id: "rules", label: "Règles & tarification", icon: Icons.CreditCard },
  { id: "docs", label: "Pièces requises", icon: Icons.Paperclip },
  { id: "workflow", label: "Workflow", icon: Icons.Workflow },
  { id: "review", label: "Publication", icon: Icons.Send },
];

export default function NewLicencePage() {
  const router = useRouter();
  const [stepIdx, setStepIdx] = useState(0);
  const [category, setCategory] = useState<CategoryKey>("B");
  const [requiredDocs, setRequiredDocs] = useState([
    { name: "Diplôme professionnel", required: true },
    { name: "Attestation fiscale (à jour)", required: true },
    { name: "Bail commercial du local", required: true },
    { name: "Casier judiciaire (< 3 mois)", required: true },
  ]);

  const step = STEPS[stepIdx];

  const goNext = () => {
    if (stepIdx < STEPS.length - 1) setStepIdx(stepIdx + 1);
    else router.push("/admin/referentiel");
  };
  const goPrev = () => {
    if (stepIdx === 0) router.push("/admin/referentiel");
    else setStepIdx(stepIdx - 1);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb={[
          { label: "Référentiel", href: "/admin/referentiel" },
          { label: "Nouvelle licence" },
        ]}
        eyebrow="Création"
        title="Référencer une nouvelle licence"
        subtitle="5 étapes — identité, règles, pièces, workflow, publication."
      />

      {/* Stepper */}
      <Card className="p-4">
        <div className="flex items-center gap-1">
          {STEPS.map((s, i) => {
            const status =
              i < stepIdx ? "done" : i === stepIdx ? "current" : "pending";
            const Icon = s.icon;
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
                      "h-9 w-9 rounded-full flex items-center justify-center flex-shrink-0",
                      status === "done"
                        ? "bg-emerald-500 text-white"
                        : status === "current"
                          ? "bg-brand-600 text-white ring-4 ring-brand-100"
                          : "bg-white border-2 border-ink-200 text-ink-400",
                    )}
                  >
                    {status === "done" ? (
                      <Icons.Check size={15} />
                    ) : (
                      <Icon size={15} />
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
      </Card>

      <Card className="p-7">
        {step.id === "identity" && (
          <StepIdentity
            category={category}
            setCategory={setCategory}
          />
        )}
        {step.id === "rules" && <StepRules category={category} />}
        {step.id === "docs" && (
          <StepDocs docs={requiredDocs} setDocs={setRequiredDocs} />
        )}
        {step.id === "workflow" && <StepWorkflow category={category} />}
        {step.id === "review" && (
          <StepReview category={category} docs={requiredDocs} />
        )}

        <div className="flex items-center justify-between mt-8 pt-6 border-t border-ink-100">
          <Button variant="ghost" icon={Icons.ArrowLeft} onClick={goPrev}>
            {stepIdx === 0 ? "Annuler" : "Précédent"}
          </Button>
          <div className="flex items-center gap-3">
            <Button variant="secondary">Sauvegarder le brouillon</Button>
            <Button
              size="lg"
              iconRight={
                stepIdx === STEPS.length - 1 ? Icons.Send : Icons.ArrowRight
              }
              onClick={goNext}
            >
              {stepIdx === STEPS.length - 1
                ? "Publier la licence"
                : "Continuer"}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

// ─── Step 1 — Identity ────────────────────────────────────────────────────

function StepIdentity({
  category,
  setCategory,
}: {
  category: CategoryKey;
  setCategory: (c: CategoryKey) => void;
}) {
  return (
    <>
      <div className="mb-6">
        <div className="text-[11px] uppercase tracking-widest text-brand-600 font-semibold">
          Étape 1 / 5
        </div>
        <h2 className="mt-1 text-2xl font-semibold text-ink-900 tracking-tight">
          Identité de la licence
        </h2>
        <p className="mt-1.5 text-sm text-ink-500">
          Informations descriptives présentées à l&apos;investisseur sur le
          catalogue public.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Field
          label="Libellé officiel"
          required
          hint="Tel qu'il apparaîtra sur la licence délivrée"
          className="md:col-span-2"
        >
          <Input placeholder="Ex. Licence d'exploitation d'une pharmacie" />
        </Field>

        <Field label="Code interne" required hint="Format : XXX-NNN">
          <Input placeholder="PHA-001" className="font-mono" />
        </Field>

        <Field label="Nature de démarche" required>
          <Select>
            <option>Licence</option>
            <option>Agrément</option>
            <option>Permis</option>
            <option>Autorisation</option>
            <option>Habilitation</option>
            <option>Accréditation</option>
            <option>Attestation</option>
            <option>Visa</option>
            <option>Certificat</option>
          </Select>
        </Field>

        <Field label="Ministère responsable" required className="md:col-span-2">
          <Select>
            {MINISTRIES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Secteur" required>
          <Select>
            <option>Santé · Pharmacie</option>
            <option>Commerce</option>
            <option>Transports</option>
            <option>BTP</option>
            <option>Tourisme</option>
            <option>Industrie</option>
            <option>Éducation</option>
            <option>Mines</option>
          </Select>
        </Field>

        <Field label="Sous-secteur (facultatif)">
          <Input placeholder="Ex. Pharmacie d'officine" />
        </Field>

        <Field
          label="Description publique"
          required
          hint="Affiché sur la fiche détaillée"
          className="md:col-span-2"
        >
          <Textarea
            rows={4}
            placeholder="Cette licence est obligatoire pour..."
          />
        </Field>

        <Field label="Catégorie réglementaire" required className="md:col-span-2">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {(Object.entries(LICENCE_CATEGORIES) as [
              CategoryKey,
              (typeof LICENCE_CATEGORIES)[CategoryKey],
            ][]).map(([k, c]) => {
              const sel = category === k;
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => setCategory(k)}
                  className={cx(
                    "text-left rounded-lg border-2 p-3 transition-all",
                    sel
                      ? "border-brand-500 bg-brand-50 ring-2 ring-brand-100"
                      : "border-ink-200 hover:border-ink-300",
                  )}
                >
                  <div className="flex items-center justify-between mb-1">
                    <CategoryPill cat={k} />
                    <span className="text-[10px] font-bold tabular-nums text-ink-500">
                      {c.steps} étapes
                    </span>
                  </div>
                  <div className="text-xs text-ink-700 leading-snug">
                    {c.subtitle}
                  </div>
                </button>
              );
            })}
          </div>
        </Field>
      </div>
    </>
  );
}

// ─── Step 2 — Rules & tarification ────────────────────────────────────────

function StepRules({ category }: { category: CategoryKey }) {
  const catInfo = LICENCE_CATEGORIES[category];
  return (
    <>
      <div className="mb-6">
        <div className="text-[11px] uppercase tracking-widest text-brand-600 font-semibold">
          Étape 2 / 5
        </div>
        <h2 className="mt-1 text-2xl font-semibold text-ink-900 tracking-tight">
          Règles &amp; tarification
        </h2>
        <p className="mt-1.5 text-sm text-ink-500">
          Frais, validité, délai indicatif et conditions d&apos;éligibilité.
        </p>
      </div>

      <div className="rounded-lg bg-brand-50/50 border border-brand-100 p-3 mb-5 text-xs text-brand-900 flex items-start gap-2">
        <Icons.Info
          size={12}
          className="text-brand-600 mt-0.5 flex-shrink-0"
        />
        Catégorie sélectionnée : <strong>{catInfo.label}</strong> —{" "}
        {catInfo.steps} étapes de workflow recommandées.
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <Field label="Frais administratifs (XOF)" required>
          <Input
            type="number"
            defaultValue={75000}
            className="font-mono tabular-nums"
          />
        </Field>
        <Field label="Délai indicatif (j ouvrés)" required>
          <Input
            type="number"
            defaultValue={catInfo.steps * 3}
            className="font-mono tabular-nums"
          />
        </Field>
        <Field
          label="Validité (jours)"
          required
          hint="365 = 1 an · 1095 = 3 ans"
        >
          <Input
            type="number"
            defaultValue={365}
            className="font-mono tabular-nums"
          />
        </Field>
      </div>

      <div className="border-t border-ink-100 pt-5">
        <h3 className="font-bold text-ink-900 text-sm uppercase tracking-wider mb-3">
          Conditions d&apos;éligibilité
        </h3>
        <Textarea
          rows={4}
          placeholder={"• Forme juridique : SARL, SA, SAS ou entreprise individuelle\n• Capital minimum : 1 000 000 XOF\n• Diplôme professionnel reconnu par l'État\n• Casier judiciaire vierge…"}
        />
        <p className="text-[11px] text-ink-500 mt-1.5">
          Une condition par ligne. Les conditions seront vérifiées
          automatiquement à partir des pièces téléversées.
        </p>
      </div>

      <div className="border-t border-ink-100 pt-5 mt-5">
        <h3 className="font-bold text-ink-900 text-sm uppercase tracking-wider mb-3">
          Cadre réglementaire
        </h3>
        <div className="space-y-3">
          <Field label="Texte légal de référence" required>
            <Input placeholder="Ex. Décret 2022-781 du 18 mars 2022" />
          </Field>
          <Field label="Arrêté(s) d'application">
            <Input placeholder="Ex. Arrêté 0428/MS du 12 avril 2023" />
          </Field>
        </div>
      </div>
    </>
  );
}

// ─── Step 3 — Required docs ───────────────────────────────────────────────

function StepDocs({
  docs,
  setDocs,
}: {
  docs: { name: string; required: boolean }[];
  setDocs: (d: { name: string; required: boolean }[]) => void;
}) {
  const removeDoc = (i: number) => setDocs(docs.filter((_, idx) => idx !== i));
  const addDoc = () =>
    setDocs([...docs, { name: "Nouvelle pièce", required: true }]);
  const toggle = (i: number) =>
    setDocs(
      docs.map((d, idx) => (idx === i ? { ...d, required: !d.required } : d)),
    );

  return (
    <>
      <div className="mb-6">
        <div className="text-[11px] uppercase tracking-widest text-brand-600 font-semibold">
          Étape 3 / 5
        </div>
        <h2 className="mt-1 text-2xl font-semibold text-ink-900 tracking-tight">
          Pièces justificatives requises
        </h2>
        <p className="mt-1.5 text-sm text-ink-500">
          Liste des documents que l&apos;investisseur devra téléverser. Les
          pièces obligatoires bloquent la soumission si absentes.
        </p>
      </div>

      <div className="space-y-2">
        {docs.map((d, i) => (
          <div
            key={i}
            className="flex items-center gap-3 rounded-lg border border-ink-200 bg-white p-3"
          >
            <div className="h-9 w-9 rounded-md bg-brand-50 text-brand-600 flex items-center justify-center flex-shrink-0">
              <Icons.FileText size={15} />
            </div>
            <Input
              value={d.name}
              onChange={(e) => {
                const next = [...docs];
                next[i] = { ...d, name: e.target.value };
                setDocs(next);
              }}
              className="flex-1"
            />
            <button
              type="button"
              onClick={() => toggle(i)}
              className={cx(
                "h-8 px-3 rounded-md text-xs font-bold uppercase tracking-wider transition-colors",
                d.required
                  ? "bg-rose-100 text-rose-700 hover:bg-rose-200"
                  : "bg-ink-100 text-ink-600 hover:bg-ink-200",
              )}
            >
              {d.required ? "Obligatoire" : "Recommandée"}
            </button>
            <Select defaultValue="permanent" className="w-32 h-8 text-xs">
              <option value="permanent">Permanente</option>
              <option value="3m">≤ 3 mois</option>
              <option value="6m">≤ 6 mois</option>
              <option value="12m">≤ 12 mois</option>
            </Select>
            <button
              type="button"
              onClick={() => removeDoc(i)}
              className="h-8 w-8 rounded-md hover:bg-rose-50 text-rose-500 flex items-center justify-center flex-shrink-0"
              title="Supprimer"
            >
              <Icons.X size={14} />
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={addDoc}
        className="w-full mt-3 text-sm text-brand-700 font-medium border border-dashed border-brand-300 rounded-lg py-3 hover:bg-brand-50 inline-flex items-center justify-center gap-1.5"
      >
        <Icons.Plus size={14} /> Ajouter une pièce
      </button>

      <div className="mt-5 rounded-lg bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900 flex items-start gap-2">
        <Icons.AlertTriangle
          size={14}
          className="text-amber-700 mt-0.5 flex-shrink-0"
        />
        Les pièces sont vérifiées par l&apos;instructeur lors de la revue de
        forme. Les pièces avec validité limitée (≤ 3 mois etc.) seront
        redemandées au renouvellement.
      </div>
    </>
  );
}

// ─── Step 4 — Workflow ────────────────────────────────────────────────────

function StepWorkflow({ category }: { category: CategoryKey }) {
  const catInfo = LICENCE_CATEGORIES[category];
  return (
    <>
      <div className="mb-6">
        <div className="text-[11px] uppercase tracking-widest text-brand-600 font-semibold">
          Étape 4 / 5
        </div>
        <h2 className="mt-1 text-2xl font-semibold text-ink-900 tracking-tight">
          Workflow d&apos;instruction
        </h2>
        <p className="mt-1.5 text-sm text-ink-500">
          Le workflow de la catégorie {category} est appliqué par défaut. Vous
          pourrez le personnaliser depuis le designer.
        </p>
      </div>

      <Card className="p-5 bg-ink-50/40 mb-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-bold text-ink-900 text-sm">
              Workflow {catInfo.label}
            </h3>
            <p className="text-xs text-ink-500">
              {catInfo.steps} étapes · Délai cible {catInfo.steps * 3} jours
            </p>
          </div>
          <Button size="sm" variant="secondary" iconRight={Icons.ArrowUpRight}>
            Ouvrir le designer
          </Button>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {Array.from({ length: catInfo.steps }).map((_, i) => {
            const labels = [
              "Soumission",
              "Paiement",
              "Revue forme",
              "Ordre mission",
              "Signature OM",
              "Inspection",
              "Rapport",
              "Revue fond",
              "Conv. commission",
              "Délibération",
              "PV",
              "Validation",
              "Signature finale",
              "Délivrance",
            ];
            return (
              <Fragment key={i}>
                <div className="rounded-md bg-white border border-ink-200 px-2.5 py-1.5 text-xs font-medium text-ink-800 flex items-center gap-1.5">
                  <span className="h-5 w-5 rounded bg-brand-600 text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {i + 1}
                  </span>
                  {labels[i]}
                </div>
                {i < catInfo.steps - 1 && (
                  <Icons.ArrowRight size={11} className="text-ink-400" />
                )}
              </Fragment>
            );
          })}
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        <Field
          label="Notifications email"
          hint="Étapes déclenchant un email investisseur"
        >
          <div className="space-y-1.5 mt-1">
            {[
              "À la soumission",
              "Au paiement confirmé",
              "À chaque changement de statut",
              "À la délivrance finale",
            ].map((l) => (
              <label
                key={l}
                className="flex items-center gap-2 text-sm text-ink-700"
              >
                <input type="checkbox" defaultChecked /> {l}
              </label>
            ))}
          </div>
        </Field>

        <Field label="Règles de réassignation">
          <div className="space-y-1.5 mt-1">
            <label className="flex items-center gap-2 text-sm text-ink-700">
              <input type="checkbox" defaultChecked /> FIFO automatique entre
              instructeurs
            </label>
            <label className="flex items-center gap-2 text-sm text-ink-700">
              <input type="checkbox" /> Possibilité de réassignation manuelle
            </label>
            <label className="flex items-center gap-2 text-sm text-ink-700">
              <input type="checkbox" defaultChecked /> Escalade automatique si
              SLA dépassé
            </label>
          </div>
        </Field>
      </div>
    </>
  );
}

// ─── Step 5 — Review ──────────────────────────────────────────────────────

function StepReview({
  category,
  docs,
}: {
  category: CategoryKey;
  docs: { name: string; required: boolean }[];
}) {
  return (
    <>
      <div className="mb-6">
        <div className="text-[11px] uppercase tracking-widest text-brand-600 font-semibold">
          Étape 5 / 5
        </div>
        <h2 className="mt-1 text-2xl font-semibold text-ink-900 tracking-tight">
          Vérification &amp; publication
        </h2>
        <p className="mt-1.5 text-sm text-ink-500">
          Vérifiez les informations avant publication au catalogue.
        </p>
      </div>

      <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3 mb-5">
        <Icons.CheckCircle
          size={20}
          className="text-emerald-600 mt-0.5 flex-shrink-0"
        />
        <div>
          <div className="font-medium text-emerald-900">
            Configuration complète
          </div>
          <div className="text-sm text-emerald-800 mt-0.5">
            Catégorie {category} · {docs.length} pièces ·{" "}
            {LICENCE_CATEGORIES[category].steps} étapes de workflow.
          </div>
        </div>
      </div>

      <div className="space-y-3 mb-5">
        <SynthRow label="Catégorie" value={`${category} — ${LICENCE_CATEGORIES[category].subtitle}`} />
        <SynthRow
          label="Pièces requises"
          value={`${docs.filter((d) => d.required).length} obligatoires · ${docs.filter((d) => !d.required).length} recommandées`}
        />
        <SynthRow
          label="Workflow"
          value={`${LICENCE_CATEGORIES[category].steps} étapes — workflow Catégorie ${category}`}
        />
        <SynthRow
          label="Visibilité"
          value="Catalogue public · API publique"
        />
        <SynthRow label="Statut initial" value="Brouillon" highlight />
      </div>

      <div className="border-t border-ink-100 pt-5">
        <h3 className="font-bold text-ink-900 text-sm uppercase tracking-wider mb-3">
          Mode de publication
        </h3>
        <div className="space-y-2">
          {[
            {
              id: "draft",
              label: "Sauvegarder en brouillon",
              desc: "La licence n'est pas visible publiquement. Validation hiérarchique requise avant publication.",
              icon: Icons.Edit,
            },
            {
              id: "preview",
              label: "Publier en mode prévisualisation",
              desc: "Visible uniquement par les agents CEPICI et le ministère responsable pour validation.",
              icon: Icons.Eye,
              recommended: true,
            },
            {
              id: "live",
              label: "Publier en production",
              desc: "Immédiatement visible sur le catalogue public et acceptation des demandes.",
              icon: Icons.Send,
            },
          ].map((m) => {
            const Icon = m.icon;
            return (
              <label
                key={m.id}
                className="flex items-start gap-3 rounded-lg border-2 border-ink-200 p-3 cursor-pointer hover:border-brand-300"
              >
                <input
                  type="radio"
                  name="publish-mode"
                  defaultChecked={m.id === "preview"}
                  className="mt-1"
                />
                <Icon
                  size={18}
                  className="text-ink-600 mt-0.5 flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-ink-900 text-sm">
                      {m.label}
                    </span>
                    {m.recommended && (
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-accent-100 text-accent-700 px-1.5 py-0.5 rounded">
                        Recommandé
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-ink-500 mt-0.5">{m.desc}</div>
                </div>
              </label>
            );
          })}
        </div>
      </div>
    </>
  );
}

function SynthRow({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3 p-3 rounded-md bg-ink-50/40 border border-ink-100">
      <span className="text-xs text-ink-600 uppercase tracking-wider font-semibold">
        {label}
      </span>
      <span
        className={cx(
          "text-sm font-medium",
          highlight ? "text-brand-700" : "text-ink-900",
        )}
      >
        {value}
      </span>
    </div>
  );
}
