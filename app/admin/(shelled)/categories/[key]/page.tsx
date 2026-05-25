"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import {
  Card,
  PageHeader,
  Button,
  CategoryPill,
  Tabs,
  type Tab,
  Field,
  Input,
  Textarea,
  Select,
} from "@/components/ui";
import { Icons, type IconComponent } from "@/components/icons";
import { cx } from "@/lib/cx";
import {
  LICENCE_CATALOG,
  LICENCE_CATEGORIES,
  WORKFLOW_D_SYS,
  type CategoryKey,
} from "@/lib/mock-data";

export default function CategoryDetailPage() {
  const params = useParams<{ key: string }>();
  const key = decodeURIComponent(params.key) as CategoryKey;
  const cat = LICENCE_CATEGORIES[key];

  if (!cat) notFound();

  const [tab, setTab] = useState("overview");

  const tabs: Tab[] = [
    { id: "overview", label: "Vue d'ensemble" },
    { id: "workflow", label: "Workflow", count: cat.steps },
    { id: "demande", label: "Formulaire demande" },
    { id: "renouvellement", label: "Formulaire renouvellement" },
    { id: "pieces", label: "Pièces par défaut", count: 9 },
    { id: "legal", label: "Texte légal type" },
  ];

  const licences = LICENCE_CATALOG.filter((l) => l.category === key);

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb={[
          { label: "Catégories", href: "/admin/categories" },
          { label: cat.label },
        ]}
        eyebrow={`Catégorie ${key}`}
        title={cat.label}
        subtitle={cat.subtitle}
        actions={
          <>
            <Button variant="secondary" icon={Icons.Eye}>
              Aperçu investisseur
            </Button>
            <Button icon={Icons.Send}>Publier les changements</Button>
          </>
        }
      />

      <Card className="overflow-hidden">
        <div className="bg-gradient-to-r from-brand-50 via-white to-accent-50 p-6 border-b border-ink-100">
          <div className="flex items-start justify-between gap-6">
            <div className="flex items-start gap-4">
              <div
                className={cx(
                  "h-16 w-16 rounded-2xl flex items-center justify-center text-4xl font-bold tabular-nums",
                  catColorBg(cat.color),
                  catColorText(cat.color),
                )}
              >
                {key}
              </div>
              <div>
                <CategoryPill cat={key} size="md" />
                <h2 className="mt-2 text-xl font-semibold text-ink-900">
                  {cat.label}
                </h2>
                <p className="text-sm text-ink-600 max-w-xl">{cat.subtitle}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <HeroStat
                icon={Icons.FileText}
                label="Licences"
                value={`${licences.length * 8}`}
              />
              <HeroStat
                icon={Icons.Workflow}
                label="Étapes workflow"
                value={`${cat.steps}`}
              />
              <HeroStat
                icon={Icons.Clock}
                label="Délai cible"
                value={`${cat.steps * 3}j`}
              />
            </div>
          </div>
        </div>

        <Tabs tabs={tabs} current={tab} onChange={setTab} />

        <div className="p-6 fade-up" key={tab}>
          {tab === "overview" && (
            <OverviewTab catKey={key} licences={licences} />
          )}
          {tab === "workflow" && <WorkflowTab catKey={key} />}
          {tab === "demande" && <DemandeFormTab catKey={key} />}
          {tab === "renouvellement" && <RenouvellementFormTab />}
          {tab === "pieces" && <PiecesTab />}
          {tab === "legal" && <LegalTab catKey={key} />}
        </div>
      </Card>
    </div>
  );
}

// ─── Overview ─────────────────────────────────────────────────────────────

