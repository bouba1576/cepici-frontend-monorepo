"use client";

import { useState } from "react";
import { Card, Button } from "@/components/ui";
import { Icons } from "@/components/icons";
import { cx } from "@/lib/cx";

const ARTICLES = [
  {
    id: 1,
    date: "20 mai 2026",
    tag: "Évolution",
    title:
      "Le module de paiement Tresorpay est désormais opérationnel sur e.Licences",
    excerpt:
      "Après plusieurs mois d'intégration et de tests, les opérateurs économiques peuvent désormais s'acquitter de leurs frais administratifs via le Trésor public ivoirien, en complément du paiement Paysecurhb (mobile money / carte bancaire).",
    featured: true,
    read: "3 min",
  },
  {
    id: 2,
    date: "12 mai 2026",
    tag: "Bonne pratique",
    title:
      "Renouvellement : déposez votre dossier dès l'envoi du rappel J-90",
    excerpt:
      "Pour les licences de catégories C et D (inspection et/ou commission), il est vivement recommandé de lancer le renouvellement dès le 1er rappel automatique, soit 90 jours avant l'échéance, afin d'éviter toute interruption d'activité.",
    read: "4 min",
  },
  {
    id: 3,
    date: "4 mai 2026",
    tag: "Performance",
    title: "Le délai moyen Cat. A passe sous la barre des 5 jours ouvrés",
    excerpt:
      "Pour la première fois depuis le lancement du portail, le délai moyen de traitement des dossiers de catégorie A atteint 4,2 jours ouvrés, en avance sur l'objectif fixé par le CEPICI dans la convention de service public.",
    read: "2 min",
  },
  {
    id: 4,
    date: "28 avr. 2026",
    tag: "Sécurité",
    title:
      "Authentification renforcée : la 2FA devient obligatoire pour tous les agents",
    excerpt:
      "À partir du 1er juin 2026, l'authentification à deux facteurs (code envoyé par SMS) sera obligatoire pour l'ensemble des agents administratifs accédant au back-office. Aucune action n'est requise des opérateurs économiques.",
    read: "2 min",
  },
  {
    id: 5,
    date: "21 avr. 2026",
    tag: "Réglementation",
    title:
      "Nouvelles modalités d'instruction des dossiers basés sur le risque (Cat. C-Risk)",
    excerpt:
      "L'arrêté n° 2026-127 du Ministre du Commerce précise les critères de cotation du risque (faible, modéré, important, majeur) pour les licences C-Risk. La cotation est désormais consultable depuis votre espace investisseur.",
    read: "5 min",
  },
  {
    id: 6,
    date: "15 avr. 2026",
    tag: "Évolution",
    title:
      "Le catalogue s'enrichit de 12 nouvelles licences du secteur des mines",
    excerpt:
      "Suite à la convention signée avec le Ministère des Mines, 12 nouvelles licences relatives à l'exploitation artisanale et industrielle sont désormais accessibles via e.Licences. Toutes les pièces justificatives sont détaillées sur les fiches.",
    read: "3 min",
  },
  {
    id: 7,
    date: "8 avr. 2026",
    tag: "Témoignage",
    title:
      "« Grâce à e.Licences, j'ai obtenu ma licence pharmaceutique en 42 jours »",
    excerpt:
      "Le Dr. AKA Yves-Marc raconte son parcours sur la plateforme : du dépôt en ligne jusqu'à la délivrance, en passant par l'inspection terrain et la commission. Un témoignage concret pour les futurs déposants.",
    read: "6 min",
  },
  {
    id: 8,
    date: "30 mars 2026",
    tag: "Évolution",
    title:
      "L'API publique de vérification est maintenant ouverte aux partenaires",
    excerpt:
      "Les banques, fournisseurs et partenaires commerciaux peuvent désormais s'inscrire pour utiliser l'API REST de vérification des licences. Documentation OpenAPI disponible sur developers.elicences.ci.",
    read: "4 min",
  },
];

