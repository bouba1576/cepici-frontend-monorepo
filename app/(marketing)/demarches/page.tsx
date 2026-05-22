"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui";
import { Icons, type IconComponent } from "@/components/icons";
import { cx } from "@/lib/cx";
import { VitrinePreFooterCta } from "@/components/marketing/vitrine-chrome";

type TabId = "new" | "renew" | "compl" | "reclam" | "verify";

type Demarche = {
  tag: string;
  title: string;
  intro: string;
  prereq: { t: string; d: string }[];
  steps: { t: string; d: string; duration?: string; bullets?: string[] }[];
  faq: { q: string; a: string }[];
  cta: { tag: string; title: string; desc: string; action: string };
  ctaHref: string;
};

const DEMARCHE_CONTENT: Record<TabId, Demarche> = {
  new: {
    tag: "Démarche · La plus courante",
    title: "Soumettre une nouvelle demande de licence",
    intro:
      "Tout opérateur économique souhaitant exercer une activité réglementée en Côte d'Ivoire doit obtenir une licence ou un agrément. e.Licences vous permet de soumettre votre demande en quelques minutes, sans déplacement, et de suivre son instruction en temps réel jusqu'à délivrance.",
    prereq: [
      {
        t: "Compte e.Licences activé",
        d: "Création gratuite avec votre RCCM ivoirien.",
      },
      {
        t: "Pièces justificatives scannées",
        d: "PDF / JPG / PNG · 10 Mo max par fichier.",
      },
      {
        t: "Moyen de paiement",
        d: "Mobile money, carte bancaire ou compte Trésor.",
      },
      {
        t: "Choix de la licence",
        d: "Consultez d'abord le catalogue pour identifier la bonne démarche.",
      },
    ],
    steps: [
      {
        t: "Identifiez votre licence",
        d: "Parcourez le catalogue par secteur ou ministère pour trouver la licence adaptée à votre activité. Consultez la fiche détaillée pour connaître la liste des pièces, le délai réglementaire et les frais.",
        duration: "5 — 10 min",
        bullets: [
          "Le catalogue contient 386 licences référencées",
          "Les fiches indiquent la catégorie (A, B, C ou D), le ministère et la durée de validité",
        ],
      },
      {
        t: "Remplissez le formulaire en ligne",
        d: "Le formulaire est généré dynamiquement selon la licence choisie. Vos informations d'entreprise sont pré-remplies. Vous pouvez sauvegarder en brouillon et revenir plus tard.",
        duration: "15 — 30 min",
        bullets: [
          "Validation des champs en temps réel",
          "Sauvegarde automatique du brouillon",
        ],
      },
      {
        t: "Téléversez vos pièces",
        d: "Téléversez les pièces obligatoires et facultatives indiquées sur la fiche. Le système vérifie automatiquement le format et la taille avant la soumission.",
        duration: "5 — 15 min",
        bullets: [
          "Aperçu de chaque pièce dans la plateforme",
          "Le système bloque la soumission si une pièce obligatoire manque",
        ],
      },
      {
        t: "Payez les frais administratifs",
        d: "Le paiement est requis avant transmission effective à l'administration. Vous serez redirigé vers la passerelle sécurisée Paysecurhb ou Tresorpay.",
        duration: "2 — 5 min",
        bullets: [
          "Mobile money · carte bancaire · Trésor public",
          "Confirmation par email immédiate",
        ],
      },
      {
        t: "Suivez l'instruction en temps réel",
        d: "Votre dossier est assigné à un instructeur selon la règle FIFO. Vous recevez une notification par email à chaque transition d'état importante.",
        duration: "Variable selon la catégorie",
        bullets: [
          "Catégorie A : 5 jours ouvrés",
          "Catégorie B : 21 jours",
          "Catégorie C : 30 — 35 jours",
          "Catégorie D : 45 — 60 jours",
        ],
      },
      {
        t: "Recevez votre licence signée",
        d: "Une fois la signature électronique apposée, vous recevez votre licence en PDF avec QR Code de vérification, directement par email et téléchargeable depuis votre espace.",
        duration: "Immédiat après signature",
        bullets: [
          "Licence officielle infalsifiable",
          "QR Code permettant la vérification publique",
        ],
      },
    ],
    faq: [
      {
        q: "Combien coûte une nouvelle demande ?",
        a: "Les frais varient selon la licence et sont affichés clairement sur la fiche détaillée avant que vous ne lanciez votre demande. Ils vont de 30 000 XOF (Cat. A simple) à 500 000 XOF (Cat. D complexe, comme les mines artisanales).",
      },
      {
        q: "Puis-je interrompre et reprendre plus tard ?",
        a: "Oui. À tout moment du wizard, cliquez sur « Sauvegarder le brouillon ». Votre dossier sera conservé dans votre espace personnel jusqu'à ce que vous le reprenniez ou le supprimiez.",
      },
      {
        q: "Que faire si mon dossier est rejeté ?",
        a: "Tout rejet est motivé par écrit (règle de gestion RG-03). Vous pouvez corriger les éléments cités et soumettre une nouvelle demande, ou déposer un recours via la rubrique « Réclamations ».",
      },
    ],
    cta: {
      tag: "Prêt à démarrer ?",
      title: "Soumettre ma demande maintenant",
      desc: "Connectez-vous à votre espace pour démarrer le wizard.",
      action: "Démarrer le wizard",
    },
    ctaHref: "/signup",
  },

  renew: {
    tag: "Démarche périodique",
    title: "Renouveler une licence existante",
    intro:
      "Toute licence a une durée de validité limitée (1 à 5 ans selon la catégorie). e.Licences vous prévient automatiquement à J-90, J-60 et J-15 avant l'échéance, et vous propose un formulaire pré-rempli avec vos données actuelles. Vous n'avez qu'à actualiser ce qui a changé.",
    prereq: [
      {
        t: "Compte e.Licences avec licence active",
        d: "Votre licence à renouveler doit avoir été délivrée via e.Licences ou enregistrée dans la GED.",
      },
      {
        t: "Pièces sujettes à péremption",
        d: "Casier judiciaire, certificat de salubrité, attestation fiscale — moins de 3 à 6 mois.",
      },
      {
        t: "Mise à jour des informations légales",
        d: "Si des éléments de votre entreprise ont changé (siège, dirigeants, capital).",
      },
    ],
    steps: [
      {
        t: "Recevez le rappel automatique",
        d: "À J-90 (cat. C/D) ou J-60 (cat. A/B), un email vous est envoyé. Un second rappel arrive à J-15. Vous pouvez aussi anticiper depuis votre espace.",
        duration: "Automatique",
      },
      {
        t: "Confirmez les éléments inchangés",
        d: "Une revue rapide des informations actuelles vous est présentée. Cochez les blocs « Inchangé » ou marquez ceux à modifier.",
        duration: "2 — 5 min",
      },
      {
        t: "Actualisez les champs modifiés",
        d: "Seuls les éléments marqués comme « à modifier » à l'étape précédente vous sont demandés, avec rappel de l'ancienne valeur barrée.",
        duration: "5 — 10 min",
      },
      {
        t: "Re-téléversez les pièces périssables",
        d: "Les pièces toujours valides sont automatiquement reprises de votre dossier initial. Seules celles à péremption sont à renouveler.",
        duration: "5 — 10 min",
      },
      {
        t: "Confirmez et payez",
        d: "Vérifiez la synthèse complète, puis réglez les frais de renouvellement (identiques à la délivrance initiale).",
        duration: "2 min",
      },
    ],
    faq: [
      {
        q: "Quand dois-je lancer le renouvellement ?",
        a: "Idéalement dès réception du 1er rappel : J-90 pour les Cat. C et D (qui demandent inspection et/ou commission), J-60 pour les Cat. A et B. Cela vous laisse le temps de traverser le circuit avant l'échéance.",
      },
      {
        q: "Ma licence actuelle reste-t-elle valable pendant le renouvellement ?",
        a: "Oui, votre licence en cours reste valable jusqu'à la délivrance de la nouvelle ou à son expiration. Pour éviter toute interruption, lancez le renouvellement bien avant J-15.",
      },
      {
        q: "Les pièces déjà fournies sont-elles toujours acceptées ?",
        a: "Les pièces non périssables (diplômes, plans, baux) sont automatiquement réutilisées. Seules les pièces avec date de validité (casier judiciaire, certificat de salubrité, attestation fiscale) doivent être re-téléversées.",
      },
    ],
    cta: {
      tag: "Renouvellement",
      title: "Voir mes licences à renouveler",
      desc: "Accédez à la liste de vos licences actives.",
      action: "Mes renouvellements",
    },
    ctaHref: "/renewals",
  },

  compl: {
    tag: "Cas particulier",
    title: "Répondre à une demande de complément",
    intro:
      "Si l'instructeur estime qu'une pièce de votre dossier est illisible ou manquante, votre dossier passe en statut « Complément requis ». Vous êtes notifié par email avec la liste précise des éléments à corriger.",
    prereq: [
      {
        t: "Notification de complément reçue",
        d: "Email ou notification dans votre espace listant les éléments à corriger.",
      },
      {
        t: "Délai de 10 jours ouvrés",
        d: "Au-delà, le dossier peut être archivé et vous devrez relancer une demande.",
      },
    ],
    steps: [
      {
        t: "Consultez la liste des compléments",
        d: "La notification précise exactement ce qui pose problème : qualité de scan, pièce manquante, formulaire à corriger.",
        duration: "1 min",
      },
      {
        t: "Préparez les pièces à reprendre",
        d: "Si un scan est jugé insuffisant, refaites-en un de meilleure qualité (résolution 300 dpi minimum recommandée).",
        duration: "5 — 15 min",
      },
      {
        t: "Téléversez les nouvelles pièces",
        d: "Depuis le suivi de votre dossier, cliquez sur « Fournir le complément » et téléversez uniquement les pièces concernées.",
        duration: "2 — 5 min",
      },
      {
        t: "Resoumettez",
        d: "Une fois validé, votre dossier rejoint la file FIFO à sa position d'origine, sans pénalité.",
        duration: "Immédiat",
      },
    ],
    faq: [
      {
        q: "Combien de temps ai-je pour répondre ?",
        a: "10 jours ouvrés à compter de la notification (configurable par licence). Au-delà, votre dossier peut être archivé.",
      },
      {
        q: "Ma place dans la file FIFO est-elle perdue ?",
        a: "Non. Tant que le complément est fourni dans le délai, votre dossier réintègre sa position chronologique d'origine.",
      },
    ],
    cta: {
      tag: "Espace personnel",
      title: "Voir mes dossiers",
      desc: "Consultez l'état de vos demandes.",
      action: "Mes dossiers",
    },
    ctaHref: "/my-dossiers",
  },

  reclam: {
    tag: "Voies de recours",
    title: "Déposer une réclamation ou un recours",
    intro:
      "Si vous estimez qu'un délai n'est pas respecté, qu'une erreur a été commise sur votre licence ou que vous contestez une décision, vous pouvez déposer une réclamation. Toutes les catégories de licence (A à D) y donnent droit.",
    prereq: [
      {
        t: "Compte e.Licences",
        d: "Connectez-vous avec votre compte.",
      },
      {
        t: "Référence du dossier concerné",
        d: "Numéro du dossier ou de la licence en cause.",
      },
      {
        t: "Pièces probantes",
        d: "Tout document utile à l'instruction de la réclamation.",
      },
    ],
    steps: [
      {
        t: "Sélectionnez le dossier",
        d: "Le formulaire est pré-rempli avec les données du dossier concerné si vous êtes connecté.",
        duration: "30 sec",
      },
      {
        t: "Décrivez le motif",
        d: "Type de réclamation (délai, erreur, contestation, autre), niveau de gravité estimé, description détaillée.",
        duration: "5 — 10 min",
      },
      {
        t: "Joignez vos pièces",
        d: "Tout document utile : email d'accusé, copie de licence erronée, justificatifs.",
        duration: "2 — 5 min",
      },
      {
        t: "Soumettez la réclamation",
        d: "Le dossier rejoint la file FIFO de l'administration concernée. Vous serez notifié à chaque étape.",
        duration: "Immédiat",
      },
    ],
    faq: [
      {
        q: "Combien de temps pour traiter une réclamation ?",
        a: "Le délai dépend de la gravité estimée (mineure, moyenne, significative, majeure) et de la file FIFO du service. Vous serez tenu informé de l'avancement.",
      },
      {
        q: "Une réclamation accélère-t-elle mon dossier ?",
        a: "Une réclamation non fondée n'accélère pas l'instruction. En revanche, si elle est jugée recevable, elle déclenche une procédure spécifique avec correction de licence ou réponse motivée.",
      },
    ],
    cta: {
      tag: "Voies de recours",
      title: "Déposer une réclamation",
      desc: "Connectez-vous pour démarrer.",
      action: "Mes réclamations",
    },
    ctaHref: "/reclamations",
  },

  verify: {
    tag: "Service public",
    title: "Vérifier l'authenticité d'une licence",
    intro:
      "Cet outil est accessible à toute personne — usagers, partenaires commerciaux, administrations — sans création de compte. Scannez le QR Code d'une licence ou saisissez le code à 4 caractères pour confirmer son authenticité en quelques secondes.",
    prereq: [
      {
        t: "Le document à vérifier",
        d: "Licence présentée en physique ou en PDF.",
      },
      {
        t: "QR Code ou code de vérification",
        d: "Soit le QR (en haut à droite), soit le code à 4 caractères (en bas du document).",
      },
    ],
    steps: [
      {
        t: "Localisez le QR Code",
        d: "Chaque licence officielle e.Licences porte un QR Code distinctif et un code de vérification à 4 caractères.",
        duration: "10 sec",
      },
      {
        t: "Scannez ou saisissez",
        d: "Utilisez l'appareil photo de votre téléphone, ou tapez le code dans la page « Vérifier une licence ».",
        duration: "30 sec",
      },
      {
        t: "Consultez le résultat",
        d: "Vous obtenez le numéro de dossier, le type de licence, le titulaire, le ministère émetteur, les dates de délivrance et d'expiration.",
        duration: "Immédiat",
      },
    ],
    faq: [
      {
        q: "Est-ce vraiment gratuit ?",
        a: "Oui, la vérification d'une licence est un service public gratuit accessible à tous, sans création de compte.",
      },
      {
        q: "Je soupçonne un faux. Que faire ?",
        a: "Signalez-le à signalement@elicences.ci avec une copie du document suspect. Les services compétents enquêteront.",
      },
    ],
    cta: {
      tag: "Service public",
      title: "Vérifier maintenant",
      desc: "Accédez à l'outil de vérification.",
      action: "Vérifier une licence",
    },
    ctaHref: "/verify",
  },
};