function OverviewTab({
  catKey,
  licences,
}: {
  catKey: CategoryKey;
  licences: typeof LICENCE_CATALOG;
}) {
  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-5">
        <Block title="Caractéristiques principales">
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <Info
              label="Inspection terrain"
              value={
                catKey.startsWith("C") || catKey.startsWith("D")
                  ? catKey.endsWith("Risk")
                    ? "Conditionnelle au risque"
                    : "Systématique"
                  : "Non requise"
              }
            />
            <Info
              label="Commission de délibération"
              value={catKey === "B" || catKey.startsWith("D") ? "Requise" : "Non requise"}
            />
            <Info
              label="Signature requise"
              value={catKey === "A" ? "Directeur" : "Directeur Général / Ministre"}
            />
            <Info
              label="Modalités de paiement"
              value="Paysecurhb · Tresorpay"
            />
            <Info label="Format de licence" value="PDF signé + QR Code" />
            <Info
              label="Validité par défaut"
              value={
                catKey === "A"
                  ? "1 an"
                  : catKey === "B"
                    ? "1 an"
                    : "2 à 3 ans"
              }
            />
          </div>
        </Block>

        <Block title="Licences appartenant à cette catégorie">
          <div className="space-y-2">
            {licences.length > 0 ? (
              licences.map((l) => (
                <Link
                  key={l.id}
                  href={`/admin/referentiel/${l.id}`}
                  className="flex items-center gap-3 rounded-lg border border-ink-200 bg-white p-3 hover:border-brand-300 transition-colors"
                >
                  <div className="h-9 w-9 rounded-md bg-brand-50 text-brand-700 flex items-center justify-center flex-shrink-0">
                    <Icons.FileText size={14} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-ink-900 truncate">
                      {l.libelle}
                    </div>
                    <div className="text-[11px] text-ink-500 truncate">
                      <span className="font-mono">{l.code}</span> ·{" "}
                      {l.ministere}
                    </div>
                  </div>
                  <Icons.ChevronRight size={14} className="text-ink-300" />
                </Link>
              ))
            ) : (
              <div className="text-sm text-ink-500 italic py-4 text-center">
                Aucune licence référencée dans cette catégorie pour
                l&apos;instant.
              </div>
            )}
          </div>
        </Block>
      </div>

      <aside className="space-y-4">
        <Card className="p-5 bg-gradient-to-br from-brand-50 to-white">
          <Icons.Info size={18} className="text-brand-600 mb-2" />
          <h4 className="font-bold text-ink-900 text-sm">
            Héritage des configurations
          </h4>
          <p className="mt-2 text-xs text-ink-700 leading-relaxed">
            Les configurations définies ici (workflow, formulaires, pièces,
            texte légal) sont <strong>héritées par défaut</strong> par toutes les
            licences de cette catégorie. Chaque licence peut surcharger ces
            défauts individuellement depuis sa fiche.
          </p>
        </Card>

        <Card className="p-5">
          <h4 className="font-bold text-ink-900 text-sm mb-3">
            Statistiques opérationnelles
          </h4>
          <div className="space-y-3">
            <KvStat label="Volume mensuel moyen" value="68 dossiers" />
            <KvStat
              label="Délai réel observé"
              value={`${LICENCE_CATEGORIES[catKey].steps * 3.2}j`}
              sub={`cible ${LICENCE_CATEGORIES[catKey].steps * 3}j`}
            />
            <KvStat label="Taux d'approbation" value="78%" />
            <KvStat label="Taux de complément" value="12%" />
          </div>
        </Card>
      </aside>
    </div>
  );
}

// ─── Workflow ─────────────────────────────────────────────────────────────

