"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Button, BrandMark, Field, Input } from "@/components/ui";
import { Icons } from "@/components/icons";
import { cx } from "@/lib/cx";

type Ministry = {
  id: string;
  name: string;
  code: string;
  sector: string;
  domain: string;
  color: string;
};

// Mapping email-domain → ministry. La détection se fait sur le segment central
// de l'adresse (ex. k.yao@sante.gov.ci → sante).
const MINISTRIES: Ministry[] = [
  { id: "sante",     name: "Ministère de la Santé",          code: "MS",   sector: "Santé · Pharmacie · Médicaments",       domain: "sante.gov.ci",        color: "from-cyan-500 to-teal-600" },
  { id: "commerce",  name: "Ministère du Commerce",          code: "MC",   sector: "Commerce intérieur & extérieur",        domain: "commerce.gov.ci",     color: "from-amber-500 to-orange-600" },
  { id: "transport", name: "Ministère des Transports",       code: "MT",   sector: "Transport public · Logistique",         domain: "transports.gov.ci",   color: "from-blue-500 to-indigo-600" },
  { id: "construct", name: "Ministère de la Construction",   code: "MC2",  sector: "BTP · Aménagement urbain",              domain: "construction.gov.ci", color: "from-stone-500 to-stone-700" },
  { id: "tourisme",  name: "Ministère du Tourisme",          code: "MTO",  sector: "Tourisme · Restauration · Hôtellerie",  domain: "tourisme.gov.ci",     color: "from-rose-500 to-pink-600" },
  { id: "mines",     name: "Ministère des Mines",            code: "MM",   sector: "Exploitation minière · Énergie",         domain: "mines.gov.ci",        color: "from-orange-600 to-amber-800" },
  { id: "edu",       name: "Ministère de l'Éducation",        code: "ME",   sector: "Établissements privés · Formation",     domain: "education.gov.ci",    color: "from-violet-500 to-purple-700" },
  { id: "secu",      name: "Ministère de la Sécurité",       code: "MS2",  sector: "Sécurité privée · Sûreté",              domain: "securite.gov.ci",     color: "from-slate-600 to-slate-800" },
  { id: "comm",      name: "Ministère de la Communication",  code: "MCom", sector: "Médias · Imprimerie · TIC",             domain: "communication.gov.ci", color: "from-fuchsia-500 to-purple-700" },
];

function detectMinistry(email: string): Ministry | null {
  const at = email.indexOf("@");
  if (at < 0) return null;
  const domain = email.slice(at + 1).toLowerCase().trim();
  return MINISTRIES.find((m) => m.domain === domain) ?? null;
}

