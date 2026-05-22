"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, CategoryPill } from "@/components/ui";
import { Icons, type IconComponent } from "@/components/icons";
import { cx } from "@/lib/cx";
import { SECTORS } from "@/lib/mock-data";
import { VitrinePreFooterCta } from "@/components/marketing/vitrine-chrome";

export default function VitrinePage() {
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <>
      <Hero />
      <Stats />
      <QuickPaths />
      <SectorPicker />
      <HowItWorks />
      <Categories />
      <Ministries />
      <News />
      <Testimonials />
      <Faq openFaq={openFaq} setOpenFaq={setOpenFaq} />
      <Partners />
      <VitrinePreFooterCta />
    </>
  );
}

function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-ink-900 via-brand-900 to-ink-900 text-white overflow-hidden">
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-accent-500/15 blur-3xl" />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle, white 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="absolute top-1/4 right-12 opacity-10 rotate-12 hidden xl:block">
        <div className="h-40 w-40 rounded-full border-4 border-white flex items-center justify-center">
          <div className="text-center">
            <div className="text-[10px] uppercase tracking-widest font-bold">République</div>
            <div className="text-xs font-bold mt-1">DE CÔTE D&apos;IVOIRE</div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28 relative">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-medium backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-lime-400 pulse-dot" />
              <span className="text-lime-200">Plateforme officielle</span>
              <span className="text-white/40">·</span>
              <span className="text-white/70">
                CEPICI — Government of Côte d&apos;Ivoire
              </span>
            </div>

            <h1 className="mt-6 text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.05]">
              Toutes vos licences
              <br />
              et <span className="text-lime-400">permis d&apos;affaires</span>,
              <br />
              <span className="text-accent-400">en ligne.</span>
            </h1>

            <p className="mt-7 text-lg text-ink-300 max-w-2xl leading-relaxed">
              Soumettez, suivez et renouvelez vos demandes d&apos;agréments et
              de permis d&apos;affaires auprès de l&apos;ensemble des
              administrations ivoiriennes — sans déplacement, sans papier, en
              toute transparence.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/signup">
                <Button
                  size="lg"
                  iconRight={Icons.ArrowRight}
                  className="h-14 px-6 text-base"
                >
                  Démarrer ma démarche
                </Button>
              </Link>
              <Link href="/login">
                <Button
                  size="lg"
                  variant="ghost"
                  className="h-14 px-6 text-base text-white hover:bg-white/10"
                  icon={Icons.User}
                >
                  J&apos;ai déjà un compte
                </Button>
              </Link>
              <a
                href="#how"
                className="ml-2 inline-flex items-center gap-2 text-sm text-ink-300 hover:text-white"
              >
                <span className="h-9 w-9 rounded-full border border-white/30 flex items-center justify-center">
                  <Icons.ChevronDown size={14} />
                </span>
                Comment ça marche ?
              </a>
            </div>

            <div className="mt-12 flex items-center gap-8 text-xs text-ink-400 flex-wrap">
              <div className="flex items-center gap-2">
                <Icons.ShieldCheck size={14} className="text-lime-400" />
                Signature électronique légale
              </div>
              <div className="flex items-center gap-2">
                <Icons.CheckCircle size={14} className="text-lime-400" />
                Conforme au décret 2022-781
              </div>
              <div className="flex items-center gap-2">
                <Icons.Lock size={14} className="text-lime-400" />
                Chiffrement TLS 1.3
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative h-[460px] hidden lg:block">
            <FloatingLicenceCard
              className="absolute top-0 right-0 w-72"
              numero="2026-A-00412"
              status="Délivrée"
              title="Autorisation restaurant"
              entreprise="LE BAOBAB SARL"
              delai="4 jours"
              accent="emerald"
            />
            <FloatingLicenceCard
              className="absolute top-32 left-0 w-72"
              numero="2026-D-00128"
              status="En instruction"
              title="Licence pharmacie"
              entreprise="AGROVALOR SARL"
              delai="Jour 5 / 45"
              accent="amber"
              offset
            />
            <FloatingLicenceCard
              className="absolute bottom-0 right-8 w-72"
              numero="2026-B-00087"
              status="Renouvelée"
              title="Débit boissons Cat. 2"
              entreprise="CHEZ FATOU"
              delai="3 jours"
              accent="brand"
            />

            <div className="absolute -bottom-4 left-12 bg-white text-ink-900 rounded-full shadow-pop px-4 h-12 flex items-center gap-3 fade-up">
              <div className="h-8 w-8 rounded-full bg-lime-500 flex items-center justify-center text-white">
                <Icons.CheckCircle size={14} />
              </div>
              <div className="text-xs">
                <div className="font-bold text-brand-700 tabular-nums">+1 200</div>
                <div className="text-ink-500 text-[10px] leading-tight">
                  licences délivrées ce mois
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-0 inset-x-0 h-12 bg-white"
        style={{
          clipPath: "polygon(0 100%, 100% 100%, 100% 50%, 50% 100%, 0 50%)",
        }}
      />
    </section>
  );
}

