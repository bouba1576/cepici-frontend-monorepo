"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, BrandMark, Field, Input } from "@/components/ui";
import { Icons } from "@/components/icons";

export default function AdminLoginPage() {
  const router = useRouter();
  const [step, setStep] = useState<"credentials" | "otp">("credentials");
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);

  return (
    <div className="min-h-screen bg-ink-50 flex relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #1d284b 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-brand-500 via-accent-500 to-brand-700" />

      <div className="relative flex-1 flex">
        <div className="hidden lg:flex flex-col justify-between flex-1 p-12 bg-ink-900 text-white relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "radial-gradient(circle at 80% 20%, white 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-brand-500/10 blur-3xl" />
          <div className="absolute top-1/3 -left-20 h-64 w-64 rounded-full bg-accent-500/5 blur-3xl" />

          <div className="relative">
            <BrandMark inverted />
          </div>

          <div className="relative">
            <div className="text-[11px] uppercase tracking-widest text-brand-300 font-semibold mb-3">
              Back-office CEPICI
            </div>
            <h1 className="text-4xl font-semibold tracking-tight leading-[1.1]">
              Espace d&apos;instruction
              <br />
              <span className="text-brand-300">et de pilotage.</span>
            </h1>
            <p className="mt-5 text-ink-300 max-w-md leading-relaxed">
              Plateforme réservée aux agents du Centre de Promotion des
              Investissements en Côte d&apos;Ivoire et aux administrations
              partenaires habilitées.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6 max-w-lg">
              <Metric value="284" label="Agents actifs" />
              <Metric value="12" label="Administrations" />
              <Metric value="99,5%" label="Disponibilité" />
            </div>
          </div>

          <div className="relative flex items-center justify-between text-xs text-ink-400">
            <div className="flex items-center gap-2">
              <Icons.ShieldCheck size={14} />
              SSO Keycloak · 2FA obligatoire · TLS 1.3
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 pulse-dot" />
              Service nominal
            </div>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center p-8 bg-white relative">
          <div className="w-full max-w-md">
            <div className="lg:hidden mb-8 flex justify-center">
              <BrandMark />
            </div>

            <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold bg-ink-900 text-white px-2.5 py-1 rounded mb-5">
              <Icons.ShieldCheck size={11} />
              Espace agent — Accès restreint
            </div>

            {step === "credentials" ? (
              <div className="fade-up">
                <h2 className="text-2xl font-semibold text-ink-900 tracking-tight">
                  Authentification agent
                </h2>
                <p className="mt-1.5 text-sm text-ink-500">
                  Utilisez votre compte CEPICI ou de l&apos;administration partenaire.
                </p>

                <Button
                  size="lg"
                  className="w-full mt-6"
                  icon={Icons.ShieldCheck}
                  onClick={() => setStep("otp")}
                >
                  Connexion SSO Keycloak
                </Button>

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-ink-200" />
                  </div>
                  <div className="relative flex justify-center text-[11px] uppercase tracking-widest">
                    <span className="bg-white px-3 text-ink-400">
                      ou identifiants directs
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <Field label="Email professionnel" required>
                    <Input type="email" defaultValue="t.bamba@cepici.ci" />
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
                  <div className="flex items-center justify-between text-xs">
                    <label className="flex items-center gap-2 text-ink-600">
                      <input
                        type="checkbox"
                        className="rounded border-ink-300"
                      />{" "}
                      Poste de confiance (8h)
                    </label>
                    <a href="#" className="text-brand-700 hover:underline font-medium">
                      Mot de passe oublié ?
                    </a>
                  </div>
                  <Button
                    size="lg"
                    className="w-full mt-2"
                    iconRight={Icons.ArrowRight}
                    onClick={() => setStep("otp")}
                  >
                    Continuer
                  </Button>
                </div>
              </div>
            ) : (
              <div className="fade-up">
                <button
                  type="button"
                  onClick={() => setStep("credentials")}
                  className="text-xs text-ink-500 hover:text-brand-700 inline-flex items-center gap-1 mb-4"
                >
                  <Icons.ArrowLeft size={12} /> Retour
                </button>
                <h2 className="text-2xl font-semibold text-ink-900 tracking-tight">
                  Vérification en deux étapes
                </h2>
                <p className="mt-1.5 text-sm text-ink-500">
                  Saisissez le code à 6 chiffres envoyé sur{" "}
                  <span className="font-medium text-ink-700">+225 ** ** 24 56</span>.
                </p>

                <div className="mt-7">
                  <div className="flex gap-2 justify-center">
                    {otp.map((v, i) => (
                      <input
                        key={i}
                        value={v || (i < 4 ? "•" : "")}
                        onChange={(e) => {
                          const newOtp = [...otp];
                          newOtp[i] = e.target.value.slice(-1);
                          setOtp(newOtp);
                        }}
                        className="h-14 w-12 rounded-lg border-2 border-ink-200 text-center text-2xl font-bold text-ink-900 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200 tabular-nums"
                        maxLength={1}
                      />
                    ))}
                  </div>
                  <div className="mt-3 text-center text-xs text-ink-500">
                    Vous n&apos;avez pas reçu le code ?{" "}
                    <button
                      type="button"
                      className="text-brand-700 font-medium hover:underline"
                    >
                      Renvoyer (32s)
                    </button>
                  </div>
                </div>

                <Button
                  size="lg"
                  className="w-full mt-6"
                  icon={Icons.ShieldCheck}
                  onClick={() => router.push("/admin")}
                >
                  Valider et accéder
                </Button>

                <div className="mt-5 rounded-lg bg-amber-50 border border-amber-200 p-3 flex items-start gap-2">
                  <Icons.Info
                    size={14}
                    className="text-amber-700 mt-0.5 flex-shrink-0"
                  />
                  <p className="text-xs text-amber-900">
                    L&apos;authentification 2FA est obligatoire pour tous les
                    agents. Activez l&apos;authentificateur sur votre poste de
                    travail si ce n&apos;est pas déjà fait.
                  </p>
                </div>
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-ink-100 flex items-center justify-between text-[11px] text-ink-500">
              <div>© 2026 CEPICI — République de Côte d&apos;Ivoire</div>
              <Link href="/help" className="hover:text-brand-700">
                Assistance DSI
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="text-3xl font-semibold tabular-nums">{value}</div>
      <div className="text-[11px] text-ink-400 uppercase tracking-wider mt-1 leading-tight">
        {label}
      </div>
    </div>
  );
}
