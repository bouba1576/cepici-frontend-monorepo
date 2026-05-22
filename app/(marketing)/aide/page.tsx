"use client";

import { useState } from "react";
import {
  Card,
  Button,
  Input,
  Field,
} from "@/components/ui";
import { Icons, type IconComponent, type IconName } from "@/components/icons";
import { cx } from "@/lib/cx";

type HelpCategoryId =
  | "getting-started"
  | "account"
  | "submission"
  | "renewal"
  | "tracking"
  | "payment"
  | "complaint"
  | "verify";

const HELP_CATEGORIES: {
  id: HelpCategoryId;
  title: string;
  subtitle: string;
  icon: IconName;
  count: number;
}[] = [
  {
    id: "getting-started",
    title: "Premiers pas",
    subtitle: "Tout ce qu'il faut savoir avant de commencer.",
    icon: "Sparkles",
    count: 8,
  },
  {
    id: "account",
    title: "Mon compte",
    subtitle: "Gestion de votre espace investisseur.",
    icon: "User",
    count: 6,
  },
  {
    id: "submission",
    title: "Soumettre une demande",
    subtitle: "Wizard, pièces, paiement, suivi.",
    icon: "FilePlus",
    count: 12,
  },
  {
    id: "renewal",
    title: "Renouvellement",
    subtitle: "Anticiper et renouveler une licence active.",
    icon: "RefreshCw",
    count: 7,
  },
  {
    id: "tracking",
    title: "Suivi & notifications",
    subtitle: "Comprendre l'état de votre dossier.",
    icon: "Activity",
    count: 5,
  },
  {
    id: "payment",
    title: "Paiement & facturation",
    subtitle: "Modes de paiement, factures, remboursements.",
    icon: "CreditCard",
    count: 4,
  },
  {
    id: "complaint",
    title: "Réclamations",
    subtitle: "Voies de recours et gestion des litiges.",
    icon: "Gavel",
    count: 3,
  },
  {
    id: "verify",
    title: "Vérification publique",
    subtitle: "Authentifier une licence avec le QR Code.",
    icon: "QrCode",
    count: 2,
  },
];

type Article = {
  title: string;
  body: string;
  short?: string;
  bullets?: string[];
};