export default function MinistryLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("k.yao@sante.gov.ci");

  const detected = useMemo(() => detectMinistry(email), [email]);

  return (
    <div className="min-h-screen bg-ink-50 flex flex-col relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#0d4a4a] via-teal-500 to-cyan-500" />

      <header className="h-20 bg-white border-b border-ink-200 flex items-center justify-between px-8 flex-shrink-0 relative">
        <BrandMark />
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2 text-xs text-ink-500">
            <Icons.Globe size={13} />
            Portail Administrations Publiques
          </div>
          <div className="h-10 w-px bg-ink-200 hidden md:block" />
          <div className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/armoirie.png"
              alt="Armoiries de la République de Côte d'Ivoire"
              className="h-14 w-auto"
            />
            <div className="leading-tight hidden md:block">
              <div className="text-[9px] uppercase tracking-[0.18em] font-semibold text-ink-500">
                République de
              </div>
              <div className="text-xs font-bold text-ink-900 mt-0.5">
                Côte d&apos;Ivoire
              </div>
              <div className="text-[9px] uppercase tracking-wider text-accent-600 font-medium mt-0.5 italic">
                Union · Discipline · Travail
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-8 fade-up">
        <div className="w-full max-w-md">
          <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold bg-teal-100 text-teal-800 px-2.5 py-1 rounded mb-4">
            <Icons.Building size={11} />
            Portail Ministères &amp; Administrations
          </div>

          <h2 className="text-2xl font-semibold text-ink-900 tracking-tight">
            Connectez-vous à votre espace
          </h2>
          <p className="mt-1.5 text-sm text-ink-500">
            Saisissez votre email institutionnel — votre ministère sera détecté
            automatiquement.
          </p>

          <div className="space-y-4 mt-6">
            <Field
              label="Email professionnel"
              required
              hint="Ex. prenom.nom@<ministère>.gov.ci"
            >
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Field>

            {/* Detected ministry banner */}
            {detected ? (
              <div className="rounded-xl border-2 border-teal-300 bg-teal-50/40 p-3 flex items-center gap-3 fade-up">
                <div
                  className={cx(
                    "h-11 w-11 rounded-lg bg-gradient-to-br flex items-center justify-center text-white flex-shrink-0 text-sm font-bold",
                    detected.color,
                  )}
                >
                  {detected.code}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] uppercase tracking-widest text-teal-700 font-semibold">
                    Ministère détecté
                  </div>
                  <div className="font-semibold text-ink-900 text-sm truncate">
                    {detected.name}
                  </div>
                  <div className="text-[11px] text-ink-500 truncate">
                    {detected.sector}
                  </div>
                </div>
                <Icons.CheckCircle
                  size={20}
                  className="text-teal-600 flex-shrink-0"
                />
              </div>
            ) : email.includes("@") ? (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 flex items-start gap-2.5">
                <Icons.AlertTriangle
                  size={16}
                  className="text-amber-700 mt-0.5 flex-shrink-0"
                />
                <div className="text-xs text-amber-900">
                  <span className="font-semibold">
                    Domaine non reconnu.
                  </span>{" "}
                  Votre email doit utiliser un domaine ministériel officiel
                  (<span className="font-mono">@*.gov.ci</span>). Contactez votre
                  administrateur local si nécessaire.
                </div>
              </div>
            ) : null}

            <Field label="Mot de passe" required>
              <div className="relative">
                <Input type="password" defaultValue="••••••••••••" />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700"
                >
                  <Icons.Eye size={16} />
                </button>
              </div>
            </Field>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-ink-600">
                <input
                  type="checkbox"
                  className="rounded border-ink-300"
                />{" "}
                Poste de confiance (8h)
              </label>
              <a
                href="#"
                className="text-teal-700 hover:underline font-medium"
              >
                Mot de passe oublié ?
              </a>
            </div>

            <Button
              size="lg"
              className="w-full mt-2 bg-[#0d4a4a] hover:bg-[#0a3838] text-white border-0"
              iconRight={Icons.ArrowRight}
              disabled={!detected}
              onClick={() => router.push("/ministry")}
            >
              Se connecter
            </Button>

            <div className="relative my-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-ink-200" />
              </div>
              <div className="relative flex justify-center text-[11px] uppercase tracking-widest">
                <span className="bg-ink-50 px-3 text-ink-400">ou</span>
              </div>
            </div>

            <Button
              size="lg"
              variant="secondary"
              className="w-full"
              icon={Icons.ShieldCheck}
              onClick={() => router.push("/ministry")}
            >
              Connexion SSO Keycloak
            </Button>

            <div className="mt-6 rounded-lg bg-cyan-50 border border-cyan-200 p-3 flex items-start gap-2">
              <Icons.Info
                size={14}
                className="text-cyan-700 mt-0.5 flex-shrink-0"
              />
              <p className="text-xs text-cyan-900">
                Si vous êtes habilité dans plusieurs administrations, vous
                pourrez basculer entre elles depuis votre tableau de bord.
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-ink-200 bg-white px-8 py-4 flex items-center justify-between text-[11px] text-ink-500">
        <div>© 2026 CEPICI · Plateforme interministérielle</div>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-teal-700">
            Conditions d&apos;utilisation
          </a>
          <a href="#" className="hover:text-teal-700">
            Support technique
          </a>
        </div>
      </footer>
    </div>
  );
}