function WorkflowTab({ catKey }: { catKey: CategoryKey }) {
  const cat = LICENCE_CATEGORIES[catKey];
  const steps = WORKFLOW_D_SYS.slice(0, cat.steps);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-ink-900">
            Workflow de la catégorie {catKey}
          </h3>
          <p className="text-xs text-ink-500 mt-0.5">
            {cat.steps} étapes — appliquées par défaut à toutes les licences de
            cette catégorie
          </p>
        </div>
        <Link href="/admin/workflow">
          <Button variant="secondary" iconRight={Icons.ArrowUpRight} size="sm">
            Ouvrir le designer
          </Button>
        </Link>
      </div>

      <div className="rounded-xl border border-ink-200 bg-ink-50/40 p-5">
        <div className="flex flex-col items-stretch gap-1">
          {steps.map((s, i) => (
            <Fragment key={s.id}>
              <div
                className={cx(
                  "rounded-lg border-2 px-3 py-2.5 flex items-center gap-3",
                  s.type === "start"
                    ? "bg-brand-600 text-white border-brand-700"
                    : s.type === "end"
                      ? "bg-emerald-600 text-white border-emerald-700"
                      : s.type === "auto"
                        ? "bg-indigo-50 border-indigo-300 text-indigo-800"
                        : "bg-white border-ink-300 text-ink-900",
                )}
              >
                <div
                  className={cx(
                    "h-7 w-7 rounded-md flex items-center justify-center text-xs font-bold tabular-nums flex-shrink-0",
                    s.type === "start" || s.type === "end"
                      ? "bg-white/20"
                      : "bg-ink-100 text-ink-700",
                  )}
                >
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold truncate">
                    {s.label}
                  </div>
                  <div
                    className={cx(
                      "text-[10px] mt-0.5",
                      s.type === "start" || s.type === "end"
                        ? "text-white/80"
                        : "text-ink-500",
                    )}
                  >
                    {s.role}
                    {s.type === "auto" && " · Automatique"}
                  </div>
                </div>
                <span
                  className={cx(
                    "text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded flex-shrink-0",
                    s.type === "start" || s.type === "end"
                      ? "bg-white/20 text-white"
                      : "bg-ink-100 text-ink-700",
                  )}
                >
                  {s.type === "auto"
                    ? "Auto"
                    : s.type === "task"
                      ? "Tâche"
                      : s.type === "start"
                        ? "Début"
                        : "Fin"}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className="self-center text-ink-400 py-0.5">
                  <Icons.ChevronDown size={14} />
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </div>

      <div className="rounded-lg bg-amber-50 border border-amber-200 p-3 flex items-start gap-2.5 text-xs text-amber-900">
        <Icons.AlertTriangle
          size={14}
          className="text-amber-700 mt-0.5 flex-shrink-0"
        />
        Les modifications du workflow s&apos;appliquent à toutes les nouvelles
        instructions. Les dossiers en cours continuent sur la version
        précédemment publiée (v3.2).
      </div>
    </div>
  );
}

// ─── Demande form template ───────────────────────────────────────────────

function DemandeFormTab({ catKey }: { catKey: CategoryKey }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-ink-900">
            Template du formulaire de demande
          </h3>
          <p className="text-xs text-ink-500 mt-0.5">
            Sections affichées dans le wizard de demande pour toute licence de
            la catégorie {catKey}
          </p>
        </div>
        <Button variant="secondary" icon={Icons.Plus} size="sm">
          Ajouter une section
        </Button>
      </div>

      <div className="space-y-3">
        <FormSection
          title="Entreprise titulaire"
          locked
          fields={[
            { label: "Raison sociale", type: "text", required: true, prefilled: true },
            { label: "RCCM", type: "text", required: true, prefilled: true },
            { label: "NIF", type: "text", required: true, prefilled: true },
            { label: "Représentant légal", type: "text", required: true, prefilled: true },
            { label: "Adresse siège", type: "text", required: true, prefilled: true },
          ]}
        />

        <FormSection
          title="Projet"
          fields={[
            { label: "Nom commercial", type: "text", required: true },
            { label: "Adresse de l'établissement", type: "text", required: true },
            { label: "Date de démarrage prévue", type: "date", required: true },
            { label: "Effectifs prévus", type: "number", required: false },
            { label: "Description de l'activité", type: "textarea", required: true },
          ]}
        />

        {(catKey === "C-Sys" ||
          catKey === "C-Risk" ||
          catKey === "D-Sys" ||
          catKey === "D-Risk") && (
          <FormSection
            title="Conformité technique"
            fields={[
              { label: "Surface du local (m²)", type: "number", required: true },
              { label: "Local en rez-de-chaussée", type: "boolean", required: true },
              { label: "Conformité aux normes sectorielles", type: "boolean", required: true },
            ]}
          />
        )}

        {(catKey === "B" || catKey.startsWith("D")) && (
          <FormSection
            title="Engagements"
            fields={[
              { label: "Engagement Code de déontologie", type: "boolean", required: true },
              { label: "Engagement de respect des horaires", type: "boolean", required: false },
            ]}
          />
        )}
      </div>

      <Card className="p-4 bg-brand-50/50 border-brand-200">
        <div className="flex items-start gap-3">
          <Icons.Info size={16} className="text-brand-600 mt-0.5 flex-shrink-0" />
          <div className="text-xs text-brand-900">
            Les sections marquées <strong>verrouillées</strong> sont héritées
            automatiquement par toutes les licences. Les autres sont des
            modèles que chaque fiche licence peut compléter ou surcharger.
          </div>
        </div>
      </Card>
    </div>
  );
}

function RenouvellementFormTab() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-ink-900">
            Template du formulaire de renouvellement
          </h3>
          <p className="text-xs text-ink-500 mt-0.5">
            Étapes du wizard de renouvellement — données pré-remplies à
            partir de la licence en cours
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <FormSection
          title="Vérification des informations actuelles"
          locked
          fields={[
            { label: "Confirmation entreprise", type: "boolean", required: true, prefilled: true },
            { label: "Confirmation adresse", type: "boolean", required: true, prefilled: true },
            { label: "Confirmation représentant", type: "boolean", required: true, prefilled: true },
          ]}
        />

        <FormSection
          title="Modifications signalées"
          fields={[
            { label: "Changement de représentant légal", type: "boolean", required: false },
            { label: "Changement d'adresse", type: "boolean", required: false },
            { label: "Modification du capital social", type: "boolean", required: false },
            { label: "Modification d'activité", type: "boolean", required: false },
            { label: "Commentaire libre", type: "textarea", required: false },
          ]}
        />

        <FormSection
          title="Engagement de reconduction"
          fields={[
            { label: "Engagement déontologique reconduit", type: "boolean", required: true },
            { label: "Motif de renouvellement", type: "select", required: true },
          ]}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        <Card className="p-4">
          <div className="text-[11px] uppercase tracking-widest text-ink-500 font-bold mb-2">
            Pré-remplissage automatique
          </div>
          <div className="space-y-1.5 text-sm">
            <Toggle label="Informations entreprise" defaultChecked />
            <Toggle label="Représentant légal" defaultChecked />
            <Toggle label="Adresse d'établissement" defaultChecked />
            <Toggle label="Champs métier spécifiques" defaultChecked />
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-[11px] uppercase tracking-widest text-ink-500 font-bold mb-2">
            Rappels automatiques
          </div>
          <div className="space-y-1.5 text-sm">
            <Toggle label="J-90 avant échéance" defaultChecked />
            <Toggle label="J-60 avant échéance" defaultChecked />
            <Toggle label="J-15 avant échéance" defaultChecked />
            <Toggle label="J+0 — rappel d'expiration" defaultChecked />
          </div>
        </Card>
      </div>
    </div>
  );
}