const HELP_ARTICLES: Record<HelpCategoryId, Article[]> = {
  "getting-started": [
    {
      title: "Qu'est-ce qu'e.Licences ?",
      body: "e.Licences est la plateforme officielle du gouvernement ivoirien permettant aux opérateurs économiques de soumettre, suivre et renouveler leurs demandes de licences et permis d'affaires auprès de l'ensemble des administrations partenaires (22 ministères). C'est un guichet numérique unique, gratuit, sécurisé et disponible 24/7.",
    },
    {
      title: "Qui peut utiliser e.Licences ?",
      body: "Toute personne morale (SARL, SA, SAS, entreprise individuelle) inscrite au Registre du Commerce et du Crédit Mobilier (RCCM) ivoirien, ainsi que les personnes physiques exerçant une activité libérale réglementée. Les investisseurs étrangers peuvent également créer un compte spécifique « diaspora ».",
    },
    {
      title: "Quelles sont les démarches disponibles ?",
      body: "386 licences référencées couvrant 13 natures de démarches (licence, permis, agrément, habilitation, accréditation, attestation, visa, autorisation, certificat, etc.) dans tous les secteurs économiques.",
      bullets: [
        "Nouvelles demandes",
        "Renouvellements automatiques",
        "Réclamations et recours",
        "Vérification publique d'authenticité",
      ],
    },
  ],
  account: [
    {
      title: "Comment créer mon compte ?",
      body: "L'inscription s'effectue en 3 étapes : choix du type de compte, saisie de votre RCCM (vos données légales sont auto-récupérées), vérification de votre email par code à 6 chiffres. Comptez moins de 5 minutes.",
    },
    {
      title: "J'ai oublié mon mot de passe",
      body: "Sur la page de connexion, cliquez sur « Mot de passe oublié ? ». Un lien de réinitialisation vous est envoyé sur votre email professionnel enregistré.",
    },
    {
      title: "Comment modifier mes informations ?",
      body: "Depuis votre tableau de bord, rubrique « Mon profil ». Les informations légales (RCCM, raison sociale) sont en lecture seule — toute modification doit passer par la mise à jour de votre RCCM.",
    },
  ],
  submission: [
    {
      title: "Combien de temps pour préparer ma demande ?",
      body: "En moyenne 25 — 45 minutes pour une première demande, dont la majeure partie est consacrée au téléversement des pièces. Vous pouvez sauvegarder un brouillon et reprendre plus tard.",
    },
    {
      title: "Quelles sont les pièces obligatoires ?",
      body: "Elles varient selon la licence et sont précisées sur la fiche détaillée. Toujours obligatoires : statuts à jour, RCCM, attestation fiscale, casier judiciaire du dirigeant. Selon la catégorie, s'ajoutent diplômes, plans, baux, etc.",
    },
    {
      title: "Que se passe-t-il si j'oublie une pièce ?",
      body: "Le système bloque la soumission tant qu'une pièce obligatoire manque. Si l'instructeur juge ultérieurement une pièce illisible, votre dossier passe en « Complément requis » et vous disposez de 10 jours ouvrés pour corriger.",
    },
  ],
  renewal: [
    {
      title: "Quand vais-je recevoir le rappel de renouvellement ?",
      body: "Selon la catégorie : à J-90 et J-15 pour les cat. C et D (qui demandent inspection ou commission), à J-60 et J-15 pour les cat. A et B. Les rappels sont envoyés par email.",
    },
    {
      title: "Le formulaire de renouvellement est-il identique ?",
      body: "Non. Chaque licence dispose d'un formulaire de renouvellement spécifique, pré-rempli avec vos données actuelles. Vous n'avez qu'à actualiser ce qui a changé.",
    },
  ],
  tracking: [
    {
      title: "Comment savoir où en est mon dossier ?",
      body: "Depuis votre tableau de bord, ouvrez le dossier concerné. Vous y trouverez une timeline complète avec chaque étape, les acteurs intervenus et la prochaine étape attendue.",
    },
    {
      title: "À quelle fréquence sont envoyées les notifications ?",
      body: "Une notification email est envoyée à chaque transition d'état significative : soumission, accusé de réception, complément requis, inspection planifiée, commission, signature, délivrance.",
    },
  ],
  payment: [
    {
      title: "Quels moyens de paiement sont acceptés ?",
      body: "Mobile money (Orange Money, MTN Mobile Money, Wave) et cartes bancaires via Paysecurhb. Virement Trésor public ivoirien via Tresorpay. Le paiement physique reste possible en guichet pour certaines administrations.",
    },
    {
      title: "Comment obtenir une facture ?",
      body: "Une facture est automatiquement générée et envoyée par email après chaque paiement confirmé. Vous pouvez aussi la télécharger depuis votre espace, rubrique « Mes factures ».",
    },
  ],
  complaint: [
    {
      title: "Dans quel cas déposer une réclamation ?",
      body: "Si le délai réglementaire est dépassé, si vous constatez une erreur sur votre licence, si vous contestez une décision de rejet, ou pour tout litige relatif à votre dossier.",
    },
  ],
  verify: [
    {
      title: "Comment vérifier l'authenticité d'une licence ?",
      body: "Toute licence officielle e.Licences porte un QR Code et un code de vérification à 4 caractères. Scannez ou saisissez ce code sur la page « Vérifier une licence » pour obtenir une confirmation immédiate.",
    },
  ],
};