function FloatingLicenceCard({
  className,
  numero,
  status,
  title,
  entreprise,
  delai,
  accent,
  offset,
}: {
  className?: string;
  numero: string;
  status: string;
  title: string;
  entreprise: string;
  delai: string;
  accent: "emerald" | "amber" | "brand";
  offset?: boolean;
}) {
  const accentMap: Record<string, string> = {
    emerald: "bg-emerald-100 text-emerald-700",
    amber: "bg-amber-100 text-amber-800",
    brand: "bg-brand-100 text-brand-700",
  };
  return (
    <div
      className={cx(
        "bg-white rounded-2xl shadow-pop border border-white/40 p-4 text-ink-900 backdrop-blur fade-up",
        className,
      )}
      style={{ transform: offset ? "rotate(-3deg)" : "rotate(2deg)" }}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="font-mono text-[10px] text-ink-500">{numero}</span>
        <span
          className={cx(
            "text-[10px] font-bold uppercase tracking-wider rounded-full px-2 py-0.5",
            accentMap[accent],
          )}
        >
          {status}
        </span>
      </div>
      <div className="text-sm font-semibold">{title}</div>
      <div className="text-[11px] text-ink-500 mt-0.5">{entreprise}</div>
      <div className="mt-3 pt-3 border-t border-ink-100 flex items-center justify-between text-[11px]">
        <span className="text-ink-500">Délai</span>
        <span className="font-semibold text-brand-700">{delai}</span>
      </div>
    </div>
  );
}

