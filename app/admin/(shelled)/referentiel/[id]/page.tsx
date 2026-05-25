"use client";

import { Fragment, useState } from "react";
import { useParams, useRouter, notFound } from "next/navigation";
import Link from "next/link";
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
  StatusBadge,
} from "@/components/ui";
import { Icons, type IconComponent } from "@/components/icons";
import { cx } from "@/lib/cx";
import {
  LICENCE_CATALOG,
  LICENCE_CATEGORIES,
  REQUIRED_DOCS,
  type CategoryKey,
} from "@/lib/mock-data";
import { MINISTRIES } from "@/lib/ministries-data";

export default function LicenceDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const licence = LICENCE_CATALOG.find((l) => l.id === params.id);

  if (!licence) notFound();

  const [tab, setTab] = useState("overview");
  const catInfo = LICENCE_CATEGORIES[licence.category];

  const tabs: Tab[] = [
    { id: "overview", label: "Vue d'ensemble" },
    { id: "docs", label: "Pièces requises", count: 9 + REQUIRED_DOCS.length },
    { id: "workflow", label: "Workflow", count: catInfo.steps },
    { id: "legal", label: "Texte légal" },
    { id: "eligibility", label: "Éligibilité" },
    { id: "stats", label: "Statistiques" },
    { id: "history", label: "Historique" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb={[
          { label: "Référentiel", href: "/admin/referentiel" },
          { label: licence.libelle },
        ]}
        eyebrow={`Licence ${licence.code}`}
        title={licence.libelle}
        subtitle={`${licence.ministere} · ${catInfo.label}`}
        actions={
          <>
            <Button variant="secondary" icon={Icons.Eye}>
              Prévisualiser
            </Button>
            <Button variant="secondary" icon={Icons.RefreshCw}>
              Dupliquer
            </Button>
            <Button variant="danger" icon={Icons.AlertTriangle}>
              Désactiver
            </Button>
          </>
        }
      />

      {/* Hero card */}
      <Card className="overflow-hidden">
        <div className="bg-gradient-to-r from-brand-50 via-white to-accent-50 p-6 border-b border-ink-100">
          <div className="flex items-start gap-5">
            <div className="h-14 w-14 rounded-xl bg-brand-600 text-white flex items-center justify-center flex-shrink-0">
              <Icons.FileText size={24} />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <CategoryPill cat={licence.category} />
                <span className="font-mono text-xs text-ink-500 bg-white border border-ink-200 px-2 py-0.5 rounded">
                  {licence.code}
                </span>
                <StatusPill status="active" />
              </div>
              <h2 className="mt-2 text-xl font-semibold text-ink-900">
                {licence.libelle}
              </h2>
              <p className="mt-1 text-sm text-ink-600">{catInfo.subtitle}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 flex-shrink-0">
              <HeroStat
                icon={Icons.Clock}
                label="Délai"
                value={`${licence.delai}j`}
              />
              <HeroStat
                icon={Icons.CreditCard}
                label="Frais"
                value={`${(licence.fees / 1000).toFixed(0)}k XOF`}
              />
              <HeroStat
                icon={Icons.Calendar}
                label="Validité"
                value={`${Math.round(licence.validite / 365)} an${licence.validite > 365 ? "s" : ""}`}
              />
              <HeroStat
                icon={Icons.Workflow}
                label="Étapes"
                value={`${catInfo.steps}`}
              />
            </div>
          </div>
        </div>

        <Tabs tabs={tabs} current={tab} onChange={setTab} />

        <div className="p-6 fade-up" key={tab}>
          {tab === "overview" && (
            <OverviewTab licence={licence} catKey={licence.category} />
          )}
          {tab === "docs" && <DocsTab catKey={licence.category} />}
          {tab === "workflow" && (
            <WorkflowTab category={licence.category} />
          )}
          {tab === "legal" && <LegalTab catKey={licence.category} />}
          {tab === "eligibility" && <EligibilityTab />}
          {tab === "stats" && <StatsTab licence={licence} />}
          {tab === "history" && <HistoryTab />}
        </div>
      </Card>

      <div className="flex items-center justify-end gap-3">
        <Button variant="ghost" onClick={() => router.push("/admin/referentiel")}>
          Retour à la liste
        </Button>
        <Button icon={Icons.Check}>Enregistrer les modifications</Button>
      </div>
    </div>
  );
}

