"use client";

import { useState } from "react";
import {
  Card,
  PageHeader,
  Button,
  Field,
  Input,
  CategoryPill,
} from "@/components/ui";
import { Icons } from "@/components/icons";
import { cx } from "@/lib/cx";

export default function VerifyPage() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState<"idle" | "valid" | "invalid">("idle");

  const handleVerify = () => {
    if (code.toUpperCase().endsWith("A7K9") || code.toUpperCase() === "DEMO") {
      setResult("valid");
    } else if (code.length >= 4) {
      setResult("invalid");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Outil public"
        title="Vérifier l'authenticité d'une licence"
        subtitle="Scannez le QR Code ou saisissez le code à 4 caractères figurant en bas d'une licence."
      />

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-7">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="text-xs uppercase tracking-widest text-brand-700 font-bold mb-2">
                Option 1
              </div>
              <h3 className="text-lg font-bold text-ink-900">Scanner le QR Code</h3>
              <p className="mt-1.5 text-sm text-ink-500">
                Utilisez l&apos;appareil photo de votre smartphone pour scanner
                le QR Code imprimé en bas à droite de la licence.
              </p>

              <div className="mt-5 h-56 rounded-xl bg-gradient-to-br from-ink-900 to-ink-800 flex items-center justify-center text-white relative overflow-hidden">
                <div className="absolute inset-4 border-2 border-lime-400 rounded-lg" />
                <div className="absolute inset-4 border-2 border-lime-400 rounded-lg" />
                <div className="text-center">
                  <Icons.Camera size={36} className="mx-auto mb-2 text-lime-400" />
                  <div className="text-xs uppercase tracking-widest text-ink-300">
                    Caméra
                  </div>
                </div>
              </div>

              <Button
                variant="secondary"
                icon={Icons.Camera}
                className="w-full mt-3"
              >
                Activer la caméra
              </Button>
            </div>

            <div>
              <div className="text-xs uppercase tracking-widest text-brand-700 font-bold mb-2">
                Option 2
              </div>
              <h3 className="text-lg font-bold text-ink-900">
                Saisir le code à 4 caractères
              </h3>
              <p className="mt-1.5 text-sm text-ink-500">
                Le code de vérification figure sous le QR Code, après le numéro
                de licence (ex. CEPICI-2024-B-04127-
                <span className="font-mono font-bold">A7K9</span>).
              </p>

              <div className="mt-5">
                <Field label="Code de vérification" required>
                  <Input
                    placeholder="A7K9"
                    value={code}
                    onChange={(e) =>
                      setCode(e.target.value.toUpperCase().slice(0, 4))
                    }
                    className="font-mono text-2xl text-center tracking-[0.4em] h-14"
                    maxLength={4}
                  />
                </Field>

                <Button
                  size="lg"
                  className="w-full mt-3"
                  icon={Icons.ShieldCheck}
                  onClick={handleVerify}
                  disabled={code.length < 4}
                >
                  Vérifier
                </Button>
              </div>
            </div>
          </div>

          {result !== "idle" && (
            <div
              className={cx(
                "mt-6 rounded-xl border p-5 fade-up",
                result === "valid"
                  ? "border-emerald-200 bg-emerald-50"
                  : "border-rose-200 bg-rose-50",
              )}
            >
              <div className="flex items-start gap-4">
                <div
                  className={cx(
                    "h-12 w-12 rounded-xl flex items-center justify-center text-white flex-shrink-0",
                    result === "valid" ? "bg-emerald-600" : "bg-rose-600",
                  )}
                >
                  {result === "valid" ? (
                    <Icons.CheckCircle size={24} />
                  ) : (
                    <Icons.XCircle size={24} />
                  )}
                </div>
                <div className="flex-1">
                  <h4
                    className={cx(
                      "font-bold",
                      result === "valid" ? "text-emerald-900" : "text-rose-900",
                    )}
                  >
                    {result === "valid"
                      ? "Licence authentique"
                      : "Licence non reconnue"}
                  </h4>
                  {result === "valid" ? (
                    <div className="mt-3 text-sm space-y-1.5">
                      <Row label="Numéro" value="CEPICI-2024-B-04127" />
                      <Row label="Type" value="Licence débit de boissons Cat. 2" />
                      <Row label="Titulaire" value="CHEZ FATOU SARL" />
                      <Row label="Délivrée le" value="12 juin 2025" />
                      <Row label="Valide jusqu'au" value="12 juin 2026" />
                      <Row label="Catégorie" value="B" pill />
                    </div>
                  ) : (
                    <p className="mt-1 text-sm text-rose-800">
                      Le code{" "}
                      <span className="font-mono font-bold">{code}</span>
                      &nbsp;ne correspond à aucune licence dans nos systèmes.
                      Vérifiez votre saisie ou contactez l&apos;assistance.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </Card>

        <Card className="p-7">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
              <Icons.Info size={18} />
            </div>
            <h3 className="font-bold text-ink-900">À propos de cet outil</h3>
          </div>
          <p className="text-sm text-ink-600 leading-relaxed">
            Cet outil est gratuit et accessible sans inscription. Il permet aux
            partenaires, clients et autorités de contrôle de vérifier en
            quelques secondes la validité d&apos;une licence présentée.
          </p>
          <div className="mt-5 space-y-3 text-sm">
            <Bullet>
              Mise à jour en temps réel des licences délivrées et révoquées
            </Bullet>
            <Bullet>Aucune donnée personnelle n&apos;est collectée</Bullet>
            <Bullet>
              Information limitée aux données publiques (raison sociale, type
              de licence, validité)
            </Bullet>
          </div>

          <div className="mt-6 pt-5 border-t border-ink-100">
            <div className="text-xs uppercase tracking-widest text-ink-500 font-bold mb-2">
              Codes de test
            </div>
            <p className="text-xs text-ink-500">
              Tapez{" "}
              <code className="bg-ink-100 px-1.5 py-0.5 rounded font-mono">
                DEMO
              </code>{" "}
              ou un code se terminant par{" "}
              <code className="bg-ink-100 px-1.5 py-0.5 rounded font-mono">
                A7K9
              </code>{" "}
              pour voir une licence valide.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  pill,
}: {
  label: string;
  value: string;
  pill?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-emerald-700 text-xs uppercase tracking-wider font-semibold">
        {label}
      </span>
      {pill ? (
        <CategoryPill cat={value} />
      ) : (
        <span className="text-ink-900 font-medium text-right">{value}</span>
      )}
    </div>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2">
      <Icons.Check size={14} className="text-brand-600 mt-0.5 flex-shrink-0" />
      <span className="text-ink-700 leading-relaxed">{children}</span>
    </div>
  );
}
