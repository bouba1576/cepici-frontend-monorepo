"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, BrandMark, Field, Input, Select } from "@/components/ui";
import { Icons, type IconComponent } from "@/components/icons";
import { cx } from "@/lib/cx";

type AccountType = "entreprise" | "personne" | "diaspora";

const ACCOUNT_TYPES: {
  id: AccountType;
  title: string;
  desc: string;
  icon: IconComponent;
  recommended?: boolean;
}[] = [
  {
    id: "entreprise",
    title: "Personne Morale",
    desc: "SARL, SA, SAS, entreprise individuelle inscrite au RCCM ivoirien.",
    icon: Icons.Building,
    recommended: true,
  },
  {
    id: "personne",
    title: "Personne physique",
    desc: "Auto-entrepreneur, profession libérale, particulier ou résident ivoirien.",
    icon: Icons.User,
  },
  {
    id: "diaspora",
    title: "Investisseur étranger",
    desc: "Investisseur étranger ou ivoirien établi à l'étranger.",
    icon: Icons.Globe,
  },
];

export default function SignupPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [accountType, setAccountType] = useState<AccountType>("entreprise");

  return (
    <div className="min-h-screen bg-ink-50 flex relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-brand-500 via-lime-400 to-accent-500" />

      {/* Fixed header */}
      <header className="fixed top-1 inset-x-0 z-20 bg-white/90 backdrop-blur border-b border-ink-100 h-16">
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <Link href="/vitrine" className="inline-flex items-center gap-2">
            <BrandMark />
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-sm text-ink-600 hidden md:inline">
              Déjà un compte ?
            </span>
            <Link href="/login">
              <Button variant="secondary">Se connecter</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 flex pt-16">
        {/* Left side — marketing */}
        <div className="hidden lg:flex w-2/5 bg-gradient-to-br from-brand-700 via-brand-800 to-ink-900 text-white p-12 relative overflow-hidden">
          <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-lime-400/10 blur-3xl" />
          <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-accent-500/10 blur-3xl" />
          <div className="relative flex flex-col justify-center">
            <div className="text-[11px] uppercase tracking-widest text-lime-300 font-bold mb-3">
              Création d&apos;espace
            </div>
            <h1 className="text-4xl font-bold tracking-tight leading-[1.1]">
              Quelques minutes,
              <br />
              <span className="text-lime-400">des années d&apos;usage.</span>
            </h1>
            <p className="mt-5 text-brand-100 leading-relaxed max-w-md">
              Un seul compte pour toutes vos démarches d&apos;agréments et
              permis auprès de 22 ministères ivoiriens.
            </p>

            <div className="mt-12 space-y-5">
              {[
                {
                  i: Icons.CheckCircle,
                  t: "Profil pré-rempli depuis le RCCM",
                  d: "Vos données légales sont automatiquement récupérées.",
                },
                {
                  i: Icons.RefreshCw,
                  t: "Renouvellements automatisés",
                  d: "Plus de risque d'oubli, nous vous prévenons à l'avance.",
                },
                {
                  i: Icons.ShieldCheck,
                  t: "Données chiffrées AES-256",
                  d: "Confidentialité garantie, hébergement souverain.",
                },
              ].map((b, i) => {
                const Icon = b.i;
                return (
                  <div key={i} className="flex gap-3">
                    <div className="h-9 w-9 rounded-lg bg-white/10 ring-1 ring-white/20 flex items-center justify-center text-lime-300 flex-shrink-0">
                      <Icon size={16} />
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-white">
                        {b.t}
                      </div>
                      <div className="text-xs text-brand-100 mt-0.5">{b.d}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 flex items-center gap-4 text-xs text-brand-200 border-t border-white/10 pt-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/armoirie.png"
                alt=""
                className="h-12 w-auto"
              />
              <div>
                <div className="font-medium">Service public officiel</div>
                <div className="text-brand-300 mt-0.5">
                  Sous tutelle du CEPICI · République de Côte d&apos;Ivoire
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right side — form */}
        <div className="flex-1 flex items-start justify-center p-8 lg:p-12 overflow-y-auto">
          <div className="w-full max-w-xl py-4">
            {/* Stepper */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                {([1, 2, 3] as const).map((n) => (
                  <Fragment key={n}>
                    <div
                      className={cx(
                        "h-8 w-8 rounded-full flex items-center justify-center font-semibold text-sm transition-colors",
                        n < step
                          ? "bg-emerald-500 text-white"
                          : n === step
                            ? "bg-brand-600 text-white ring-4 ring-brand-100"
                            : "bg-ink-100 text-ink-500",
                      )}
                    >
                      {n < step ? <Icons.Check size={14} /> : n}
                    </div>
                    {n < 3 && (
                      <div
                        className={cx(
                          "w-12 h-0.5",
                          n < step ? "bg-emerald-400" : "bg-ink-200",
                        )}
                      />
                    )}
                  </Fragment>
                ))}
              </div>
              <div className="text-xs text-ink-500">
                Étape{" "}
                <span className="font-semibold text-ink-800">{step}</span> sur 3
              </div>
            </div>

            <div className="fade-up" key={step}>
              {step === 1 && (
                <>
                  <h2 className="text-2xl font-bold text-ink-900 tracking-tight">
                    Vous êtes…
                  </h2>
                  <p className="mt-1.5 text-sm text-ink-500">
                    Sélectionnez le type d&apos;espace que vous souhaitez créer.
                  </p>

                  <div className="mt-6 space-y-3">
                    {ACCOUNT_TYPES.map((t) => {
                      const Icon = t.icon;
                      const sel = accountType === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setAccountType(t.id)}
                          className={cx(
                            "w-full text-left p-4 rounded-xl border-2 transition-all flex items-center gap-4 relative",
                            sel
                              ? "border-brand-500 bg-brand-50/40 ring-2 ring-brand-100"
                              : "border-ink-200 hover:border-ink-300",
                          )}
                        >
                          <div
                            className={cx(
                              "h-12 w-12 rounded-xl flex items-center justify-center flex-shrink-0",
                              sel
                                ? "bg-brand-600 text-white"
                                : "bg-ink-100 text-ink-600",
                            )}
                          >
                            <Icon size={20} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-ink-900">
                                {t.title}
                              </span>
                              {t.recommended && (
                                <span className="text-[10px] font-bold uppercase tracking-wider bg-accent-500 text-white px-1.5 py-0.5 rounded">
                                  Le + courant
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-ink-500 mt-0.5">
                              {t.desc}
                            </div>
                          </div>
                          <div
                            className={cx(
                              "h-5 w-5 rounded-full border-2 flex items-center justify-center",
                              sel
                                ? "border-brand-600 bg-brand-600"
                                : "border-ink-300",
                            )}
                          >
                            {sel && (
                              <Icons.Check size={12} className="text-white" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <Button
                    size="lg"
                    className="w-full mt-7 h-12"
                    iconRight={Icons.ArrowRight}
                    onClick={() => setStep(2)}
                  >
                    Continuer
                  </Button>
                </>
              )}

              {step === 2 && (
                <>
                  <h2 className="text-2xl font-bold text-ink-900 tracking-tight">
                    Vos informations
                  </h2>
                  {accountType === "entreprise" && (
                    <p className="mt-1.5 text-sm text-ink-500">
                      Nous récupérerons automatiquement vos données depuis le
                      RCCM ivoirien.
                    </p>
                  )}

                  <div className="mt-6 space-y-4">
                    {accountType === "entreprise" && (
                      <>
                        <Field
                          label="N° RCCM"
                          required
                          hint="Format : CI-XXX-AAAA-X-NNNNN"
                        >
                          <Input
                            defaultValue="CI-ABJ-2024-B-08412"
                            className="font-mono"
                          />
                        </Field>
                        <Field
                          label="N° Identifiant Fiscal Unique (NIF)"
                          required
                        >
                          <Input
                            defaultValue="1124780 D"
                            className="font-mono"
                          />
                        </Field>

                        <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3 flex items-start gap-2.5">
                          <Icons.CheckCircle
                            size={16}
                            className="text-emerald-600 mt-0.5 flex-shrink-0"
                          />
                          <div className="text-sm">
                            <div className="font-medium text-emerald-900">
                              Entreprise reconnue
                            </div>
                            <div className="text-emerald-800 mt-1">
                              <span className="font-semibold">
                                AGROVALOR SARL
                              </span>{" "}
                              · Représentant légal : M. Kouamé N&apos;Guessan ·
                              Siège : Cocody, Abidjan
                            </div>
                          </div>
                        </div>
                      </>
                    )}

                    <div className="grid grid-cols-2 gap-3">
                      <Field label="Prénom" required>
                        <Input defaultValue="Kouamé" />
                      </Field>
                      <Field label="Nom" required>
                        <Input defaultValue="N'Guessan" />
                      </Field>
                    </div>

                    <Field
                      label="Email professionnel"
                      required
                      hint="Servira d'identifiant de connexion"
                    >
                      <Input
                        type="email"
                        defaultValue="kouame.nguessan@agrovalor.ci"
                      />
                    </Field>

                    <div className="grid grid-cols-3 gap-2">
                      <Field label="Indicatif" className="col-span-1">
                        <Select defaultValue="+225">
                          <option>+225</option>
                          <option>+33</option>
                          <option>+1</option>
                        </Select>
                      </Field>
                      <Field
                        label="Téléphone mobile"
                        required
                        className="col-span-2"
                      >
                        <Input defaultValue="07 89 12 34 56" />
                      </Field>
                    </div>

                    <Field
                      label="Mot de passe"
                      required
                      hint="12 caractères minimum, une majuscule, un chiffre, un caractère spécial"
                    >
                      <Input type="password" defaultValue="••••••••••••••" />
                      <div className="mt-2 flex gap-1.5">
                        {[1, 2, 3, 4].map((b) => (
                          <div
                            key={b}
                            className={cx(
                              "h-1.5 flex-1 rounded-full",
                              b <= 3 ? "bg-emerald-500" : "bg-ink-200",
                            )}
                          />
                        ))}
                      </div>
                      <div className="mt-1 text-[11px] text-emerald-700 font-medium">
                        Robuste — bon mot de passe
                      </div>
                    </Field>
                  </div>

                  <div className="flex items-center justify-between mt-6">
                    <Button
                      variant="ghost"
                      icon={Icons.ArrowLeft}
                      onClick={() => setStep(1)}
                    >
                      Précédent
                    </Button>
                    <Button
                      size="lg"
                      iconRight={Icons.ArrowRight}
                      onClick={() => setStep(3)}
                    >
                      Continuer
                    </Button>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <h2 className="text-2xl font-bold text-ink-900 tracking-tight">
                    Vérification &amp; conditions
                  </h2>
                  <p className="mt-1.5 text-sm text-ink-500">
                    Dernière étape avant votre activation.
                  </p>

                  {/* Email verification */}
                  <div className="mt-6 rounded-xl border border-brand-200 bg-brand-50/40 p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="h-10 w-10 rounded-lg bg-brand-600 text-white flex items-center justify-center">
                        <Icons.Mail size={16} />
                      </div>
                      <div>
                        <div className="font-semibold text-ink-900">
                          Vérification de votre email
                        </div>
                        <div className="text-xs text-ink-600">
                          Un code à 6 chiffres a été envoyé à{" "}
                          <span className="font-medium text-ink-800">
                            kouame.nguessan@agrovalor.ci
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 justify-center mt-4">
                      {["4", "1", "9", "8", "0", "2"].map((v, i) => (
                        <input
                          key={i}
                          defaultValue={v}
                          maxLength={1}
                          className="h-12 w-10 rounded-md border-2 border-ink-200 text-center text-xl font-bold text-ink-900 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200 tabular-nums"
                        />
                      ))}
                    </div>
                    <div className="mt-2.5 text-center text-[11px] text-ink-500">
                      Code reçu •{" "}
                      <button
                        type="button"
                        className="text-brand-700 font-medium hover:underline"
                      >
                        Renvoyer
                      </button>
                    </div>
                  </div>

                  {/* Consents */}
                  <div className="mt-5 space-y-3">
                    <label className="flex items-start gap-3 p-3 rounded-lg border border-ink-200 hover:bg-ink-50/40 cursor-pointer">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="mt-1 text-brand-600"
                      />
                      <div className="text-sm">
                        <div className="text-ink-900">
                          J&apos;accepte les{" "}
                          <a
                            href="#"
                            className="text-brand-700 font-medium"
                          >
                            conditions générales d&apos;utilisation
                          </a>{" "}
                          de la plateforme e.Licences
                        </div>
                      </div>
                    </label>
                    <label className="flex items-start gap-3 p-3 rounded-lg border border-ink-200 hover:bg-ink-50/40 cursor-pointer">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="mt-1 text-brand-600"
                      />
                      <div className="text-sm">
                        <div className="text-ink-900">
                          J&apos;accepte la{" "}
                          <a
                            href="#"
                            className="text-brand-700 font-medium"
                          >
                            politique de protection des données
                          </a>{" "}
                          personnelles (loi 2013-450)
                        </div>
                      </div>
                    </label>
                    <label className="flex items-start gap-3 p-3 rounded-lg border border-ink-200 hover:bg-ink-50/40 cursor-pointer">
                      <input type="checkbox" className="mt-1 text-brand-600" />
                      <div className="text-sm">
                        <div className="text-ink-900">
                          Je souhaite recevoir les actualités et nouveautés du
                          portail par email{" "}
                          <span className="text-ink-500">(facultatif)</span>
                        </div>
                      </div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between mt-6">
                    <Button
                      variant="ghost"
                      icon={Icons.ArrowLeft}
                      onClick={() => setStep(2)}
                    >
                      Précédent
                    </Button>
                    <Button
                      size="lg"
                      iconRight={Icons.CheckCircle}
                      variant="success"
                      onClick={() => router.push("/dashboard")}
                    >
                      Créer mon espace
                    </Button>
                  </div>

                  <div className="mt-6 rounded-lg bg-ink-50 p-3 flex items-start gap-2 text-xs text-ink-600">
                    <Icons.ShieldCheck
                      size={14}
                      className="text-emerald-600 mt-0.5 flex-shrink-0"
                    />
                    <span>
                      Votre espace est créé immédiatement. Une session
                      sécurisée s&apos;ouvre automatiquement et vous serez
                      redirigé vers votre tableau de bord.
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
