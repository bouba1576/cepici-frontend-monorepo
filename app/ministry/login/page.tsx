"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, BrandMark, Field, Input } from "@/components/ui";
import { Icons } from "@/components/icons";
import { cx } from "@/lib/cx";

type Ministry = {
  id: string;
  name: string;
  code: string;
  sector: string;
  count: string;
  color: string;
};

const ministries: Ministry[] = [
  { id: "sante", name: "Ministère de la Santé", code: "MS", sector: "Santé · Pharmacie · Médicaments", count: "184 dossiers", color: "from-cyan-500 to-teal-600" },
  { id: "commerce", name: "Ministère du Commerce", code: "MC", sector: "Commerce intérieur & extérieur", count: "312 dossiers", color: "from-amber-500 to-orange-600" },
  { id: "transport", name: "Ministère des Transports", code: "MT", sector: "Transport public · Logistique", count: "142 dossiers", color: "from-blue-500 to-indigo-600" },
  { id: "construct", name: "Ministère de la Construction", code: "MC2", sector: "BTP · Aménagement urbain", count: "98 dossiers", color: "from-stone-500 to-stone-700" },
  { id: "tourisme", name: "Ministère du Tourisme", code: "MTO", sector: "Tourisme · Restauration · Hôtellerie", count: "124 dossiers", color: "from-rose-500 to-pink-600" },
  { id: "mines", name: "Ministère des Mines", code: "MM", sector: "Exploitation minière · Énergie", count: "67 dossiers", color: "from-orange-600 to-amber-800" },
  { id: "edu", name: "Ministère de l'Éducation", code: "ME", sector: "Établissements privés · Formation", count: "53 dossiers", color: "from-violet-500 to-purple-700" },
  { id: "secu", name: "Ministère de la Sécurité", code: "MS2", sector: "Sécurité privée · Sûreté", count: "41 dossiers", color: "from-slate-600 to-slate-800" },
  { id: "comm", name: "Ministère de la Communication", code: "MCom", sector: "Médias · Imprimerie · TIC", count: "29 dossiers", color: "from-fuchsia-500 to-purple-700" },
];

export default function MinistryLoginPage() {
  const router = useRouter();
  const [step, setStep] = useState<"ministry" | "credentials">("ministry");
  const [selectedMin, setSelectedMin] = useState<string | null>(null);
  const m = ministries.find((x) => x.id === selectedMin) || ministries[0];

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

      <main className="flex-1 flex">
        {step === "ministry" ? (
          <div className="flex-1 max-w-6xl mx-auto px-8 py-12 fade-up">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold bg-teal-100 text-teal-800 px-2.5 py-1 rounded mb-4">
                <Icons.Building size={11} />
                Étape 1 / 2 · Sélection de l&apos;administration
              </div>
              <h1 className="text-3xl font-semibold text-ink-900 tracking-tight">
                Bienvenue sur le portail Ministères
              </h1>
              <p className="mt-2 text-ink-600">
                Sélectionnez votre administration pour continuer.
              </p>
            </div>

            <div className="max-w-xl mx-auto mb-8">
              <div className="relative">
                <Icons.Search
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400"
                />
                <Input
                  className="h-12 pl-10 pr-3 text-base shadow-card border-ink-200"
                  placeholder="Rechercher votre administration…"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 max-w-5xl mx-auto">
              {ministries.map((mn) => {
                const isSelected = selectedMin === mn.id;
                return (
                  <button
                    key={mn.id}
                    type="button"
                    onClick={() => setSelectedMin(mn.id)}
                    onDoubleClick={() => {
                      setSelectedMin(mn.id);
                      setStep("credentials");
                    }}
                    className={cx(
                      "text-left bg-white rounded-xl border-2 p-4 transition-all relative group",
                      isSelected
                        ? "border-teal-500 ring-2 ring-teal-100 shadow-pop"
                        : "border-ink-200 hover:border-ink-300 hover:shadow-card",
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={cx(
                          "h-11 w-11 rounded-lg bg-gradient-to-br flex items-center justify-center text-white flex-shrink-0 text-sm font-bold tracking-tight",
                          mn.color,
                        )}
                      >
                        {mn.code}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-ink-900 text-sm leading-snug">
                          {mn.name}
                        </div>
                        <div className="text-[11px] text-ink-500 mt-0.5 truncate">
                          {mn.sector}
                        </div>
                        <div className="mt-2 flex items-center gap-1.5 text-[11px] text-ink-600">
                          <Icons.FileText size={11} />
                          <span>{mn.count} en cours</span>
                        </div>
                      </div>
                    </div>
                    {isSelected && (
                      <div className="absolute top-3 right-3 h-5 w-5 rounded-full bg-teal-500 text-white flex items-center justify-center">
                        <Icons.Check size={11} />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex justify-center">
              <Button
                size="lg"
                disabled={!selectedMin}
                iconRight={Icons.ArrowRight}
                onClick={() => setStep("credentials")}
                className="bg-[#0d4a4a] hover:bg-[#0a3838] text-white border-0"
              >
                Continuer vers la connexion
              </Button>
            </div>

            <div className="mt-8 text-center text-xs text-ink-500">
              <span className="text-ink-400">Astuce —</span> double-cliquez sur
              une administration pour aller directement à la connexion.
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center p-8 fade-up">
            <div className="w-full max-w-md">
              <button
                type="button"
                onClick={() => setStep("ministry")}
                className="text-xs text-ink-500 hover:text-teal-700 inline-flex items-center gap-1 mb-4"
              >
                <Icons.ArrowLeft size={12} /> Changer d&apos;administration
              </button>

              <div className="flex items-center gap-3 rounded-xl bg-white border border-ink-200 p-3 mb-6">
                <div
                  className={cx(
                    "h-11 w-11 rounded-lg bg-gradient-to-br flex items-center justify-center text-white flex-shrink-0 text-sm font-bold",
                    m.color,
                  )}
                >
                  {m.code}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] uppercase tracking-widest text-ink-500 font-semibold">
                    Vous vous connectez à
                  </div>
                  <div className="font-semibold text-ink-900 text-sm truncate">
                    {m.name}
                  </div>
                </div>
              </div>

              <h2 className="text-2xl font-semibold text-ink-900 tracking-tight">
                Authentification
              </h2>
              <p className="mt-1.5 text-sm text-ink-500">
                Étape 2 / 2 — Identifiants agent.
              </p>

              <div className="space-y-4 mt-6">
                <Field label="Email professionnel" required>
                  <Input type="email" defaultValue="k.yao@sante.gov.ci" />
                </Field>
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
                <Field label="Rôle pour cette session" required>
                  <select className="w-full h-10 px-3 bg-white border border-ink-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500">
                    <option>Inspecteur · Service licences</option>
                    <option>Membre de commission</option>
                    <option>Secrétaire de commission</option>
                    <option>Instructeur</option>
                  </select>
                </Field>

                <Button
                  size="lg"
                  className="w-full mt-2 bg-[#0d4a4a] hover:bg-[#0a3838] text-white border-0"
                  iconRight={Icons.ArrowRight}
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
          </div>
        )}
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