export default function ActualitesPage() {
  const [filter, setFilter] = useState<string>("all");

  const filtered =
    filter === "all" ? ARTICLES : ARTICLES.filter((a) => a.tag === filter);
  const featured = ARTICLES.find((a) => a.featured) ?? ARTICLES[0];
  const rest = filtered.filter((a) => a.id !== featured.id);

  const tags = Array.from(new Set(ARTICLES.map((a) => a.tag)));

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-ink-900 via-brand-900 to-ink-900 text-white py-16 overflow-hidden">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-xs uppercase tracking-widest text-lime-300 font-bold mb-3">
            Actualités
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            L&apos;actualité d&apos;e.Licences
            <br />
            <span className="text-lime-400">au fil des semaines.</span>
          </h1>
          <p className="mt-4 text-ink-300 max-w-2xl">
            Évolutions du portail, nouvelles licences, bonnes pratiques,
            témoignages : retrouvez ici toutes les informations utiles à votre
            démarche.
          </p>
        </div>
      </section>

      {/* Filters sticky */}
      <section className="border-b border-ink-100 sticky top-20 z-20 bg-white/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={cx(
              "h-9 px-4 rounded-full text-sm font-medium border whitespace-nowrap",
              filter === "all"
                ? "bg-ink-900 text-white border-ink-900"
                : "bg-white text-ink-700 border-ink-200 hover:border-ink-300",
            )}
          >
            Toutes les actualités
          </button>
          {tags.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilter(t)}
              className={cx(
                "h-9 px-4 rounded-full text-sm font-medium border whitespace-nowrap",
                filter === t
                  ? "bg-ink-900 text-white border-ink-900"
                  : "bg-white text-ink-700 border-ink-200 hover:border-ink-300",
              )}
            >
              {t}
            </button>
          ))}
          <div className="ml-auto text-xs text-ink-500 hidden md:block">
            {filtered.length} article{filtered.length > 1 ? "s" : ""}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6 space-y-6">
          {/* Featured */}
          {filter === "all" && (
            <Card className="overflow-hidden group hover:shadow-pop transition-shadow cursor-pointer">
              <div className="grid lg:grid-cols-2">
                <div className="h-72 lg:h-auto ph-stripes-dark relative flex items-center justify-center text-white">
                  <span className="absolute top-5 left-5 bg-accent-500 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
                    À la une
                  </span>
                  <Icons.Sparkles size={48} className="text-white/40" />
                </div>
                <div className="p-8 lg:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-3 text-xs text-ink-500 mb-3">
                    <span className="bg-brand-100 text-brand-700 font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                      {featured.tag}
                    </span>
                    <span>{featured.date}</span>
                    <span>·</span>
                    <span>{featured.read} de lecture</span>
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-ink-900 tracking-tight leading-tight group-hover:text-brand-700 transition-colors">
                    {featured.title}
                  </h2>
                  <p className="mt-4 text-ink-600 leading-relaxed">
                    {featured.excerpt}
                  </p>
                  <a
                    href="#"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 group-hover:gap-2.5 transition-all"
                  >
                    Lire l&apos;article complet <Icons.ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </Card>
          )}

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {rest.map((a) => (
              <article
                key={a.id}
                className="bg-white rounded-2xl border border-ink-200 overflow-hidden hover:shadow-card hover:-translate-y-0.5 transition-all group cursor-pointer"
              >
                <div className="h-44 ph-stripes relative flex items-center justify-center">
                  <span className="absolute top-3 left-3 bg-brand-600 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
                    {a.tag}
                  </span>
                  <span className="bg-white/80 px-2 py-1 rounded text-[10px] font-mono uppercase tracking-wider text-ink-500">
                    Visuel article
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-[11px] text-ink-500 mb-2">
                    <span>{a.date}</span>
                    <span>·</span>
                    <span>{a.read}</span>
                  </div>
                  <h3 className="font-bold text-ink-900 leading-snug group-hover:text-brand-700 transition-colors">
                    {a.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-600 leading-relaxed line-clamp-2">
                    {a.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Newsletter */}
          <Card className="p-7 bg-gradient-to-br from-brand-700 via-brand-800 to-ink-900 border-0 text-white">
            <div className="grid md:grid-cols-2 gap-6 items-center">
              <div>
                <div className="text-xs uppercase tracking-widest text-lime-300 font-bold mb-2">
                  Newsletter
                </div>
                <h3 className="text-2xl font-bold tracking-tight">
                  Recevez les actualités d&apos;e.Licences chaque mois.
                </h3>
                <p className="text-brand-100 mt-2 text-sm">
                  Évolutions du portail, nouvelles licences, bonnes pratiques.
                  Pas de spam, désabonnement en un clic.
                </p>
              </div>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="votre@email.ci"
                  className="flex-1 h-12 px-4 rounded-md bg-white/10 backdrop-blur border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-lime-400"
                />
                <Button
                  size="lg"
                  className="bg-lime-400 text-ink-900 hover:bg-lime-300 border-lime-400 h-12"
                >
                  S&apos;abonner
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
