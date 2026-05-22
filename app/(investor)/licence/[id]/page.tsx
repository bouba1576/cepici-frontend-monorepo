"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Card,
  Button,
  PageHeader,
  CategoryPill,
  Tabs,
  type Tab,
} from "@/components/ui";
import { Icons } from "@/components/icons";
import { useState } from "react";
import { cx } from "@/lib/cx";
import {
  LICENCE_CATALOG,
  LICENCE_CATEGORIES,
  REQUIRED_DOCS,
  WORKFLOW_D_SYS,
} from "@/lib/mock-data";

export default function LicenceDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const licence =
    LICENCE_CATALOG.find((l) => l.id === params.id) || LICENCE_CATALOG[0];
  const category = LICENCE_CATEGORIES[licence.category];
  const [tab, setTab] = useState("overview");

  const tabs: Tab[] = [
    { id: "overview", label: "Aperçu" },
    { id: "docs", label: "Pièces requises", count: REQUIRED_DOCS.length },
    { id: "workflow", label: "Processus", count: category.steps },
    { id: "fees", label: "Tarification" },
    { id: "faq", label: "FAQ" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb={[
          { label: "Catalogue", href: "/catalog" },
          { label: licence.libelle },
        ]}
        title={licence.libelle}
        subtitle={`${licence.ministere} · Référence ${licence.code}`}
        eyebrow={category.label}
        actions={
          <Button
            size="lg"
            icon={Icons.FilePlus}
            onClick={() => router.push(`/wizard/${licence.id}`)}
          >
            Soumettre une demande
          </Button>
        }
      />

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-0 overflow-hidden">
          <div className="p-6 pb-0">
            <Tabs tabs={tabs} current={tab} onChange={setTab} />
          </div>

          <div className="p-6">
            {tab === "overview" && (
              <div className="space-y-5">
                <Section title="Description">
                  <p className="text-sm text-ink-700 leading-relaxed">
                    Cette {licence.libelle.toLowerCase()} permet d&apos;exercer
                    légalement l&apos;activité encadrée par le{" "}
                    {licence.ministere}. Elle est obligatoire avant tout début
                    d&apos;activité et doit être renouvelée avant son
                    expiration.
                  </p>
                </Section>

                <Section title="Conditions d'éligibilité">
                  <ul className="text-sm text-ink-700 space-y-2">
                    {[
                      "Être une entreprise immatriculée au RCCM en Côte d'Ivoire",
                      "Justifier d'un capital social minimum conforme à la réglementation",
                      "Avoir un siège social déclaré sur le territoire ivoirien",
                      "Présenter un représentant légal qualifié pour l'activité",
                    ].map((c) => (
                      <li key={c} className="flex items-start gap-2">
                        <Icons.Check
                          size={14}
                          className="text-brand-600 mt-0.5 flex-shrink-0"
                        />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </Section>

                <Section title="Cadre réglementaire">
                  <div className="text-sm text-ink-700 space-y-2">
                    <p>
                      Décret 2022-781 portant procédure de délivrance des
                      licences et permis d&apos;affaires.
                    </p>
                    <p>
                      Arrêté ministériel n° 0428/{licence.ministere} fixant les
                      conditions techniques d&apos;exercice.
                    </p>
                  </div>
                </Section>
              </div>
            )}

            {tab === "docs" && (
              <div className="space-y-3">
                {REQUIRED_DOCS.map((d) => (
                  <div
                    key={d.id}
                    className="flex items-center gap-3 rounded-lg border border-ink-200 p-3 bg-white"
                  >
                    <div className="h-9 w-9 rounded-md bg-brand-50 text-brand-600 flex items-center justify-center">
                      <Icons.FileText size={16} />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm text-ink-800 flex items-center gap-1">
                        {d.name}
                        {d.required && (
                          <span className="text-rose-500">*</span>
                        )}
                      </div>
                      <div className="text-[11px] text-ink-500">
                        {d.required
                          ? "Obligatoire"
                          : "Recommandé — accélère l'instruction"}
                      </div>
                    </div>
                  </div>
                ))}
                <div className="rounded-lg bg-brand-50/50 border border-brand-100 p-3 text-xs text-brand-900 flex items-start gap-2">
                  <Icons.Info
                    size={12}
                    className="text-brand-600 mt-0.5 flex-shrink-0"
                  />
                  Les pièces marquées d&apos;un astérisque sont obligatoires.
                  Vous pourrez les téléverser lors de l&apos;étape « Pièces
                  justificatives » du wizard.
                </div>
              </div>
            )}

            {tab === "workflow" && (
              <div className="space-y-3">
                <p className="text-sm text-ink-600 mb-4">
                  Le circuit complet en {category.steps} étapes :
                </p>
                {WORKFLOW_D_SYS.slice(0, category.steps).map((w, i) => (
                  <div
                    key={w.id}
                    className="flex items-center gap-3 rounded-lg border border-ink-200 p-3 bg-white"
                  >
                    <div className="h-8 w-8 rounded-md bg-ink-900 text-white text-xs font-bold flex items-center justify-center tabular-nums">
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm text-ink-800">
                        {w.label}
                      </div>
                      <div className="text-[11px] text-ink-500">
                        Par : {w.role}
                      </div>
                    </div>
                    <span
                      className={cx(
                        "text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded",
                        w.type === "task"
                          ? "bg-indigo-50 text-indigo-700"
                          : w.type === "auto"
                            ? "bg-ink-100 text-ink-700"
                            : "bg-brand-50 text-brand-700",
                      )}
                    >
                      {w.type}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {tab === "fees" && (
              <div className="rounded-xl border border-ink-200 p-6">
                <div className="text-xs uppercase tracking-widest text-ink-500 font-semibold">
                  Frais administratifs
                </div>
                <div className="mt-2 text-5xl font-bold text-ink-900 tabular-nums">
                  {licence.fees.toLocaleString("fr-FR")}{" "}
                  <span className="text-2xl text-ink-500">XOF</span>
                </div>
                <p className="mt-3 text-sm text-ink-600">
                  Frais à régler en ligne via Paysecurhb ou Tresorpay au moment
                  de la soumission du dossier.
                </p>
                <div className="mt-5 pt-5 border-t border-ink-100 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-ink-500 text-xs uppercase font-semibold">
                      Validité
                    </div>
                    <div className="text-ink-900 font-bold mt-0.5">
                      {Math.round(licence.validite / 365)} an
                      {licence.validite > 365 ? "s" : ""}
                    </div>
                  </div>
                  <div>
                    <div className="text-ink-500 text-xs uppercase font-semibold">
                      Délai indicatif
                    </div>
                    <div className="text-ink-900 font-bold mt-0.5">
                      {licence.delai} jours ouvrés
                    </div>
                  </div>
                </div>
              </div>
            )}

            {tab === "faq" && (
              <div className="space-y-3 text-sm">
                <FaqItem
                  q="Combien de temps après la délivrance dois-je commencer mon activité ?"
                  a="Vous disposez de 6 mois à compter de la date de délivrance pour démarrer effectivement l'activité, sauf mention contraire sur la licence."
                />
                <FaqItem
                  q="Que se passe-t-il en cas de transmission ou cession de l'entreprise ?"
                  a="Une demande de transfert de licence doit être déposée. La licence n'est pas automatiquement transférée."
                />
                <FaqItem
                  q="La licence est-elle valable sur tout le territoire ?"
                  a="Oui, sauf mention contraire. Certaines licences sont géographiquement restreintes (mines, certains transports)."
                />
              </div>
            )}
          </div>
        </Card>

        <aside className="space-y-4">
          <Card className="p-6">
            <div className="text-xs uppercase tracking-widest text-brand-700 font-bold mb-3">
              En bref
            </div>
            <dl className="space-y-3 text-sm">
              <Stat label="Catégorie" value={<CategoryPill cat={licence.category} />} />
              <Stat label="Délai" value={`${licence.delai} jours ouvrés`} />
              <Stat
                label="Frais"
                value={`${licence.fees.toLocaleString("fr-FR")} XOF`}
              />
              <Stat
                label="Validité"
                value={`${Math.round(licence.validite / 365)} an${licence.validite > 365 ? "s" : ""}`}
              />
              <Stat label="Étapes" value={`${category.steps} étapes`} />
              <Stat label="Popularité" value={"★".repeat(licence.popularity)} />
            </dl>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-brand-50 to-white">
            <Icons.Info size={20} className="text-brand-600 mb-3" />
            <h4 className="font-bold text-ink-900">Avant de commencer</h4>
            <p className="mt-2 text-sm text-ink-700 leading-relaxed">
              Préparez les pièces obligatoires en version numérique (PDF, JPG,
              PNG, max 10 Mo par fichier).
            </p>
            <Link
              href={`/wizard/${licence.id}`}
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:gap-2 transition-all"
            >
              Démarrer le wizard <Icons.ArrowRight size={12} />
            </Link>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="text-xs uppercase tracking-widest text-brand-700 font-bold mb-2">
        {title}
      </h3>
      {children}
    </div>
  );
}

function Stat({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between text-sm">
      <dt className="text-ink-500 text-xs uppercase tracking-wider font-semibold">
        {label}
      </dt>
      <dd className="font-bold text-ink-900">{value}</dd>
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-ink-200 rounded-lg">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-ink-50/40"
      >
        <span className="font-semibold text-ink-800">{q}</span>
        <Icons.ChevronDown
          size={14}
          className={cx(
            "text-ink-400 transition-transform",
            open && "rotate-180",
          )}
        />
      </button>
      {open && <div className="px-4 pb-4 text-ink-600 leading-relaxed">{a}</div>}
    </div>
  );
}