const TABS: { id: TabId; label: string; icon: IconComponent }[] = [
  { id: "new", label: "Nouvelle demande", icon: Icons.FilePlus },
  { id: "renew", label: "Renouvellement", icon: Icons.RefreshCw },
  { id: "compl", label: "Complément requis", icon: Icons.AlertTriangle },
  { id: "reclam", label: "Réclamation / Recours", icon: Icons.Gavel },
  { id: "verify", label: "Vérification", icon: Icons.QrCode },
];

export default function DemarchesPage() {
  const [tab, setTab] = useState<TabId>("new");
  const current = DEMARCHE_CONTENT[tab];

  return (
    <>
      {/* Hero compact */}
      <section className="relative bg-gradient-to-br from-ink-900 via-brand-900 to-ink-900 text-white py-16 lg:py-20 overflow-hidden">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-accent-500/15 blur-3xl" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-xs uppercase tracking-widest text-lime-300 font-bold mb-3">
            Vos démarches en ligne
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight max-w-3xl">
            Tout ce que vous pouvez faire
            <br />
            sur <span className="text-lime-400">e.Licences</span>.
          </h1>
          <p className="mt-5 text-ink-300 max-w-2xl">
            Du dépôt d&apos;une nouvelle demande au renouvellement d&apos;une
            licence existante en passant par les recours : voici les principales
            démarches accessibles aux opérateurs économiques.
          </p>
        </div>
      </section>

      {/* Tabs sticky */}
      <section className="border-b border-ink-200 bg-white sticky top-20 z-20 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-1 overflow-x-auto">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={cx(
                  "h-14 px-4 flex items-center gap-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap",
                  active
                    ? "border-brand-600 text-brand-700"
                    : "border-transparent text-ink-500 hover:text-ink-800",
                )}
              >
                <Icon size={14} />
                {t.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <DemarcheBlock demarche={current} />
        </div>
      </section>

      <VitrinePreFooterCta />
    </>
  );
}

function DemarcheBlock({ demarche }: { demarche: Demarche }) {
  const { tag, title, intro, prereq, steps, faq, cta, ctaHref } = demarche;
  return (
    <div className="grid lg:grid-cols-12 gap-10">
      {/* Sticky sidebar */}
      <aside className="lg:col-span-3 lg:sticky lg:top-40 self-start space-y-4">
        <div className="rounded-2xl border border-ink-200 p-5 bg-ink-50/40">
          <div className="text-[10px] uppercase tracking-widest text-ink-500 font-bold mb-2">
            Sur cette page
          </div>
          <nav className="space-y-1.5 text-sm">
            <a
              href="#prereq"
              className="block py-1 text-ink-700 hover:text-brand-700"
            >
              Prérequis
            </a>
            <a
              href="#etapes"
              className="block py-1 text-ink-700 hover:text-brand-700"
            >
              Étapes détaillées
            </a>
            <a
              href="#faq"
              className="block py-1 text-ink-700 hover:text-brand-700"
            >
              Questions fréquentes
            </a>
          </nav>
        </div>

        <div className="rounded-2xl border-2 border-brand-200 p-5 bg-brand-50">
          <div className="text-[10px] uppercase tracking-widest text-brand-700 font-bold mb-2">
            {cta.tag}
          </div>
          <div className="font-semibold text-ink-900 text-sm leading-snug">
            {cta.title}
          </div>
          <p className="text-xs text-ink-600 mt-1">{cta.desc}</p>
          <Link href={ctaHref} className="block">
            <Button
              size="sm"
              className="w-full mt-3"
              iconRight={Icons.ArrowRight}
            >
              {cta.action}
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="lg:col-span-9">
        <span className="text-[10px] uppercase tracking-widest font-bold bg-brand-100 text-brand-700 px-2 py-1 rounded">
          {tag}
        </span>
        <h2 className="mt-4 text-3xl md:text-4xl font-bold text-ink-900 tracking-tight">
          {title}
        </h2>
        <p className="mt-3 text-ink-600 text-lg leading-relaxed">{intro}</p>

        {/* Prerequisites */}
        <div id="prereq" className="mt-10">
          <div className="text-xs uppercase tracking-widest text-brand-700 font-bold mb-2">
            Avant de commencer
          </div>
          <h3 className="text-2xl font-bold text-ink-900 mb-5">Prérequis</h3>
          <div className="grid md:grid-cols-2 gap-3">
            {prereq.map((p, i) => (
              <div
                key={i}
                className="rounded-xl border border-ink-200 p-4 flex items-start gap-3"
              >
                <div className="h-8 w-8 rounded-md bg-brand-50 text-brand-700 flex items-center justify-center flex-shrink-0">
                  <Icons.CheckCircle size={15} />
                </div>
                <div>
                  <div className="font-semibold text-sm text-ink-900">{p.t}</div>
                  <div className="text-xs text-ink-600 mt-0.5">{p.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Steps */}
        <div id="etapes" className="mt-12">
          <div className="text-xs uppercase tracking-widest text-brand-700 font-bold mb-2">
            Pas-à-pas
          </div>
          <h3 className="text-2xl font-bold text-ink-900 mb-6">
            Étapes détaillées
          </h3>
          <ol className="space-y-4 relative">
            {steps.map((s, i) => (
              <li
                key={i}
                className="rounded-2xl border border-ink-200 p-6 hover:border-brand-300 transition-colors"
              >
                <div className="flex items-start gap-5">
                  <div className="flex-shrink-0">
                    <div className="h-12 w-12 rounded-xl bg-brand-600 text-white flex items-center justify-center font-bold text-lg tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-ink-900 text-lg">{s.t}</h4>
                    <p className="mt-1.5 text-sm text-ink-600 leading-relaxed">
                      {s.d}
                    </p>
                    {s.bullets && (
                      <ul className="mt-3 space-y-1.5">
                        {s.bullets.map((b, j) => (
                          <li
                            key={j}
                            className="flex items-start gap-2 text-sm text-ink-700"
                          >
                            <Icons.Check
                              size={13}
                              className="text-emerald-600 mt-1 flex-shrink-0"
                            />
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}
                    {s.duration && (
                      <div className="mt-3 inline-flex items-center gap-1.5 text-xs bg-ink-50 px-2 py-1 rounded text-ink-700">
                        <Icons.Clock size={11} /> {s.duration}
                      </div>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* FAQ */}
        <div id="faq" className="mt-12">
          <div className="text-xs uppercase tracking-widest text-brand-700 font-bold mb-2">
            Questions fréquentes
          </div>
          <h3 className="text-2xl font-bold text-ink-900 mb-5">
            À propos de cette démarche
          </h3>
          <div className="bg-white rounded-2xl border border-ink-200 overflow-hidden">
            {faq.map((f, i) => (
              <details
                key={i}
                className="border-b border-ink-100 last:border-0 group"
              >
                <summary className="px-5 py-4 cursor-pointer flex items-center justify-between gap-3 hover:bg-ink-50/40 font-semibold text-ink-900 text-sm list-none">
                  <span>{f.q}</span>
                  <Icons.ChevronDown
                    size={16}
                    className="text-ink-400 group-open:rotate-180 transition-transform"
                  />
                </summary>
                <div className="px-5 pb-4 text-sm text-ink-600 leading-relaxed">
                  {f.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