// ─── Overview ─────────────────────────────────────────────────────────────

function OverviewTab({
  licence,
  catKey,
}: {
  licence: (typeof LICENCE_CATALOG)[number];
  catKey: CategoryKey;
}) {
  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-5">
        <InheritanceBanner catKey={catKey} />

        <Block title="Identité">
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Libellé officiel" required>
              <Input defaultValue={licence.libelle} />
            </Field>
            <Field label="Code interne" required hint="Format : XXX-NNN">
              <Input defaultValue={licence.code} className="font-mono" />
            </Field>
            <Field label="Catégorie réglementaire" required>
              <Select defaultValue={licence.category}>
                {(Object.keys(LICENCE_CATEGORIES) as CategoryKey[]).map((k) => (
                  <option key={k} value={k}>
                    {k} — {LICENCE_CATEGORIES[k].subtitle}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Ministère responsable" required>
              <Select defaultValue={licence.ministere}>
                {MINISTRIES.map((m) => (
                  <option key={m.id} value={m.name}>
                    {m.name}
                  </option>
                ))}
                <option value={licence.ministere}>{licence.ministere}</option>
              </Select>
            </Field>
            <Field label="Secteur d'activité" required>
              <Input defaultValue="Santé · Pharmacie" />
            </Field>
            <Field label="Sous-secteur (facultatif)">
              <Input defaultValue="Pharmacie d'officine" />
            </Field>
          </div>
        </Block>

        <Block title="Tarification & validité">
          <div className="grid md:grid-cols-3 gap-4">
            <Field label="Frais administratifs (XOF)" required>
              <Input
                type="number"
                defaultValue={licence.fees}
                className="font-mono tabular-nums"
              />
            </Field>
            <Field label="Délai indicatif (jours ouvrés)" required>
              <Input
                type="number"
                defaultValue={licence.delai}
                className="font-mono tabular-nums"
              />
            </Field>
            <Field label="Validité (jours)" required>
              <Input
                type="number"
                defaultValue={licence.validite}
                className="font-mono tabular-nums"
              />
            </Field>
          </div>
        </Block>

        <Block title="Description publique">
          <Field
            label="Texte présenté à l'investisseur"
            hint="Affiché sur la fiche détaillée du catalogue public"
          >
            <Textarea
              rows={4}
              defaultValue="Cette licence est obligatoire pour toute personne physique ou morale exerçant une activité d'exploitation d'une pharmacie d'officine sur le territoire ivoirien. Elle est délivrée par la Direction de la Pharmacie et du Médicament après avis de l'Ordre des pharmaciens."
            />
          </Field>
        </Block>
      </div>

      <aside className="space-y-4">
        <Card className="p-5 bg-brand-50/40 border-brand-200">
          <div className="text-[11px] uppercase tracking-widest text-brand-700 font-bold mb-2">
            Lien API
          </div>
          <h4 className="font-bold text-ink-900 text-sm">
            Endpoint catalogue
          </h4>
          <code className="block mt-3 font-mono text-[11px] bg-white border border-ink-200 rounded px-2 py-1.5 text-ink-800 break-all">
            GET /api/v1/licences/{licence.id}
          </code>
          <div className="mt-3 text-[11px] text-ink-600">
            Visible dans la documentation publique{" "}
            <a href="#" className="text-brand-700 underline">
              developers.elicences.ci
            </a>
            .
          </div>
        </Card>

        <Card className="p-5">
          <div className="text-[11px] uppercase tracking-widest text-ink-500 font-bold mb-3">
            Visibilité
          </div>
          <Toggle label="Visible dans le catalogue public" defaultChecked />
          <Toggle label="Acceptation de nouvelles demandes" defaultChecked />
          <Toggle label="Renouvellement autorisé" defaultChecked />
          <Toggle label="API publique activée" defaultChecked />
        </Card>

        <Card className="p-5">
          <div className="text-[11px] uppercase tracking-widest text-ink-500 font-bold mb-3">
            Référent CEPICI
          </div>
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-semibold">
              SK
            </div>
            <div>
              <div className="text-sm font-semibold text-ink-900">
                S. Konaté
              </div>
              <div className="text-[11px] text-ink-500">
                Admin Central CEPICI
              </div>
            </div>
          </div>
        </Card>
      </aside>
    </div>
  );
}

// ─── Docs ─────────────────────────────────────────────────────────────────

const CATEGORY_DEFAULT_DOCS = [
  { id: "cat-1", name: "Statuts à jour de la société", required: true, validity: "Permanente" },
  { id: "cat-2", name: "Attestation RCCM", required: true, validity: "Permanente" },
  { id: "cat-3", name: "Attestation NIF", required: true, validity: "Permanente" },
  { id: "cat-4", name: "Casier judiciaire du dirigeant", required: true, validity: "≤ 3 mois" },
  { id: "cat-5", name: "Attestation de régularité fiscale", required: true, validity: "≤ 3 mois" },
  { id: "cat-6", name: "Bail commercial ou titre de propriété", required: true, validity: "Permanente" },
  { id: "cat-7", name: "Justificatif de paiement de la patente", required: true, validity: "≤ 12 mois" },
  { id: "cat-8", name: "Liste du personnel et qualifications", required: false, validity: "Permanente" },
  { id: "cat-9", name: "Plan d'aménagement", required: false, validity: "Permanente" },
];

function DocsTab({ catKey }: { catKey: CategoryKey }) {
  return (
    <div className="space-y-6">
      {/* Inherited pieces */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-bold text-ink-900 text-sm uppercase tracking-wider">
              Héritées de la catégorie {catKey}
            </h3>
            <p className="text-xs text-ink-500 mt-0.5">
              Pièces communes à toutes les licences de la catégorie. Édition
              centralisée.
            </p>
          </div>
          <Link
            href={`/admin/categories/${encodeURIComponent(catKey)}`}
            className="text-xs font-semibold text-brand-700 inline-flex items-center gap-1 hover:gap-2 transition-all"
          >
            <Icons.Lock size={11} /> Gérer dans la catégorie{" "}
            <Icons.ArrowUpRight size={11} />
          </Link>
        </div>

        <Card className="overflow-hidden border-ink-200 bg-ink-50/30">
          <table className="w-full text-sm">
            <thead className="bg-ink-100/40 text-[11px] uppercase tracking-wider text-ink-500 font-medium">
              <tr>
                <th className="px-4 py-2.5 text-left">Pièce</th>
                <th className="px-4 py-2.5 text-center">Obligatoire</th>
                <th className="px-4 py-2.5 text-left">Validité</th>
                <th className="px-4 py-2.5 text-right" />
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {CATEGORY_DEFAULT_DOCS.map((d) => (
                <tr key={d.id} className="opacity-90">
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <Icons.Lock
                        size={12}
                        className="text-ink-400 flex-shrink-0"
                      />
                      <span className="font-medium text-ink-700 text-xs">
                        {d.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-2.5 text-center">
                    {d.required ? (
                      <span className="text-[10px] text-rose-700 font-semibold">
                        Obligatoire
                      </span>
                    ) : (
                      <span className="text-[10px] text-ink-500 font-medium">
                        Recommandée
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-2.5 text-ink-600 text-[11px]">
                    {d.validity}
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <button
                      type="button"
                      className="text-[10px] text-brand-700 hover:underline"
                      title="Surcharger pour cette licence"
                    >
                      Surcharger
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </section>

      {/* Licence-specific pieces */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-bold text-ink-900 text-sm uppercase tracking-wider">
              Spécifiques à cette licence
            </h3>
            <p className="text-xs text-ink-500 mt-0.5">
              Pièces métier propres à cette licence — éditables ici.
            </p>
          </div>
          <Button size="sm" icon={Icons.Plus}>
            Ajouter une pièce métier
          </Button>
        </div>

        <Card className="overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-brand-50/50 text-[11px] uppercase tracking-wider text-brand-700 font-medium">
              <tr>
                <th className="px-4 py-3 text-left">Pièce</th>
                <th className="px-4 py-3 text-center">Obligatoire</th>
                <th className="px-4 py-3 text-left">Format</th>
                <th className="px-4 py-3 text-right">Taille max</th>
                <th className="px-4 py-3 text-left">Validité</th>
                <th className="px-4 py-3 text-right" />
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {REQUIRED_DOCS.map((d) => (
                <tr key={d.id} className="hover:bg-brand-50/30">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <Icons.FileText
                        size={15}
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
                  <td className="px-4 py-3 text-ink-700 text-xs font-mono">
                    PDF · JPG · PNG
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-ink-700">
                    10 Mo
                  </td>
                  <td className="px-4 py-3 text-ink-700 text-xs">
                    {d.id === "doc6"
                      ? "≤ 3 mois"
                      : d.id === "doc5"
                        ? "≤ 6 mois"
                        : "Permanente"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        className="h-7 w-7 rounded hover:bg-ink-100 text-ink-500"
                      >
                        <Icons.Edit size={13} className="mx-auto" />
                      </button>
                      <button
                        type="button"
                        className="h-7 w-7 rounded hover:bg-ink-100 text-ink-500"
                      >
                        <Icons.ArrowUpDown size={13} className="mx-auto" />
                      </button>
                      <button
                        type="button"
                        className="h-7 w-7 rounded hover:bg-rose-50 text-rose-500"
                      >
                        <Icons.X size={13} className="mx-auto" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </section>

      <div className="rounded-lg bg-brand-50/50 border border-brand-100 p-3 flex items-start gap-2.5 text-xs text-brand-900">
        <Icons.Info size={14} className="text-brand-600 mt-0.5 flex-shrink-0" />
        Total :{" "}
        <strong>
          {CATEGORY_DEFAULT_DOCS.length + REQUIRED_DOCS.length} pièces
        </strong>{" "}
        ({CATEGORY_DEFAULT_DOCS.length} héritées + {REQUIRED_DOCS.length}{" "}
        métier). L&apos;investisseur les téléversera depuis le wizard de
        demande.
      </div>
    </div>
  );
}

// ─── Workflow ─────────────────────────────────────────────────────────────

function WorkflowTab({ category }: { category: CategoryKey }) {
  const catInfo = LICENCE_CATEGORIES[category];
  return (
    <div className="space-y-4">
      <div className="rounded-lg bg-ink-50 border border-ink-200 p-3 flex items-start gap-2.5">
        <Icons.Lock size={14} className="text-ink-500 mt-0.5 flex-shrink-0" />
        <div className="flex-1 text-xs text-ink-700">
          Cette licence utilise le workflow{" "}
          <strong>standard de la catégorie {category}</strong>. Pour le
          personnaliser pour cette licence uniquement, créez un override.
        </div>
        <Button size="xs" variant="secondary" icon={Icons.Edit}>
          Personnaliser
        </Button>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-ink-900 text-sm uppercase tracking-wider">
            Workflow d&apos;instruction lié
          </h3>
          <p className="text-xs text-ink-500 mt-0.5">
            {catInfo.steps} étapes — circuit Catégorie {category} v3.2
          </p>
        </div>
        <Link href="/admin/workflow">
          <Button size="sm" variant="secondary" iconRight={Icons.ArrowUpRight}>
            Ouvrir le designer
          </Button>
        </Link>
      </div>

      <Card className="p-5 bg-ink-50/40">
        <div className="flex items-center gap-2 flex-wrap">
          {Array.from({ length: catInfo.steps }).map((_, i) => (
            <Fragment key={i}>
              <div className="rounded-md bg-white border border-ink-200 px-3 py-1.5 text-xs font-medium text-ink-800 flex items-center gap-1.5">
                <span className="h-5 w-5 rounded bg-brand-600 text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {i + 1}
                </span>
                {STEP_LABELS[i] ?? `Étape ${i + 1}`}
              </div>
              {i < catInfo.steps - 1 && (
                <Icons.ArrowRight size={12} className="text-ink-400" />
              )}
            </Fragment>
          ))}
        </div>
      </Card>

      <div className="grid md:grid-cols-3 gap-4">
        <SLABlock
          label="Durée totale SLA"
          value={`${catInfo.steps * 3} j`}
          sub="cumul des étapes"
        />
        <SLABlock
          label="Taux respect SLA"
          value="84%"
          sub="30 derniers jours"
        />
        <SLABlock
          label="Version active"
          value="v3.2"
          sub="déployée il y a 14j"
        />
      </div>
    </div>
  );
}

const STEP_LABELS = [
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

// ─── Eligibility ──────────────────────────────────────────────────────────

function EligibilityTab() {
  const conditions = [
    {
      title: "Forme juridique",
      desc: "Être une personne morale immatriculée au RCCM ivoirien (SARL, SA, SAS) OU pharmacien titulaire personne physique inscrit à l'Ordre.",
      legal: "Art. 12 de la loi 2015-532",
    },
    {
      title: "Capital social minimum",
      desc: "1 000 000 XOF libéré au capital pour les personnes morales.",
      legal: "Décret 2018-225",
    },
    {
      title: "Diplôme du titulaire",
      desc: "Doctorat en Pharmacie reconnu par l'État ivoirien. Les diplômes étrangers nécessitent une équivalence du CAMES.",
      legal: "Loi 2015-532 art. 18",
    },
    {
      title: "Surface minimale du local",
      desc: "Local commercial de 60 m² minimum, en rez-de-chaussée, sans communication avec un autre commerce.",
      legal: "Arrêté 0428/MS",
    },
    {
      title: "Distance réglementaire",
      desc: "Au moins 500 m de toute autre pharmacie en zone urbaine, 800 m en milieu rural.",
      legal: "Arrêté 0428/MS art. 4",
    },
    {
      title: "Casier judiciaire vierge",
      desc: "Bulletin n°3 du casier judiciaire datant de moins de 3 mois pour le titulaire et les co-gérants.",
      legal: "Code de déontologie",
    },
  ];

  return (
    <div className="space-y-3">
      <div className="rounded-lg bg-brand-50/50 border border-brand-100 p-3 flex items-start gap-2.5">
        <Icons.Info
          size={14}
          className="text-brand-600 mt-0.5 flex-shrink-0"
        />
        <p className="text-xs text-brand-900">
          Les conditions d&apos;éligibilité sont vérifiées automatiquement à
          partir des données du RCCM et des pièces téléversées. Toute condition
          non remplie bloque la soumission par l&apos;investisseur.
        </p>
      </div>

      {conditions.map((c, i) => (
        <Card key={i} className="p-4">
          <div className="flex items-start gap-3">
            <div className="h-8 w-8 rounded-md bg-emerald-50 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Icons.CheckCircle size={15} />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-semibold text-ink-900 text-sm">
                  {c.title}
                </h4>
                <span className="text-[10px] font-mono text-ink-500 bg-ink-50 px-1.5 py-0.5 rounded">
                  {c.legal}
                </span>
              </div>
              <p className="text-xs text-ink-600 mt-1 leading-relaxed">
                {c.desc}
              </p>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              <button
                type="button"
                className="h-7 w-7 rounded hover:bg-ink-100 text-ink-500"
              >
                <Icons.Edit size={12} className="mx-auto" />
              </button>
            </div>
          </div>
        </Card>
      ))}

      <Button
        variant="ghost"
        icon={Icons.Plus}
        className="w-full border-2 border-dashed border-brand-300 text-brand-700 hover:bg-brand-50"
      >
        Ajouter une condition d&apos;éligibilité
      </Button>
    </div>
  );
}

// ─── Stats ────────────────────────────────────────────────────────────────

function StatsTab({
  licence,
}: {
  licence: (typeof LICENCE_CATALOG)[number];
}) {
  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <div className="grid grid-cols-4 gap-3">
          <KpiTile
            label="Dossiers actifs"
            value="184"
            delta="+12%"
            tone="brand"
          />
          <KpiTile
            label="Délivrés (12 mois)"
            value="412"
            delta="+18%"
            tone="emerald"
          />
          <KpiTile
            label="Taux approbation"
            value="78%"
            delta="+3 pts"
            tone="indigo"
          />
          <KpiTile
            label="Délai moyen"
            value={`${licence.delai * 1.1}j`}
            delta={`+${(licence.delai * 0.1).toFixed(0)}j`}
            tone="amber"
          />
        </div>

        <Card className="p-5">
          <h3 className="font-semibold text-ink-900 mb-1">
            Volume mensuel — 12 derniers mois
          </h3>
          <p className="text-xs text-ink-500 mb-4">
            Nouvelles demandes vs renouvellements
          </p>
          <div className="flex items-end justify-between gap-2 h-48">
            {[24, 31, 28, 36, 42, 48, 52, 49, 58, 64, 61, 67].map((v, i) => {
              const max = 80;
              const pct = (v / max) * 100;
              return (
                <div
                  key={i}
                  className="flex-1 flex flex-col items-center gap-1.5"
                >
                  <div
                    className="w-full rounded-t bg-brand-500"
                    style={{ height: `${pct}%`, minHeight: 4 }}
                  />
                  <div className="text-[10px] text-ink-500 tabular-nums">
                    {v}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-2 grid grid-cols-12 gap-2 text-[10px] text-ink-400 text-center">
            {["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"].map(
              (m, i) => (
                <div key={i}>{m}</div>
              ),
            )}
          </div>
        </Card>
      </div>

      <aside className="space-y-4">
        <Card className="p-5">
          <h3 className="font-semibold text-ink-900 text-sm mb-3">
            Top entreprises demandeuses
          </h3>
          <div className="space-y-2.5">
            {[
              { name: "AGROVALOR SARL", c: 6 },
              { name: "Pharma 225", c: 4 },
              { name: "Officine de l'Espoir", c: 3 },
              { name: "Santé Plus Cocody", c: 3 },
            ].map((e) => (
              <div
                key={e.name}
                className="flex items-center justify-between text-xs"
              >
                <span className="text-ink-700 truncate">{e.name}</span>
                <span className="font-semibold text-ink-900 tabular-nums flex-shrink-0">
                  {e.c}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="font-semibold text-ink-900 text-sm mb-3">
            Motifs de rejet
          </h3>
          <div className="space-y-2.5">
            {[
              { l: "Distance réglementaire non respectée", v: 12, c: "rose" },
              { l: "Pièces manquantes / illisibles", v: 8, c: "amber" },
              { l: "Diplôme non reconnu", v: 5, c: "amber" },
              { l: "Surface du local insuffisante", v: 3, c: "ink" },
            ].map((m) => (
              <div key={m.l}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-ink-700 truncate flex-1 pr-2">
                    {m.l}
                  </span>
                  <span className="font-semibold text-ink-900 tabular-nums">
                    {m.v}
                  </span>
                </div>
                <div className="h-1 rounded-full bg-ink-100">
                  <div
                    className={cx(
                      "h-full rounded-full",
                      m.c === "rose"
                        ? "bg-rose-500"
                        : m.c === "amber"
                          ? "bg-amber-500"
                          : "bg-ink-400",
                    )}
                    style={{ width: `${(m.v / 12) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </aside>
    </div>
  );
}

// ─── History ──────────────────────────────────────────────────────────────

function HistoryTab() {
  const events = [
    {
      ts: "12 mai 2026",
      author: "S. Konaté",
      action: "Frais administratifs mis à jour",
      detail: "200 000 XOF → 250 000 XOF (Arrêté ministériel 2026-127)",
    },
    {
      ts: "4 mars 2026",
      author: "A. Diallo",
      action: "Nouvelle pièce ajoutée",
      detail: "Engagement écrit de respect des horaires de garde",
    },
    {
      ts: "11 nov. 2025",
      author: "S. Konaté",
      action: "Workflow mis à jour vers v3.0",
      detail: "Ajout étape « Convocation commission »",
    },
    {
      ts: "5 sept. 2025",
      author: "A. Diallo",
      action: "Licence créée",
      detail: "Version initiale publiée au catalogue",
    },
  ];

  return (
    <ol className="space-y-3">
      {events.map((e, i) => (
        <li
          key={i}
          className="flex gap-3 rounded-lg border border-ink-200 bg-white p-3"
        >
          <div className="h-9 w-9 rounded-md bg-brand-50 text-brand-600 flex items-center justify-center flex-shrink-0">
            <Icons.Edit size={14} />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-ink-900 text-sm">
                {e.action}
              </span>
              <span className="text-[11px] text-ink-500 tabular-nums">
                {e.ts}
              </span>
            </div>
            <div className="text-xs text-ink-600 mt-0.5">{e.detail}</div>
            <div className="text-[10px] text-ink-400 mt-1">par {e.author}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}

// ─── Legal text (per licence: ministerial overrides) ─────────────────────

function LegalTab({ catKey }: { catKey: CategoryKey }) {
  return (
    <div className="space-y-6">
      {/* Inherited */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-bold text-ink-900 text-sm uppercase tracking-wider">
              Texte légal hérité de la catégorie {catKey}
            </h3>
            <p className="text-xs text-ink-500 mt-0.5">
              Cadre réglementaire commun à toutes les licences de cette
              catégorie.
            </p>
          </div>
          <Link
            href={`/admin/categories/${encodeURIComponent(catKey)}`}
            className="text-xs font-semibold text-brand-700 inline-flex items-center gap-1 hover:gap-2 transition-all"
          >
            <Icons.Lock size={11} /> Modifier dans la catégorie{" "}
            <Icons.ArrowUpRight size={11} />
          </Link>
        </div>
        <Card className="p-5 bg-ink-50/30 border-ink-200">
          <div className="grid md:grid-cols-2 gap-3 text-sm">
            <Info label="Décret de référence" value="Décret n° 2022-781" />
            <Info label="Date d'application" value="1er avril 2022" />
            <Info
              label="Loi cadre"
              value="Loi n° 2015-532 du 20 juillet 2015"
            />
          </div>
          <div className="mt-4 pt-4 border-t border-ink-200">
            <div className="text-[11px] uppercase tracking-widest text-ink-500 font-semibold mb-2">
              Mention légale standard (héritée)
            </div>
            <p className="text-xs text-ink-700 leading-relaxed bg-white border border-ink-100 rounded-md p-3 italic">
              La présente licence est délivrée conformément au décret n°
              2022-781 du 18 mars 2022 portant procédure de délivrance des
              licences et permis d&apos;affaires en République de Côte
              d&apos;Ivoire. Toute fausse déclaration entraîne la nullité…
            </p>
          </div>
        </Card>
      </section>

      {/* Specific overrides */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-bold text-ink-900 text-sm uppercase tracking-wider">
              Surcharges spécifiques à cette licence
            </h3>
            <p className="text-xs text-ink-500 mt-0.5">
              Arrêtés ministériels et clauses propres à cette licence
              (s&apos;ajoutent au texte de catégorie).
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <Field
            label="Arrêté ministériel d'application"
            required
            hint="Spécifique au métier de la licence"
          >
            <Input defaultValue="Arrêté 0428/MS du 12 avril 2023" />
          </Field>
          <Field label="Décret d'application complémentaire">
            <Input defaultValue="Décret 2018-225" />
          </Field>
        </div>

        <Field
          label="Clauses additionnelles propres à la licence"
          hint="Ajoutées à la mention légale standard sur le PDF délivré"
          className="mt-4"
        >
          <Textarea
            rows={5}
            defaultValue={`Le titulaire s'engage à exercer personnellement l'activité de pharmacien et à se conformer au Code de déontologie de l'Ordre des pharmaciens de Côte d'Ivoire.

La licence est limitée à l'établissement déclaré et n'autorise aucune extension ni création d'officine secondaire sans nouvelle demande.

Toute infraction aux articles 12 à 18 de la loi 2015-532 entraîne le retrait immédiat de la licence sur décision motivée du Ministre de la Santé.`}
          />
        </Field>

        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <Field
            label="Sanction spécifique"
            hint="Surcharge la sanction par défaut de la catégorie"
          >
            <Select defaultValue="retrait">
              <option value="amende">Amende administrative</option>
              <option value="suspension">Suspension temporaire</option>
              <option value="retrait">Retrait définitif de licence</option>
              <option value="penal">Poursuites pénales</option>
            </Select>
          </Field>
          <Field label="Autorité de tutelle spécifique">
            <Input defaultValue="Ordre des pharmaciens de Côte d'Ivoire" />
          </Field>
        </div>
      </section>

      <div className="rounded-lg bg-amber-50 border border-amber-200 p-3 flex items-start gap-2.5 text-xs text-amber-900">
        <Icons.AlertTriangle
          size={14}
          className="text-amber-700 mt-0.5 flex-shrink-0"
        />
        Le texte légal de la catégorie et les surcharges spécifiques sont{" "}
        <strong>concaténés</strong> sur la licence délivrée. Toute modification
        nécessite la validation du référent juridique CEPICI.
      </div>
    </div>
  );
}

// ─── Inheritance banner ───────────────────────────────────────────────────

function InheritanceBanner({ catKey }: { catKey: CategoryKey }) {
  const cat = LICENCE_CATEGORIES[catKey];
  return (
    <div className="rounded-xl border-2 border-brand-200 bg-gradient-to-r from-brand-50 to-white p-4 flex items-center gap-4">
      <div className="h-11 w-11 rounded-xl bg-brand-600 text-white flex items-center justify-center flex-shrink-0">
        <Icons.Layers size={20} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[10px] uppercase tracking-widest text-brand-700 font-bold">
            Héritage de catégorie
          </span>
          <CategoryPill cat={catKey} size="xs" />
        </div>
        <div className="text-sm font-semibold text-ink-900 mt-0.5">
          {cat.label}
        </div>
        <div className="text-xs text-ink-600 mt-0.5">
          Workflow ({cat.steps} étapes) · 9 pièces standards · Texte légal type
          · Templates formulaires — tous hérités de la catégorie.
        </div>
      </div>
      <Link href={`/admin/categories/${encodeURIComponent(catKey)}`}>
        <Button
          size="sm"
          variant="secondary"
          iconRight={Icons.ArrowUpRight}
        >
          Voir la catégorie
        </Button>
      </Link>
    </div>
  );
}

// ─── Helpers ──────────────────────────────────────────────────────────────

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
    <div className="bg-white rounded-lg border border-ink-200 p-3 flex items-center gap-2 min-w-[140px]">
      <div className="h-8 w-8 rounded-md bg-ink-50 text-ink-700 flex items-center justify-center">
        <Icon size={14} />
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-widest text-ink-500 font-semibold">
          {label}
        </div>
        <div className="text-sm font-bold text-ink-900 tabular-nums leading-none mt-0.5">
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

function Toggle({
  label,
  defaultChecked,
}: {
  label: string;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex items-center justify-between py-2 cursor-pointer group">
      <span className="text-sm text-ink-800 group-hover:text-brand-700 transition-colors">
        {label}
      </span>
      <input
        type="checkbox"
        defaultChecked={defaultChecked}
        className="h-4 w-7 appearance-none rounded-full bg-ink-200 checked:bg-emerald-500 transition-colors relative cursor-pointer"
      />
    </label>
  );
}

function StatusPill({
  status,
}: {
  status: "active" | "draft" | "disabled";
}) {
  const map = {
    active: { label: "Active", c: "bg-emerald-50 text-emerald-700", dot: "bg-emerald-500" },
    draft: { label: "Brouillon", c: "bg-amber-50 text-amber-700", dot: "bg-amber-500" },
    disabled: { label: "Désactivée", c: "bg-ink-100 text-ink-700", dot: "bg-ink-400" },
  } as const;
  const s = map[status];
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
        s.c,
      )}
    >
      <span className={cx("h-1.5 w-1.5 rounded-full", s.dot)} />
      {s.label}
    </span>
  );
}

function SLABlock({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="rounded-xl border border-ink-200 bg-white p-4">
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

function KpiTile({
  label,
  value,
  delta,
  tone,
}: {
  label: string;
  value: string;
  delta: string;
  tone: "brand" | "emerald" | "indigo" | "amber";
}) {
  const toneMap: Record<string, string> = {
    brand: "text-brand-700",
    emerald: "text-emerald-700",
    indigo: "text-indigo-700",
    amber: "text-amber-700",
  };
  return (
    <div className="rounded-xl border border-ink-200 bg-white p-4">
      <div className="text-xs text-ink-500 font-medium">{label}</div>
      <div
        className={cx("mt-2 text-2xl font-bold tabular-nums", toneMap[tone])}
      >
        {value}
      </div>
      <div className="text-[10px] font-bold text-emerald-700 mt-0.5">
        {delta}
      </div>
    </div>
  );
}