function Stats() {
  const stats: { v: string; l: string; i: IconComponent }[] = [
    { v: "386", l: "Licences référencées", i: Icons.FileText },
    { v: "13", l: "Natures de démarches", i: Icons.Layers },
    { v: "22", l: "Ministères partenaires", i: Icons.Building },
    { v: "4,2j", l: "Délai moyen Cat. A", i: Icons.Clock },
  ];
  return (
    <section className="bg-gradient-to-r from-brand-700 to-brand-600 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => {
            const Icon = s.i;
            return (
              <div key={i} className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-2xl bg-white/10 backdrop-blur ring-1 ring-white/20 flex items-center justify-center">
                  <Icon size={22} className="text-lime-300" />
                </div>
                <div>
                  <div className="text-4xl font-bold tabular-nums leading-none">
                    {s.v}
                  </div>
                  <div className="text-xs uppercase tracking-wider text-brand-100 mt-1.5">
                    {s.l}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function QuickPaths() {
  const paths: {
    tag: string;
    title: string;
    desc: string;
    icon: IconComponent;
    color: "brand" | "accent" | "ink";
    cta: string;
    href: string;
  }[] = [
    {
      tag: "Découvrir",
      title: "Quelle licence pour mon activité ?",
      desc: "Parcourez le catalogue par secteur ou ministère, consultez les conditions, pièces et délais avant de vous lancer.",
      icon: Icons.Search,
      color: "brand",
      cta: "Explorer le catalogue",
      href: "/catalogue-public",
    },
    {
      tag: "Démarches",
      title: "Soumettre ma demande en ligne",
      desc: "Un wizard guidé en 6 étapes : information, formulaire, pièces, paiement. Vous gardez la main à chaque étape.",
      icon: Icons.FileText,
      color: "accent",
      cta: "Démarrer une demande",
      href: "/signup",
    },
    {
      tag: "Contrôle",
      title: "Vérifier l'authenticité d'une licence",
      desc: "Scannez le QR Code ou saisissez le numéro à 4 caractères figurant en bas d'une licence pour confirmer sa validité.",
      icon: Icons.QrCode,
      color: "ink",
      cta: "Vérifier maintenant",
      href: "/verify",
    },
  ];

  const colors: Record<string, { bg: string; text: string; bgL: string }> = {
    brand: { bg: "bg-brand-600", text: "text-brand-700", bgL: "bg-brand-50" },
    accent: { bg: "bg-accent-500", text: "text-accent-600", bgL: "bg-accent-50" },
    ink: { bg: "bg-ink-900", text: "text-ink-800", bgL: "bg-ink-100" },
  };

  return (
    <section className="py-20 bg-ink-50/40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="text-xs uppercase tracking-widest text-brand-700 font-bold mb-2">
            Trois chemins, un seul portail
          </div>
          <h2 className="text-4xl font-bold text-ink-900 tracking-tight">
            Que voulez-vous faire aujourd&apos;hui ?
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {paths.map((p, i) => {
            const co = colors[p.color];
            const Icon = p.icon;
            return (
              <Link
                key={i}
                href={p.href}
                className="text-left bg-white rounded-2xl border border-ink-200 p-7 hover:shadow-pop hover:-translate-y-0.5 transition-all group"
              >
                <div className="flex items-start justify-between mb-5">
                  <div
                    className={cx(
                      "h-14 w-14 rounded-2xl flex items-center justify-center text-white group-hover:scale-110 transition-transform",
                      co.bg,
                    )}
                  >
                    <Icon size={24} />
                  </div>
                  <span
                    className={cx(
                      "text-[10px] font-bold uppercase tracking-widest rounded-full px-2 py-0.5",
                      co.bgL,
                      co.text,
                    )}
                  >
                    {p.tag}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-ink-900 leading-tight">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-ink-600 leading-relaxed">
                  {p.desc}
                </p>
                <div
                  className={cx(
                    "mt-5 inline-flex items-center gap-1.5 text-sm font-semibold group-hover:gap-2.5 transition-all",
                    co.text,
                  )}
                >
                  {p.cta} <Icons.ArrowRight size={14} />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SectorPicker() {
  const [sector, setSector] = useState("sante");
  const [subSector, setSubSector] = useState("");
  return (
    <section className="py-16">
      <div className="max-w-5xl mx-auto px-6">
        <div className="rounded-3xl bg-gradient-to-br from-brand-50 via-white to-accent-50 border border-brand-200/60 p-8 md:p-12 relative overflow-hidden">
          <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-brand-400/10 blur-3xl" />
          <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-accent-400/10 blur-3xl" />
          <div className="relative grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5">
              <div className="text-xs uppercase tracking-widest text-brand-700 font-bold mb-2">
                Recherche guidée
              </div>
              <h2 className="text-3xl font-bold text-ink-900 tracking-tight leading-tight">
                Dans quel secteur d&apos;activité exercez-vous ?
              </h2>
              <p className="mt-3 text-sm text-ink-600">
                Sélectionnez votre secteur et nous vous suggérons les agréments
                et permis adaptés.
              </p>
            </div>

            <div className="md:col-span-7">
              <div className="space-y-3 bg-white p-5 rounded-xl border border-ink-200 shadow-card">
                <div>
                  <label className="text-xs font-semibold text-ink-700 mb-1.5 block">
                    Secteur principal
                  </label>
                  <div className="relative">
                    <select
                      value={sector}
                      onChange={(e) => setSector(e.target.value)}
                      className="w-full h-12 pl-3 pr-9 bg-white border border-ink-200 rounded-md text-base text-ink-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 appearance-none"
                    >
                      {SECTORS.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label} ({s.count} licences)
                        </option>
                      ))}
                    </select>
                    <Icons.ChevronDown
                      size={14}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 pointer-events-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-ink-700 mb-1.5 block">
                    Sous-secteur (facultatif)
                  </label>
                  <div className="relative">
                    <select
                      value={subSector}
                      onChange={(e) => setSubSector(e.target.value)}
                      className="w-full h-12 pl-3 pr-9 bg-white border border-ink-200 rounded-md text-base text-ink-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 appearance-none"
                    >
                      <option value="">— Tous les sous-secteurs —</option>
                      <option>Pharmacie d&apos;officine</option>
                      <option>Clinique médicale</option>
                      <option>Importation pharmaceutique</option>
                      <option>Cabinet médical</option>
                    </select>
                    <Icons.ChevronDown
                      size={14}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 pointer-events-none"
                    />
                  </div>
                </div>
                <Link href="/catalogue-public" className="block">
                  <Button
                    size="lg"
                    className="w-full mt-2 h-12 text-base"
                    iconRight={Icons.Search}
                  >
                    Rechercher mes licences
                  </Button>
                </Link>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                <span className="text-[11px] text-ink-500 uppercase tracking-wider mr-1">
                  Recherches populaires :
                </span>
                {[
                  "Pharmacie",
                  "Restaurant",
                  "Transport public",
                  "Importation cosmétiques",
                  "Imprimerie",
                ].map((t) => (
                  <button
                    key={t}
                    type="button"
                    className="text-xs px-2.5 py-1 rounded-full bg-white border border-ink-200 text-ink-700 hover:border-brand-300 hover:text-brand-700"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps: {
    n: string;
    title: string;
    desc: string;
    icon: IconComponent;
  }[] = [
    {
      n: "01",
      title: "Créez votre espace",
      desc: "Inscription rapide avec votre RCCM. Votre profil entreprise est pré-rempli depuis le registre du commerce.",
      icon: Icons.User,
    },
    {
      n: "02",
      title: "Choisissez votre démarche",
      desc: "Parcourez le catalogue de 386 licences et accédez à la fiche détaillée : conditions, pièces, délais, coûts.",
      icon: Icons.Search,
    },
    {
      n: "03",
      title: "Soumettez en ligne",
      desc: "Wizard guidé en 6 étapes. Téléversez vos pièces, payez en ligne via Paysecurhb ou Tresorpay.",
      icon: Icons.Upload,
    },
    {
      n: "04",
      title: "Suivez en temps réel",
      desc: "Votre dossier circule entre les administrations. Recevez chaque mise à jour par email. Téléchargez la licence finale.",
      icon: Icons.Activity,
    },
  ];

  return (
    <section id="how" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="text-xs uppercase tracking-widest text-brand-700 font-bold mb-2">
            Notre processus
          </div>
          <h2 className="text-4xl font-bold text-ink-900 tracking-tight">
            De l&apos;idée à la licence en 4 étapes
          </h2>
          <p className="mt-3 text-ink-600 max-w-2xl mx-auto">
            Un parcours pensé pour les entrepreneurs : moins de papier, plus de
            transparence, et un délai réglementaire respecté pour 100% des
            dossiers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-px border-t-2 border-dashed border-brand-200" />
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} className="relative">
                <div className="bg-white rounded-2xl border border-ink-200 p-6 hover:border-brand-300 transition-colors relative">
                  <div className="absolute -top-3 -left-1 flex items-center gap-2">
                    <div className="h-7 px-2.5 rounded-md bg-brand-700 text-white text-xs font-bold tabular-nums flex items-center">
                      {s.n}
                    </div>
                  </div>
                  <div className="h-12 w-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mt-3 mb-4">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-bold text-ink-900">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-ink-600 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Categories() {
  const cats: {
    c: string;
    color: "emerald" | "indigo" | "amber" | "rose";
    title: string;
    desc: string;
    delai: string;
    icon: IconComponent;
    example: string;
  }[] = [
    {
      c: "A",
      color: "emerald",
      title: "Standard",
      desc: "Sans inspection ni commission. Idéal pour les démarches simples comme un restaurant ou une imprimerie.",
      delai: "5 jours",
      icon: Icons.CheckCircle,
      example: "Autorisation d'ouverture d'un restaurant",
    },
    {
      c: "B",
      color: "indigo",
      title: "Avec commission",
      desc: "Avis collégial d'experts pour valider votre dossier. Couvre les débits de boissons et agences de voyage.",
      delai: "21 jours",
      icon: Icons.Users,
      example: "Licence débit de boissons Cat. 2",
    },
    {
      c: "C",
      color: "amber",
      title: "Avec inspection",
      desc: "Une inspection physique du site est requise. S'applique aux activités présentant un risque sanitaire ou environnemental.",
      delai: "30-35 jours",
      icon: Icons.Microscope,
      example: "Agrément importateur cosmétiques",
    },
    {
      c: "D",
      color: "rose",
      title: "Inspection + commission",
      desc: "Le circuit le plus complet. Pour les activités les plus encadrées : pharmacie, sécurité privée, mines.",
      delai: "45-60 jours",
      icon: Icons.ShieldCheck,
      example: "Licence d'exploitation d'une pharmacie",
    },
  ];

  const colorMap: Record<
    string,
    { bg: string; border: string; txt: string; dark: string }
  > = {
    emerald: {
      bg: "bg-emerald-50",
      border: "border-emerald-200",
      txt: "text-emerald-700",
      dark: "bg-emerald-600",
    },
    indigo: {
      bg: "bg-indigo-50",
      border: "border-indigo-200",
      txt: "text-indigo-700",
      dark: "bg-indigo-600",
    },
    amber: {
      bg: "bg-amber-50",
      border: "border-amber-200",
      txt: "text-amber-700",
      dark: "bg-amber-600",
    },
    rose: {
      bg: "bg-rose-50",
      border: "border-rose-200",
      txt: "text-rose-700",
      dark: "bg-rose-600",
    },
  };

  return (
    <section className="py-24 bg-ink-50/40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="text-xs uppercase tracking-widest text-brand-700 font-bold mb-2">
              Catégories réglementaires
            </div>
            <h2 className="text-4xl font-bold text-ink-900 tracking-tight leading-tight">
              A, B, C, D :<br />comprendre votre circuit.
            </h2>
            <p className="mt-4 text-ink-600 leading-relaxed">
              Chaque licence appartient à l&apos;une des 4 catégories définies
              par le CEPICI, en fonction de la complexité du circuit
              d&apos;instruction.
            </p>
            <a
              href="#"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:gap-2.5 transition-all"
            >
              Guide complet des catégories <Icons.ArrowUpRight size={14} />
            </a>
          </div>

          <div className="lg:col-span-8 grid md:grid-cols-2 gap-4">
            {cats.map((c) => {
              const co = colorMap[c.color];
              const Icon = c.icon;
              return (
                <div
                  key={c.c}
                  className={cx(
                    "rounded-2xl border-2 p-6 transition-all hover:shadow-card",
                    co.bg,
                    co.border,
                  )}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={cx(
                        "h-12 w-12 rounded-xl flex items-center justify-center text-white",
                        co.dark,
                      )}
                    >
                      <Icon size={22} />
                    </div>
                    <div
                      className={cx(
                        "text-4xl font-bold font-mono tabular-nums leading-none",
                        co.txt,
                      )}
                    >
                      {c.c}
                    </div>
                  </div>
                  <h3 className="font-bold text-ink-900 text-lg">{c.title}</h3>
                  <p className="mt-1.5 text-sm text-ink-700 leading-relaxed">
                    {c.desc}
                  </p>
                  <div className="mt-5 pt-4 border-t border-current opacity-50" />
                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <div
                        className={cx(
                          "uppercase tracking-wider font-semibold",
                          co.txt,
                        )}
                      >
                        Délai indicatif
                      </div>
                      <div className="text-ink-900 font-bold mt-0.5">
                        {c.delai}
                      </div>
                    </div>
                    <div className="text-right max-w-[60%]">
                      <div
                        className={cx(
                          "uppercase tracking-wider font-semibold",
                          co.txt,
                        )}
                      >
                        Exemple
                      </div>
                      <div className="text-ink-900 font-medium mt-0.5 truncate">
                        {c.example}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Ministries() {
  const ministries = [
    { code: "MS", name: "Santé", count: 8, color: "from-cyan-500 to-teal-600" },
    { code: "MC", name: "Commerce", count: 24, color: "from-amber-500 to-orange-600" },
    { code: "MT", name: "Transports", count: 11, color: "from-blue-500 to-indigo-600" },
    { code: "MC2", name: "Construction", count: 15, color: "from-stone-500 to-stone-700" },
    { code: "MTO", name: "Tourisme", count: 9, color: "from-rose-500 to-pink-600" },
    { code: "MM", name: "Mines", count: 7, color: "from-orange-600 to-amber-800" },
    { code: "ME", name: "Éducation", count: 6, color: "from-violet-500 to-purple-700" },
    { code: "MS2", name: "Sécurité", count: 5, color: "from-slate-600 to-slate-800" },
    { code: "MCom", name: "Communication", count: 5, color: "from-fuchsia-500 to-purple-700" },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-brand-700 font-bold mb-2">
              Administrations partenaires
            </div>
            <h2 className="text-4xl font-bold text-ink-900 tracking-tight">
              Toutes les administrations
              <br />
              sur un seul portail.
            </h2>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:gap-2.5 transition-all"
          >
            Voir les 22 ministères <Icons.ArrowRight size={14} />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {ministries.map((m) => (
            <button
              key={m.code}
              type="button"
              className="text-left rounded-2xl border border-ink-200 p-5 hover:border-brand-300 hover:shadow-card transition-all group"
            >
              <div className="flex items-start justify-between mb-3">
                <div
                  className={cx(
                    "h-12 w-12 rounded-xl bg-gradient-to-br flex items-center justify-center text-white font-bold text-sm group-hover:scale-110 transition-transform",
                    m.color,
                  )}
                >
                  {m.code}
                </div>
                <span className="text-[10px] uppercase tracking-wider text-ink-500 font-semibold bg-ink-50 px-1.5 py-0.5 rounded">
                  {m.count} licences
                </span>
              </div>
              <div className="text-xs text-ink-500 font-medium">Ministère de</div>
              <div className="font-bold text-ink-900">la {m.name}</div>
              <div className="mt-3 text-xs text-brand-600 font-semibold inline-flex items-center gap-1 group-hover:gap-1.5 transition-all">
                Explorer <Icons.ArrowRight size={11} />
              </div>
            </button>
          ))}
          <button
            type="button"
            className="rounded-2xl border-2 border-dashed border-ink-200 p-5 flex flex-col items-center justify-center text-ink-500 hover:border-brand-300 hover:bg-brand-50/30 transition-colors min-h-[140px]"
          >
            <Icons.Plus size={20} className="mb-2" />
            <div className="text-sm font-medium">13 autres ministères</div>
            <div className="text-xs mt-0.5">Voir la liste complète</div>
          </button>
        </div>
      </div>
    </section>
  );
}

function News() {
  const news = [
    {
      date: "20 mai 2026",
      tag: "Évolution",
      title:
        "Le module de paiement Tresorpay est désormais opérationnel sur e.Licences",
      excerpt:
        "Les opérateurs économiques peuvent désormais s'acquitter de leurs frais administratifs via le Trésor public ivoirien…",
      img: "Paiement Tresorpay",
    },
    {
      date: "12 mai 2026",
      tag: "Bonne pratique",
      title:
        "Renouvellement : déposez votre dossier dès l'envoi du rappel J-90",
      excerpt:
        "Anticipez de 90 jours minimum pour les catégories C et D afin d'éviter toute interruption d'activité…",
      img: "Renouvellement",
    },
    {
      date: "4 mai 2026",
      tag: "Annonce",
      title:
        "Le délai moyen Cat. A passe sous la barre des 5 jours ouvrés",
      excerpt:
        "Pour la première fois depuis le lancement du portail, le délai moyen de traitement des dossiers simples atteint 4,2j…",
      img: "KPI service",
    },
  ];

  return (
    <section className="py-24 bg-ink-50/40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-brand-700 font-bold mb-2">
              Actualités &amp; annonces
            </div>
            <h2 className="text-4xl font-bold text-ink-900 tracking-tight">
              Les dernières nouvelles
              <br />
              de la plateforme.
            </h2>
          </div>
          <Link
            href="/actualites"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:gap-2.5 transition-all"
          >
            Toutes les actualités <Icons.ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {news.map((n, i) => (
            <article
              key={i}
              className="bg-white rounded-2xl border border-ink-200 overflow-hidden hover:shadow-card transition-all group"
            >
              <div className="h-44 ph-stripes flex items-center justify-center text-ink-500 font-mono text-xs uppercase tracking-wider relative">
                <span className="bg-white/80 px-2 py-1 rounded">{n.img}</span>
                <span className="absolute top-3 left-3 bg-brand-600 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
                  {n.tag}
                </span>
              </div>
              <div className="p-5">
                <div className="text-[11px] text-ink-500 font-medium">
                  {n.date}
                </div>
                <h3 className="mt-1.5 font-bold text-ink-900 leading-snug group-hover:text-brand-700 transition-colors">
                  {n.title}
                </h3>
                <p className="mt-2 text-sm text-ink-600 leading-relaxed line-clamp-2">
                  {n.excerpt}
                </p>
                <a
                  href="#"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 group-hover:gap-2 transition-all"
                >
                  Lire l&apos;article <Icons.ArrowRight size={12} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const items: {
    who: string;
    role: string;
    quote: string;
    cat: string;
    color: "emerald" | "indigo" | "rose";
  }[] = [
    {
      who: "Dr. AKA Yves-Marc",
      role: "Pharmacien titulaire — AGROVALOR SARL",
      quote:
        "J'ai pu suivre mon dossier en temps réel et savoir exactement à quelle étape se trouvait l'instruction. Ma licence m'est parvenue en 42 jours au lieu des 60 jours habituels.",
      cat: "D-Sys",
      color: "rose",
    },
    {
      who: "Fatou Coulibaly",
      role: "Gérante — CHEZ FATOU",
      quote:
        "Le renouvellement automatique avec pré-remplissage m'a fait gagner des heures. Je n'ai eu qu'à ajouter le casier judiciaire et le certificat de salubrité.",
      cat: "B",
      color: "indigo",
    },
    {
      who: "M. Kouamé N'Guessan",
      role: "Directeur — LE BAOBAB SARL",
      quote:
        "Première demande, premier essai. Le wizard est très clair, l'assistance disponible, et le paiement en ligne sans accroc. 5 jours plus tard, j'avais ma licence en PDF.",
      cat: "A",
      color: "emerald",
    },
  ];

  const colorMap: Record<string, string> = {
    emerald: "bg-emerald-600",
    indigo: "bg-indigo-600",
    rose: "bg-rose-600",
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="text-xs uppercase tracking-widest text-brand-700 font-bold mb-2">
            Témoignages
          </div>
          <h2 className="text-4xl font-bold text-ink-900 tracking-tight">
            Ils ont fait confiance à e.Licences.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {items.map((t, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-ink-200 p-7 relative hover:shadow-pop transition-shadow"
            >
              <div className="text-5xl text-brand-200 font-serif leading-none absolute top-3 right-5">
                &ldquo;
              </div>
              <CategoryPill cat={t.cat} />
              <p className="mt-4 text-ink-800 leading-relaxed">{t.quote}</p>
              <div className="mt-6 pt-5 border-t border-ink-100 flex items-center gap-3">
                <div
                  className={cx(
                    "h-10 w-10 rounded-full text-white flex items-center justify-center font-semibold text-sm",
                    colorMap[t.color],
                  )}
                >
                  {t.who
                    .split(" ")
                    .map((s) => s[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div>
                  <div className="font-semibold text-ink-900 text-sm">{t.who}</div>
                  <div className="text-xs text-ink-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq({
  openFaq,
  setOpenFaq,
}: {
  openFaq: number;
  setOpenFaq: (i: number) => void;
}) {
  const items = [
    {
      q: "Quels sont les frais administratifs ?",
      a: "Les frais varient selon le type de licence et le ministère concerné. Ils sont affichés en clair sur la fiche détaillée de chaque licence avant que vous ne lanciez votre demande. Le paiement s'effectue en ligne via Paysecurhb ou Tresorpay.",
    },
    {
      q: "Combien de temps prend l'instruction de mon dossier ?",
      a: "Le délai dépend de la catégorie : 5 jours ouvrés pour la cat. A (sans inspection ni commission), jusqu'à 60 jours pour la cat. D (inspection + commission). Le délai exact est affiché sur chaque fiche et vous est rappelé à la soumission.",
    },
    {
      q: "Que se passe-t-il si mon dossier est incomplet ?",
      a: "Vous serez notifié par email avec la liste précise des éléments à corriger. Votre dossier passe en statut « Complément requis » et vous disposez de 10 jours ouvrés pour fournir les pièces manquantes.",
    },
    {
      q: "Puis-je suivre l'avancement de mon dossier sans me connecter ?",
      a: "Non, le suivi est accessible uniquement depuis votre espace personnel (sécurisé par SSO). En revanche, vous recevez automatiquement un email à chaque changement de statut significatif.",
    },
    {
      q: "Comment vérifier qu'une licence présentée est authentique ?",
      a: "Chaque licence comporte un QR Code et un code de vérification à 4 caractères. Utilisez la page « Vérifier une licence » de notre portail pour confirmer son authenticité en quelques secondes.",
    },
    {
      q: "Puis-je renouveler ma licence en ligne ?",
      a: "Oui. Un rappel automatique vous est envoyé à J-90/J-60 puis à J-15 avant l'échéance. Le formulaire de renouvellement est pré-rempli avec vos données actuelles et vos pièces déjà fournies sont réutilisées.",
    },
  ];

  return (
    <section className="py-24 bg-ink-50/40">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="text-xs uppercase tracking-widest text-brand-700 font-bold mb-2">
            Questions fréquentes
          </div>
          <h2 className="text-4xl font-bold text-ink-900 tracking-tight">
            Tout savoir avant de commencer.
          </h2>
        </div>

        <div className="bg-white rounded-2xl border border-ink-200 overflow-hidden">
          {items.map((it, i) => (
            <div
              key={i}
              className="border-b border-ink-100 last:border-0"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 hover:bg-ink-50/40 text-left"
              >
                <span className="font-semibold text-ink-900">{it.q}</span>
                <div
                  className={cx(
                    "h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all",
                    openFaq === i
                      ? "bg-brand-600 text-white rotate-45"
                      : "bg-ink-100 text-ink-600",
                  )}
                >
                  <Icons.Plus size={14} />
                </div>
              </button>
              {openFaq === i && (
                <div className="px-6 pb-5 text-sm text-ink-600 leading-relaxed fade-up">
                  {it.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section className="py-16 bg-white border-y border-ink-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center text-[11px] uppercase tracking-widest text-ink-500 font-semibold mb-8">
          Sous l&apos;impulsion du Gouvernement et de ses partenaires
        </div>
        <div className="flex items-center justify-around flex-wrap gap-8 opacity-70">
          {[
            "CEPICI",
            "225 INVEST",
            "BANQUE MONDIALE",
            "ARTCI",
            "MINISTÈRE DE L'ÉCONOMIE",
            "ONUDI",
          ].map((p) => (
            <div
              key={p}
              className="h-12 px-6 rounded-md bg-ink-50/60 border border-ink-200 flex items-center font-bold text-ink-700 tracking-tight"
            >
              {p}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
