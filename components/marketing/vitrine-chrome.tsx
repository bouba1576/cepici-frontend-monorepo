"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button, BrandMark } from "@/components/ui";
import { Icons } from "@/components/icons";
import { cx } from "@/lib/cx";

const NAV = [
  { label: "Accueil", href: "/vitrine" },
  { label: "Démarches", href: "/demarches" },
  { label: "Catalogue", href: "/catalogue-public" },
  { label: "Statistiques", href: "/stats" },
  { label: "Actualités", href: "/actualites" },
  { label: "Aide", href: "/aide" },
];

export function VitrineUtilityBar() {
  return (
    <div className="bg-gradient-to-r from-brand-700 via-brand-600 to-brand-700 text-white text-xs">
      <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icons.Globe size={11} className="text-lime-300" />
          <span className="hidden sm:inline">
            Bienvenue sur e.Licences — site officiel des agréments et permis
            d&apos;affaires de la République de Côte d&apos;Ivoire
          </span>
          <span className="sm:hidden">Site officiel CEPICI</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-3">
            <a href="#" className="hover:text-lime-200 inline-flex items-center gap-1.5">
              <Icons.Mail size={11} /> info@elicences.ci
            </a>
            <span className="text-brand-300">·</span>
            <a href="#" className="hover:text-lime-200 inline-flex items-center gap-1.5">
              <Icons.Phone size={11} /> +225 27 20 24 60 00
            </a>
          </div>
          <div className="h-4 w-px bg-white/20 hidden md:block" />
          <select className="bg-transparent border-none text-white text-xs cursor-pointer focus:outline-none">
            <option className="text-ink-900">🇫🇷 Français</option>
            <option className="text-ink-900">🇬🇧 English</option>
          </select>
          <button
            type="button"
            className="bg-accent-500 hover:bg-accent-600 px-3 h-7 rounded-full font-semibold inline-flex items-center gap-1.5 text-[11px]"
          >
            <Icons.HelpCircle size={11} /> Assistance
          </button>
        </div>
      </div>
    </div>
  );
}

export function VitrineHeader() {
  const pathname = usePathname() || "";
  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-ink-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-6">
        <Link href="/vitrine" className="text-left">
          <BrandMark />
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((n) => {
            const active = pathname === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                className={cx(
                  "px-3.5 h-10 inline-flex items-center text-sm font-medium rounded-md transition-colors",
                  active
                    ? "text-brand-700 bg-brand-50"
                    : "text-ink-700 hover:text-brand-700 hover:bg-ink-50",
                )}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/login">
            <Button variant="ghost" icon={Icons.User}>
              Se connecter
            </Button>
          </Link>
          <Link href="/signup">
            <Button icon={Icons.FilePlus}>Créer mon espace</Button>
          </Link>
          <div className="h-10 w-px bg-ink-200 mx-2 hidden md:block" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/armoirie.png"
            alt="République de Côte d'Ivoire"
            className="h-12 w-auto hidden md:block"
          />
        </div>
      </div>
    </header>
  );
}

export function VitrinePreFooterCta() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-800 to-ink-900 text-white py-20">
      <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-lime-400/15 blur-3xl" />
      <div className="absolute -left-16 -bottom-16 h-72 w-72 rounded-full bg-accent-500/15 blur-3xl" />
      <div className="max-w-5xl mx-auto px-6 text-center relative">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
          Prêt à démarrer ?
          <br />
          <span className="text-lime-400">Votre licence n&apos;attend que vous.</span>
        </h2>
        <p className="mt-5 text-brand-100 text-lg max-w-2xl mx-auto">
          Créez votre espace investisseur en moins de 3 minutes et soumettez
          votre 1ère demande dès aujourd&apos;hui.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/signup">
            <Button
              size="lg"
              className="h-14 px-7 text-base bg-white text-brand-800 border-white hover:bg-brand-50"
              iconRight={Icons.ArrowRight}
            >
              Créer mon espace
            </Button>
          </Link>
          <Link href="/login">
            <Button
              size="lg"
              variant="ghost"
              className="h-14 px-7 text-base text-white hover:bg-white/10"
              icon={Icons.User}
            >
              Se connecter
            </Button>
          </Link>
        </div>
        <div className="mt-8 text-xs text-brand-200 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <span className="flex items-center gap-1.5">
            <Icons.CheckCircle size={12} className="text-lime-400" /> 386 licences référencées
          </span>
          <span className="flex items-center gap-1.5">
            <Icons.CheckCircle size={12} className="text-lime-400" /> 22 ministères partenaires
          </span>
          <span className="flex items-center gap-1.5">
            <Icons.CheckCircle size={12} className="text-lime-400" /> Délai garanti
          </span>
          <span className="flex items-center gap-1.5">
            <Icons.CheckCircle size={12} className="text-lime-400" /> Signature électronique
          </span>
        </div>
      </div>
    </section>
  );
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <div className="text-white font-semibold mb-3">{title}</div>
      <ul className="space-y-2">
        {items.map((i) => (
          <li key={i}>
            <a href="#" className="hover:text-white transition-colors text-[13px]">
              {i}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function VitrineFooter() {
  return (
    <footer className="bg-ink-900 text-ink-300 text-sm">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-2 md:grid-cols-5 gap-8">
        <div className="col-span-2 md:col-span-2">
          <BrandMark inverted />
          <p className="mt-5 text-sm leading-relaxed max-w-sm">
            Plateforme officielle de demande, de suivi et de renouvellement des
            licences et permis d&apos;affaires en Côte d&apos;Ivoire.
          </p>
          <div className="mt-5 flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/armoirie.png" alt="" className="h-12 w-auto" />
            <div>
              <div className="text-[10px] uppercase tracking-widest text-ink-400 font-semibold">
                République de
              </div>
              <div className="text-sm font-bold text-white">Côte d&apos;Ivoire</div>
              <div className="text-[10px] text-accent-400 italic">
                Union · Discipline · Travail
              </div>
            </div>
          </div>
        </div>

        <FooterCol
          title="Démarches"
          items={[
            "Catalogue des licences",
            "Nouvelle demande",
            "Renouvellements",
            "Réclamations",
            "Vérifier une licence",
          ]}
        />
        <FooterCol
          title="Ressources"
          items={[
            "Comment ça marche",
            "Guides vidéo",
            "Statistiques publiques",
            "Actualités",
            "Aide & FAQ",
          ]}
        />
        <FooterCol
          title="Contact"
          items={[
            "+225 27 20 24 60 00",
            "info@elicences.ci",
            "Plateau, Abidjan",
            "Lun. — Ven. 8h–18h",
            "Centre d'assistance",
          ]}
        />
      </div>

      <div className="border-t border-ink-700">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between flex-wrap gap-3 text-xs text-ink-400">
          <div>
            © 2026 CEPICI — Centre de Promotion des Investissements en Côte
            d&apos;Ivoire. Tous droits réservés.
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white">
              Mentions légales
            </a>
            <a href="#" className="hover:text-white">
              Politique de confidentialité
            </a>
            <a href="#" className="hover:text-white">
              Accessibilité
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
