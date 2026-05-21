"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, BrandMark, Field, Input } from "@/components/ui";
import { Icons } from "@/components/icons";

export default function PublicLoginPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-brand-700 via-brand-800 to-ink-900 text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, white 1px, transparent 1px), radial-gradient(circle at 80% 80%, white 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute -right-40 -bottom-40 h-[600px] w-[600px] rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute -left-20 -top-20 h-[400px] w-[400px] rounded-full bg-lime-400/10 blur-3xl" />

        <div className="relative flex flex-col justify-between p-12 w-full">
          <BrandMark inverted />

          <div>
            <div className="text-[11px] uppercase tracking-widest text-brand-200 font-semibold mb-3">
              Plateforme officielle
            </div>
            <h1 className="text-5xl font-semibold tracking-tight leading-[1.05]">
              Vos licences
              <br />
              <span className="text-lime-400">d&apos;affaires en ligne.</span>
            </h1>
            <p className="mt-5 text-brand-100 max-w-md leading-relaxed">
              Soumettez, suivez et renouvelez vos demandes d&apos;agréments et
              permis d&apos;affaires auprès des administrations ivoiriennes —
              sans déplacement, sans papier.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <div className="text-3xl font-semibold tabular-nums">4,2 j</div>
                <div className="text-[11px] text-brand-200 uppercase tracking-wider mt-1">
                  Délai moyen
                  <br />
                  catégorie A
                </div>
              </div>
              <div>
                <div className="text-3xl font-semibold tabular-nums">12</div>
                <div className="text-[11px] text-brand-200 uppercase tracking-wider mt-1">
                  Ministères
                  <br />
                  partenaires
                </div>
              </div>
              <div>
                <div className="text-3xl font-semibold tabular-nums">100%</div>
                <div className="text-[11px] text-brand-200 uppercase tracking-wider mt-1">
                  Suivi en
                  <br />
                  temps réel
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs text-brand-200">
            <Icons.ShieldCheck size={14} />
            Plateforme sécurisée — SSO Keycloak · Chiffrement TLS 1.3
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8 flex justify-center">
            <BrandMark />
          </div>

          <Link
            href="/"
            className="text-xs text-ink-500 hover:text-brand-700 inline-flex items-center gap-1 mb-6"
          >
            <Icons.ArrowLeft size={12} /> Retour au site public
          </Link>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-ink-900 tracking-tight">
              Connectez-vous
            </h2>
            <p className="mt-1.5 text-sm text-ink-500">
              Accédez à votre espace e.Licences.
            </p>
          </div>

          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              router.push("/dashboard");
            }}
          >
            <Field label="Adresse email" required>
              <Input type="email" defaultValue="kouame.nguessan@agrovalor.ci" />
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
                  className="rounded border-ink-300 text-brand-600"
                  defaultChecked
                />{" "}
                Se souvenir de moi
              </label>
              <a href="#" className="text-brand-600 hover:underline font-medium">
                Mot de passe oublié ?
              </a>
            </div>

            <Button
              size="lg"
              type="submit"
              className="w-full mt-2"
              iconRight={Icons.ArrowRight}
            >
              Se connecter
            </Button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-ink-200" />
              </div>
              <div className="relative flex justify-center text-[11px] uppercase tracking-widest">
                <span className="bg-white px-3 text-ink-400">ou</span>
              </div>
            </div>

            <Button
              size="lg"
              variant="secondary"
              className="w-full"
              icon={Icons.ShieldCheck}
              onClick={() => router.push("/dashboard")}
              type="button"
            >
              Connexion SSO — Compte CEPICI
            </Button>

            <p className="text-center text-xs text-ink-500 pt-4">
              Pas encore de compte ?{" "}
              <Link
                href="/signup"
                className="text-brand-600 font-medium hover:underline"
              >
                Créer mon espace investisseur
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