export default function AidePage() {
  const [category, setCategory] = useState<HelpCategoryId>("getting-started");
  const [openFaq, setOpenFaq] = useState<number>(-1);

  const currentCat = HELP_CATEGORIES.find((c) => c.id === category)!;
  const articles = HELP_ARTICLES[category] ?? [];

  return (
    <>
      {/* Hero with big search */}
      <section className="relative bg-gradient-to-br from-ink-900 via-brand-900 to-ink-900 text-white py-20 overflow-hidden">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-accent-500/15 blur-3xl" />
        <div className="max-w-3xl mx-auto px-6 relative text-center">
          <div className="text-xs uppercase tracking-widest text-lime-300 font-bold mb-3 flex items-center justify-center gap-2">
            <Icons.HelpCircle size={12} />
            Centre d&apos;aide e.Licences
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            Comment pouvons-nous
            <br />
            <span className="text-lime-400">vous aider ?</span>
          </h1>

          <div className="mt-8 relative max-w-2xl mx-auto">
            <Icons.Search
              size={20}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-ink-400"
            />
            <input
              type="text"
              placeholder="Posez votre question, ex. « Comment renouveler ma licence ? »"
              className="w-full h-14 pl-14 pr-32 rounded-2xl bg-white text-base text-ink-900 placeholder:text-ink-400 focus:outline-none shadow-pop"
            />
            <button
              type="button"
              className="absolute right-2 top-2 h-10 px-4 rounded-xl bg-brand-600 text-white text-sm font-semibold hover:bg-brand-700"
            >
              Rechercher
            </button>
          </div>

          <div className="mt-5 flex items-center gap-2 flex-wrap justify-center text-xs">
            <span className="text-ink-400 uppercase tracking-wider">
              Questions populaires :
            </span>
            {[
              "Créer mon compte",
              "Suivre mon dossier",
              "Renouveler une licence",
              "Vérifier un QR Code",
            ].map((q) => (
              <button
                key={q}
                type="button"
                className="text-white bg-white/10 backdrop-blur border border-white/20 hover:bg-white/20 px-2.5 py-1 rounded-full"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Quick channels */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <div className="text-xs uppercase tracking-widest text-brand-700 font-bold mb-2">
              Canaux d&apos;assistance
            </div>
            <h2 className="text-3xl font-bold text-ink-900 tracking-tight">
              Plusieurs façons d&apos;obtenir de l&apos;aide
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <ChannelCard
              icon={Icons.Phone}
              title="Centre d'appel"
              desc="Lun. — Ven. de 8h à 18h"
              cta="+225 27 20 24 60 00"
              tone="brand"
            />
            <ChannelCard
              icon={Icons.Mail}
              title="Email"
              desc="Réponse sous 24h ouvrées"
              cta="info@elicences.ci"
              tone="indigo"
            />
            <ChannelCard
              icon={Icons.Building}
              title="Guichet CEPICI"
              desc="Plateau · Abidjan"
              cta="Voir les horaires"
              tone="amber"
            />
            <ChannelCard
              icon={Icons.Send}
              title="Tchat en direct"
              desc="Lun. — Ven. de 9h à 17h"
              cta="Démarrer une discussion"
              tone="emerald"
            />
          </div>
        </div>
      </section>

      {/* Knowledge base */}
      <section className="py-16 bg-ink-50/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <div className="text-xs uppercase tracking-widest text-brand-700 font-bold mb-2">
              Base de connaissances
            </div>
            <h2 className="text-3xl font-bold text-ink-900 tracking-tight">
              Parcourez par catégorie
            </h2>
          </div>

          <div className="grid lg:grid-cols-4 gap-6">
            <aside className="lg:col-span-1">
              <div className="lg:sticky lg:top-28">
                <div className="text-[10px] uppercase tracking-widest text-ink-500 font-bold mb-3">
                  Thèmes
                </div>
                <div className="space-y-1">
                  {HELP_CATEGORIES.map((c) => {
                    const Icon = Icons[c.icon] as IconComponent;
                    const active = c.id === category;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          setCategory(c.id);
                          setOpenFaq(-1);
                        }}
                        className={cx(
                          "w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors",
                          active
                            ? "bg-brand-600 text-white"
                            : "hover:bg-white text-ink-700 border border-transparent hover:border-ink-200",
                        )}
                      >
                        <Icon
                          size={16}
                          className={active ? "" : "text-ink-500"}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold leading-tight">
                            {c.title}
                          </div>
                          <div
                            className={cx(
                              "text-[10px] mt-0.5",
                              active ? "text-brand-100" : "text-ink-500",
                            )}
                          >
                            {c.count} articles
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>

            <div className="lg:col-span-3">
              <Card className="overflow-hidden">
                <div className="px-6 py-5 border-b border-ink-100 bg-ink-50/40">
                  <h3 className="text-xl font-bold text-ink-900">
                    {currentCat.title}
                  </h3>
                  <p className="text-sm text-ink-500 mt-1">
                    {currentCat.subtitle}
                  </p>
                </div>
                <div className="divide-y divide-ink-100">
                  {articles.map((a, i) => (
                    <div key={i}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                        className="w-full px-6 py-4 flex items-center justify-between gap-3 hover:bg-ink-50/40 text-left transition-colors"
                      >
                        <div className="flex items-start gap-3 flex-1 min-w-0">
                          <div className="h-7 w-7 rounded-md bg-brand-50 text-brand-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Icons.FileText size={13} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-semibold text-ink-900">
                              {a.title}
                            </div>
                            {openFaq !== i && (
                              <div className="text-sm text-ink-500 mt-1 line-clamp-1">
                                {a.short || a.body.split(".")[0] + "."}
                              </div>
                            )}
                          </div>
                        </div>
                        <Icons.ChevronDown
                          size={16}
                          className={cx(
                            "text-ink-400 transition-transform flex-shrink-0",
                            openFaq === i && "rotate-180",
                          )}
                        />
                      </button>
                      {openFaq === i && (
                        <div className="px-6 pb-5 ml-11 text-sm text-ink-700 leading-relaxed fade-up">
                          {a.body}
                          {a.bullets && (
                            <ul className="mt-3 space-y-1.5">
                              {a.bullets.map((b, j) => (
                                <li
                                  key={j}
                                  className="flex items-start gap-2"
                                >
                                  <Icons.Check
                                    size={13}
                                    className="text-emerald-600 mt-0.5 flex-shrink-0"
                                  />
                                  {b}
                                </li>
                              ))}
                            </ul>
                          )}
                          <div className="mt-4 pt-4 border-t border-ink-100 flex items-center gap-4 text-xs text-ink-500">
                            <span>Cet article a-t-il été utile ?</span>
                            <button
                              type="button"
                              className="hover:text-emerald-700 inline-flex items-center gap-1"
                            >
                              👍 Oui
                            </button>
                            <button
                              type="button"
                              className="hover:text-rose-700 inline-flex items-center gap-1"
                            >
                              👎 Non
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Video tutorials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
            <div>
              <div className="text-xs uppercase tracking-widest text-brand-700 font-bold mb-2">
                Tutoriels vidéo
              </div>
              <h2 className="text-3xl font-bold text-ink-900 tracking-tight">
                Apprenez en regardant
              </h2>
            </div>
            <a
              href="#"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:gap-2.5 transition-all"
            >
              Chaîne YouTube e.Licences <Icons.ArrowUpRight size={14} />
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                t: "Créer son compte en 3 minutes",
                d: "Présentation pas-à-pas de l'inscription avec RCCM.",
                duration: "3:24",
              },
              {
                t: "Soumettre sa première demande",
                d: "Du choix de la licence au paiement, le wizard complet.",
                duration: "7:12",
              },
              {
                t: "Renouveler avec le pré-remplissage",
                d: "Comment économiser 80% du temps lors d'un renouvellement.",
                duration: "4:48",
              },
            ].map((v, i) => (
              <button
                key={i}
                type="button"
                className="text-left rounded-2xl border border-ink-200 overflow-hidden hover:shadow-card hover:-translate-y-0.5 transition-all group"
              >
                <div className="aspect-video bg-gradient-to-br from-ink-900 to-brand-900 relative flex items-center justify-center">
                  <div className="absolute inset-0 ph-stripes-dark opacity-30" />
                  <div className="h-16 w-16 rounded-full bg-white/90 flex items-center justify-center text-brand-700 group-hover:scale-110 transition-transform">
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-6 w-6 ml-1"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs font-mono px-2 py-1 rounded">
                    {v.duration}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-ink-900 group-hover:text-brand-700 transition-colors">
                    {v.t}
                  </h3>
                  <p className="text-sm text-ink-600 mt-1">{v.d}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Downloads */}
      <section className="py-16 bg-ink-50/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <div className="text-xs uppercase tracking-widest text-brand-700 font-bold mb-2">
              Documents à télécharger
            </div>
            <h2 className="text-3xl font-bold text-ink-900 tracking-tight">
              Guides &amp; ressources
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {[
              {
                t: "Guide utilisateur — Investisseur",
                size: "2,4 Mo · PDF",
                d: "Manuel complet pour utiliser e.Licences en tant qu'opérateur économique.",
              },
              {
                t: "Référentiel des 386 licences (à jour)",
                size: "1,8 Mo · PDF",
                d: "Catalogue détaillé : conditions, pièces, délais, frais et textes légaux.",
              },
              {
                t: "Charte graphique des licences délivrées",
                size: "5,1 Mo · PDF",
                d: "Spécifications des licences PDF : en-tête, signature, QR Code, sécurité.",
              },
              {
                t: "Conditions générales d'utilisation v2.0",
                size: "180 Ko · PDF",
                d: "Document légal applicable à tous les utilisateurs de la plateforme.",
              },
              {
                t: "API publique de vérification — OpenAPI 3.0",
                size: "JSON · 64 Ko",
                d: "Spécification technique pour intégrer la vérification dans vos systèmes.",
              },
              {
                t: "Statistiques publiques 2025 — rapport annuel",
                size: "4,3 Mo · PDF",
                d: "Synthèse des indicateurs et faits marquants de l'année 2025.",
              },
            ].map((d, i) => (
              <button
                key={i}
                type="button"
                className="flex items-start gap-3 p-4 rounded-xl border border-ink-200 bg-white hover:border-brand-300 hover:shadow-card text-left transition-all group"
              >
                <div className="h-11 w-11 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                  <Icons.FileText size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-ink-900 group-hover:text-brand-700 transition-colors">
                    {d.t}
                  </div>
                  <div className="text-xs text-ink-500 mt-0.5">{d.d}</div>
                  <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-medium text-ink-600">
                    <Icons.Download size={11} /> {d.size}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <Card className="p-8 border-brand-200">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="text-xs uppercase tracking-widest text-brand-700 font-bold mb-2">
                  Vous n&apos;avez pas trouvé ?
                </div>
                <h2 className="text-2xl font-bold text-ink-900 tracking-tight">
                  Contactez l&apos;équipe d&apos;assistance.
                </h2>
                <p className="mt-3 text-ink-600 leading-relaxed">
                  Nos agents répondent sous 24h ouvrées. Pour les demandes
                  urgentes, privilégiez le téléphone.
                </p>

                <div className="mt-6 space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <Icons.Phone size={14} className="text-brand-700" />
                    <span>+225 27 20 24 60 00</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Icons.Mail size={14} className="text-brand-700" />
                    <span>info@elicences.ci</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Icons.MapPin size={14} className="text-brand-700" />
                    <span>
                      5e étage Immeuble Memnanou, Bd Clozel, Plateau, Abidjan
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Prénom">
                    <Input placeholder="Kouamé" />
                  </Field>
                  <Field label="Nom">
                    <Input placeholder="N'Guessan" />
                  </Field>
                </div>
                <Field label="Email">
                  <Input type="email" placeholder="vous@email.ci" />
                </Field>
                <Field label="Sujet">
                  <select className="w-full h-10 px-3 bg-white border border-ink-200 rounded-md text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500">
                    <option>Question sur une démarche</option>
                    <option>Problème technique</option>
                    <option>Suggestion d&apos;amélioration</option>
                    <option>Autre</option>
                  </select>
                </Field>
                <Field label="Message">
                  <textarea
                    rows={4}
                    className="w-full px-3 py-2 bg-white border border-ink-200 rounded-md text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                    placeholder="Décrivez votre demande…"
                  />
                </Field>
                <Button size="lg" className="w-full" iconRight={Icons.Send}>
                  Envoyer le message
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}

function ChannelCard({
  icon: Icon,
  title,
  desc,
  cta,
  tone,
}: {
  icon: IconComponent;
  title: string;
  desc: string;
  cta: string;
  tone: "brand" | "indigo" | "amber" | "emerald";
}) {
  const colors: Record<string, string> = {
    brand: "bg-brand-50 text-brand-700",
    indigo: "bg-indigo-50 text-indigo-700",
    amber: "bg-amber-50 text-amber-700",
    emerald: "bg-emerald-50 text-emerald-700",
  };
  return (
    <button
      type="button"
      className="text-left rounded-2xl border border-ink-200 p-6 hover:border-brand-300 hover:shadow-card transition-all group"
    >
      <div
        className={cx(
          "h-12 w-12 rounded-xl flex items-center justify-center mb-4",
          colors[tone],
        )}
      >
        <Icon size={20} />
      </div>
      <h3 className="font-bold text-ink-900">{title}</h3>
      <p className="text-xs text-ink-500 mt-0.5">{desc}</p>
      <div className="mt-3 text-sm font-semibold text-brand-700 inline-flex items-center gap-1 group-hover:gap-1.5 transition-all">
        {cta} <Icons.ArrowRight size={12} />
      </div>
    </button>
  );
}