function FormSection({
  title,
  fields,
  locked,
}: {
  title: string;
  fields: {
    label: string;
    type: "text" | "number" | "date" | "boolean" | "textarea" | "select";
    required: boolean;
    prefilled?: boolean;
  }[];
  locked?: boolean;
}) {
  const typeLabel: Record<string, string> = {
    text: "Texte",
    number: "Nombre",
    date: "Date",
    boolean: "Booléen",
    textarea: "Texte long",
    select: "Liste déroulante",
  };
  return (
    <div className="rounded-xl border border-ink-200 bg-white overflow-hidden">
      <div className="px-4 py-2.5 border-b border-ink-100 bg-ink-50/40 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-ink-900 text-sm">{title}</span>
          {locked && (
            <span className="text-[10px] font-bold uppercase tracking-wider bg-ink-200 text-ink-700 px-1.5 py-0.5 rounded inline-flex items-center gap-0.5">
              <Icons.Lock size={9} /> Verrouillée
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="h-7 px-2 rounded text-[11px] hover:bg-ink-100 text-ink-600"
            disabled={locked}
          >
            + Champ
          </button>
          <button
            type="button"
            className="h-7 w-7 rounded hover:bg-ink-100 text-ink-500 flex items-center justify-center"
            title="Éditer"
            disabled={locked}
          >
            <Icons.Edit size={12} />
          </button>
        </div>
      </div>
      <div className="divide-y divide-ink-100">
        {fields.map((f) => (
          <div
            key={f.label}
            className="px-4 py-2 flex items-center gap-3 text-xs hover:bg-ink-50/40"
          >
            <span className="font-medium text-ink-800 flex-1 truncate">
              {f.label}
              {f.required && <span className="text-rose-500 ml-0.5">*</span>}
            </span>
            <span className="text-ink-500 font-mono text-[10px] bg-ink-50 px-1.5 py-0.5 rounded">
              {typeLabel[f.type]}
            </span>
            {f.prefilled && (
              <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded">
                Auto
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Pieces ──────────────────────────────────────────────────────────────

function PiecesTab() {
  const defaults = [
    { name: "Statuts à jour de la société", required: true, validity: "Permanente" },
    { name: "Attestation RCCM", required: true, validity: "Permanente" },
    { name: "Attestation NIF", required: true, validity: "Permanente" },
    { name: "Casier judiciaire du dirigeant", required: true, validity: "≤ 3 mois" },
    { name: "Attestation de régularité fiscale", required: true, validity: "≤ 3 mois" },
    { name: "Bail commercial ou titre de propriété", required: true, validity: "Permanente" },
    { name: "Justificatif de paiement de la patente", required: true, validity: "≤ 12 mois" },
    { name: "Liste du personnel et qualifications", required: false, validity: "Permanente" },
    { name: "Plan d'aménagement (si applicable)", required: false, validity: "Permanente" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-ink-900">
            Pièces requises par défaut
          </h3>
          <p className="text-xs text-ink-500 mt-0.5">
            Pièces standard appliquées à toute licence de cette catégorie.
            Chaque licence peut ajouter ses pièces spécifiques.
          </p>
        </div>
        <Button variant="secondary" icon={Icons.Plus} size="sm">
          Ajouter
        </Button>
      </div>

      <Card className="overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-ink-50/50 text-[11px] uppercase tracking-wider text-ink-500 font-medium">
            <tr>
              <th className="px-4 py-3 text-left">Pièce</th>
              <th className="px-4 py-3 text-center">Obligatoire</th>
              <th className="px-4 py-3 text-left">Validité</th>
              <th className="px-4 py-3 text-left">Format</th>
              <th className="px-4 py-3 text-right" />
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {defaults.map((d) => (
              <tr key={d.name} className="hover:bg-brand-50/30">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <Icons.FileText
                      size={14}
                      className="text-brand-600 flex-shrink-0"
                    />
                    <span className="font-medium text-ink-800">{d.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-center">
                  {d.required ? (
                    <span className="inline-flex items-center gap-1 text-rose-700 text-xs font-medium">
                      <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />{" "}
                      Oui
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-ink-500 text-xs font-medium">
                      <span className="h-1.5 w-1.5 rounded-full bg-ink-300" />{" "}
                      Recommandée
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-ink-700 text-xs">{d.validity}</td>
                <td className="px-4 py-3 text-ink-500 text-[11px] font-mono">
                  PDF · JPG · PNG
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      type="button"
                      className="h-7 w-7 rounded hover:bg-ink-100 text-ink-500"
                    >
                      <Icons.Edit size={13} className="mx-auto" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div className="text-xs text-ink-500 italic">
        Ces pièces forment la <strong>base obligatoire</strong> pour toute
        licence de cette catégorie. Les licences spécifiques (par ex.
        Pharmacie) ajoutent leurs pièces métier sur leur fiche.
      </div>
    </div>
  );
}

// ─── Legal text ──────────────────────────────────────────────────────────

function LegalTab({ catKey }: { catKey: CategoryKey }) {
  return (
    <div className="space-y-5">
      <div>
        <h3 className="font-bold text-ink-900">Texte légal type</h3>
        <p className="text-xs text-ink-500 mt-0.5">
          Référence réglementaire et clauses légales appliquées par défaut aux
          licences de la catégorie {catKey}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Décret de référence" required>
          <Input defaultValue="Décret n° 2022-781 du 18 mars 2022" />
        </Field>
        <Field label="Date d'application" required>
          <Input type="date" defaultValue="2022-04-01" />
        </Field>
        <Field label="Loi cadre" className="md:col-span-2">
          <Input defaultValue="Loi n° 2015-532 du 20 juillet 2015 sur les investissements en Côte d'Ivoire" />
        </Field>
      </div>

      <Field label="Mention légale (affichée sur la licence délivrée)" required>
        <Textarea
          rows={6}
          defaultValue={`La présente licence est délivrée conformément au décret n° 2022-781 du 18 mars 2022 portant procédure de délivrance des licences et permis d'affaires en République de Côte d'Ivoire.

Toute fausse déclaration entraîne la nullité de la présente licence et expose son titulaire aux sanctions prévues par les articles 26 à 29 du décret précité.

La licence est strictement personnelle et incessible. Elle doit être affichée en permanence au lieu d'exercice de l'activité.`}
        />
      </Field>

      <Field
        label="Clauses de renouvellement"
        hint="Conditions et modalités de renouvellement présentées au titulaire"
      >
        <Textarea
          rows={4}
          defaultValue={`Le renouvellement de la présente licence doit être demandé au moins 90 jours avant son expiration. Le défaut de renouvellement entraîne la caducité de la licence et l'interruption immédiate de l'activité.

Le titulaire reste soumis aux mêmes conditions d'éligibilité que lors de la délivrance initiale.`}
        />
      </Field>

      <div className="grid md:grid-cols-2 gap-4">
        <Card className="p-4">
          <div className="text-[11px] uppercase tracking-widest text-ink-500 font-bold mb-3">
            Sanctions
          </div>
          <Field label="Sanction par défaut">
            <Select defaultValue="amende">
              <option value="amende">Amende administrative</option>
              <option value="suspension">Suspension temporaire</option>
              <option value="retrait">Retrait de licence</option>
              <option value="penal">Poursuites pénales</option>
            </Select>
          </Field>
          <Field label="Montant amende max (XOF)" className="mt-3">
            <Input
              type="number"
              defaultValue={5000000}
              className="font-mono tabular-nums"
            />
          </Field>
        </Card>

        <Card className="p-4">
          <div className="text-[11px] uppercase tracking-widest text-ink-500 font-bold mb-3">
            Recours
          </div>
          <Field label="Délai de recours administratif (jours)">
            <Input
              type="number"
              defaultValue={60}
              className="font-mono tabular-nums"
            />
          </Field>
          <Field label="Juridiction compétente" className="mt-3">
            <Input defaultValue="Chambre administrative de la Cour d'Appel d'Abidjan" />
          </Field>
        </Card>
      </div>
    </div>
  );
}

// ─── Helpers ─────────────────────────────────────────────────────────────

function catColorBg(color: string): string {
  const map: Record<string, string> = {
    emerald: "bg-emerald-100",
    indigo: "bg-indigo-100",
    amber: "bg-amber-100",
    orange: "bg-orange-100",
    rose: "bg-rose-100",
    fuchsia: "bg-fuchsia-100",
  };
  return map[color] ?? "bg-ink-100";
}

function catColorText(color: string): string {
  const map: Record<string, string> = {
    emerald: "text-emerald-700",
    indigo: "text-indigo-700",
    amber: "text-amber-700",
    orange: "text-orange-700",
    rose: "text-rose-700",
    fuchsia: "text-fuchsia-700",
  };
  return map[color] ?? "text-ink-700";
}

function HeroStat({
  icon: Icon,
  label,
  value,
}: {
  icon: IconComponent;
  label: string;
  value: string;
}) {
  return (
    <div className="bg-white rounded-lg border border-ink-200 p-3 flex items-center gap-2 min-w-[120px]">
      <div className="h-9 w-9 rounded-md bg-brand-50 text-brand-700 flex items-center justify-center">
        <Icon size={15} />
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-widest text-ink-500 font-semibold">
          {label}
        </div>
        <div className="text-lg font-bold text-ink-900 tabular-nums leading-none mt-0.5">
          {value}
        </div>
      </div>
    </div>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="p-5">
      <h3 className="font-bold text-ink-900 text-sm uppercase tracking-wider mb-4">
        {title}
      </h3>
      {children}
    </Card>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[11px] text-ink-500 uppercase tracking-wider font-semibold">
        {label}
      </div>
      <div className="text-ink-900 font-medium mt-0.5 text-sm">{value}</div>
    </div>
  );
}

function KvStat({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div>
      <div className="text-[11px] text-ink-500 uppercase tracking-wider font-semibold">
        {label}
      </div>
      <div className="text-base font-bold text-ink-900 tabular-nums mt-0.5">
        {value}
      </div>
      {sub && <div className="text-[10px] text-ink-500">{sub}</div>}
    </div>
  );
}

function Toggle({
  label,
  defaultChecked,
}: {
  label: string;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex items-center justify-between py-1.5 cursor-pointer text-ink-800 hover:text-brand-700 transition-colors">
      <span>{label}</span>
      <input
        type="checkbox"
        defaultChecked={defaultChecked}
        className="h-4 w-7 appearance-none rounded-full bg-ink-200 checked:bg-emerald-500 transition-colors cursor-pointer"
      />
    </label>
  );
}
