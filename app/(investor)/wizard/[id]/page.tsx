"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Card,
  Button,
  Field,
  Input,
  Textarea,
  Select,
  DocTile,
  CategoryPill,
} from "@/components/ui";
import { Icons, type IconComponent } from "@/components/icons";
import { cx } from "@/lib/cx";
import {
  LICENCE_CATALOG,
  WIZARD_STEPS,
  REQUIRED_DOCS,
  COMPANY,
} from "@/lib/mock-data";

export default function WizardPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const licence =
    LICENCE_CATALOG.find((l) => l.id === params.id) || LICENCE_CATALOG[0];
  const [step, setStep] = useState(0);

  const goNext = () => {
    if (step < WIZARD_STEPS.length - 1) {
      setStep(step + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      router.push("/tracking/dos-001");
    }
  };

  const goPrev = () => {
    if (step > 0) setStep(step - 1);
    else router.push(`/licence/${licence.id}`);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-br from-ink-900 to-brand-900 text-white p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-[11px] uppercase tracking-widest text-brand-200 font-semibold">
              Nouvelle demande
            </div>
            <h1 className="mt-1 text-2xl font-bold tracking-tight">
              {licence.libelle}
            </h1>
            <div className="mt-2 flex items-center gap-2 text-xs text-ink-300">
              <CategoryPill cat={licence.category} />
              <span>·</span>
              <span>{licence.ministere}</span>
              <span>·</span>
              <span>Délai indicatif : {licence.delai} jours</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => router.push("/catalog")}
            className="text-xs text-ink-300 hover:text-white inline-flex items-center gap-1"
          >
            <Icons.X size={12} /> Quitter
          </button>
        </div>
      </div>

      {/* Stepper */}
      <Card className="p-4">
        <div className="grid grid-cols-6 gap-2">
          {WIZARD_STEPS.map((s, i) => {
            const done = i < step;
            const active = i === step;
            const IconKey = s.icon as keyof typeof Icons;
            const Icon = Icons[IconKey] as IconComponent;
            return (
              <div key={s.id} className="flex flex-col items-center text-center">
                <div
                  className={cx(
                    "h-10 w-10 rounded-full flex items-center justify-center mb-2",
                    done
                      ? "bg-brand-600 text-white"
                      : active
                        ? "bg-brand-100 text-brand-700 ring-2 ring-brand-300"
                        : "bg-ink-100 text-ink-400",
                  )}
                >
                  {done ? <Icons.Check size={16} /> : <Icon size={16} />}
                </div>
                <div
                  className={cx(
                    "text-[11px] font-semibold",
                    active ? "text-brand-700" : done ? "text-ink-700" : "text-ink-400",
                  )}
                >
                  {s.label}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <Card className="p-8">
        <div className="mb-6">
          <div className="text-xs uppercase tracking-widest text-brand-700 font-bold">
            Étape {step + 1} sur {WIZARD_STEPS.length}
          </div>
          <h2 className="mt-1 text-2xl font-bold text-ink-900">
            {WIZARD_STEPS[step].label}
          </h2>
          <p className="mt-1.5 text-sm text-ink-500">
            {WIZARD_STEPS[step].description}
          </p>
        </div>

        {step === 0 && <StepCompany />}
        {step === 1 && <StepProject />}
        {step === 2 && <StepForm />}
        {step === 3 && <StepDocs />}
        {step === 4 && <StepReview licence={licence} />}
        {step === 5 && <StepPayment licence={licence} />}

        <div className="mt-8 pt-6 border-t border-ink-100 flex items-center justify-between">
          <Button
            variant="ghost"
            icon={Icons.ArrowLeft}
            onClick={goPrev}
          >
            {step === 0 ? "Quitter" : "Précédent"}
          </Button>
          <div className="text-xs text-ink-500">
            Brouillon enregistré automatiquement il y a quelques secondes
          </div>
          <Button
            size="lg"
            iconRight={step === WIZARD_STEPS.length - 1 ? Icons.CreditCard : Icons.ArrowRight}
            onClick={goNext}
          >
            {step === WIZARD_STEPS.length - 1
              ? `Payer ${licence.fees.toLocaleString("fr-FR")} XOF`
              : "Continuer"}
          </Button>
        </div>
      </Card>
    </div>
  );
}

function StepCompany() {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <Field label="Raison sociale" required>
        <Input defaultValue={COMPANY.raisonSociale} />
      </Field>
      <Field label="Forme juridique" required>
        <Input defaultValue={COMPANY.forme} />
      </Field>
      <Field label="RCCM" required>
        <Input defaultValue={COMPANY.rccm} />
      </Field>
      <Field label="NIF" required>
        <Input defaultValue={COMPANY.nif} />
      </Field>
      <Field label="Capital social" required>
        <Input defaultValue={COMPANY.capital} />
      </Field>
      <Field label="Représentant légal" required>
        <Input defaultValue={COMPANY.representant} />
      </Field>
      <Field label="Email" required className="md:col-span-1">
        <Input type="email" defaultValue={COMPANY.email} />
      </Field>
      <Field label="Téléphone" required>
        <Input defaultValue={COMPANY.telephone} />
      </Field>
      <Field label="Adresse du siège" required className="md:col-span-2">
        <Input defaultValue={`${COMPANY.adresse}, ${COMPANY.ville}`} />
      </Field>

      <div className="md:col-span-2 rounded-lg bg-brand-50/50 border border-brand-100 p-3 text-xs text-brand-900 flex items-start gap-2">
        <Icons.Info size={12} className="text-brand-600 mt-0.5 flex-shrink-0" />
        Ces informations sont pré-remplies depuis le registre du commerce. Vous
        pouvez les modifier ici uniquement pour le présent dossier.
      </div>
    </div>
  );
}

function StepProject() {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <Field label="Nom commercial du projet" required>
        <Input placeholder="Ex. Pharmacie de la Riviera" />
      </Field>
      <Field label="Date de démarrage prévue" required>
        <Input type="date" defaultValue="2026-09-01" />
      </Field>
      <Field label="Effectifs prévus" required>
        <Input type="number" defaultValue={8} />
      </Field>
      <Field label="Chiffre d'affaires prévisionnel (XOF)" required>
        <Input type="number" defaultValue={120000000} />
      </Field>
      <Field label="Adresse de l'établissement" required className="md:col-span-2">
        <Input placeholder="Ex. Riviera Faya, Cocody — Lot 247" />
      </Field>
      <Field label="Description de l'activité" required className="md:col-span-2">
        <Textarea
          rows={5}
          placeholder="Décrivez précisément les services et produits que vous comptez offrir…"
        />
      </Field>
    </div>
  );
}

function StepForm() {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <Field
        label="Pharmacien titulaire"
        required
        hint="Doit être inscrit à l'Ordre"
      >
        <Input defaultValue="Dr. AKA Yves-Marc" />
      </Field>
      <Field label="N° d'inscription à l'Ordre" required>
        <Input defaultValue="OP-CI-2014-00428" />
      </Field>
      <Field label="Surface du local (m²)" required>
        <Input type="number" defaultValue={120} />
      </Field>
      <Field label="Officine de garde ?" required>
        <Select defaultValue="oui">
          <option>Oui — selon planning</option>
          <option>Non</option>
        </Select>
      </Field>
      <Field
        label="Présence d'un pharmacien adjoint ?"
        required
        className="md:col-span-2"
      >
        <Select defaultValue="oui">
          <option>Oui — Dr. KONÉ Mathieu (OP-CI-2018-01024)</option>
          <option>Non</option>
        </Select>
      </Field>
      <Field label="Commentaire libre" className="md:col-span-2">
        <Textarea rows={4} placeholder="Tout élément utile à l'instruction…" />
      </Field>
    </div>
  );
}

function StepDocs() {
  return (
    <div className="space-y-3">
      <div className="grid md:grid-cols-2 gap-3">
        {REQUIRED_DOCS.map((d, i) => (
          <DocTile
            key={d.id}
            name={d.name}
            required={d.required}
            status={i < 6 ? "uploaded" : "missing"}
            size={i < 6 ? `${(Math.random() * 3 + 1).toFixed(1)} Mo` : undefined}
          />
        ))}
      </div>

      <button
        type="button"
        className="w-full border-2 border-dashed border-ink-300 rounded-lg p-6 text-center hover:border-brand-300 hover:bg-brand-50/30 transition-colors mt-4"
      >
        <Icons.Upload size={20} className="mx-auto text-ink-400 mb-2" />
        <div className="text-sm font-medium text-ink-700">
          Glissez vos fichiers ici ou cliquez pour parcourir
        </div>
        <div className="text-xs text-ink-500 mt-1">
          PDF, JPG, PNG — 10 Mo max par fichier
        </div>
      </button>
    </div>
  );
}

function StepReview({
  licence,
}: {
  licence: (typeof LICENCE_CATALOG)[number];
}) {
  return (
    <div className="space-y-5">
      <Card className="p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-ink-900">Entreprise</h3>
          <button
            type="button"
            className="text-xs text-brand-700 hover:underline inline-flex items-center gap-1"
          >
            <Icons.Edit size={12} /> Modifier
          </button>
        </div>
        <div className="grid md:grid-cols-3 gap-3 text-sm">
          <Row label="Raison sociale" value={COMPANY.raisonSociale} />
          <Row label="RCCM" value={COMPANY.rccm} />
          <Row label="NIF" value={COMPANY.nif} />
          <Row label="Représentant" value={COMPANY.representant} />
          <Row label="Email" value={COMPANY.email} />
          <Row label="Téléphone" value={COMPANY.telephone} />
        </div>
      </Card>

      <Card className="p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-ink-900">Projet</h3>
          <button
            type="button"
            className="text-xs text-brand-700 hover:underline inline-flex items-center gap-1"
          >
            <Icons.Edit size={12} /> Modifier
          </button>
        </div>
        <div className="grid md:grid-cols-2 gap-3 text-sm">
          <Row label="Nom commercial" value="Pharmacie de la Riviera" />
          <Row label="Démarrage prévu" value="01/09/2026" />
          <Row label="Effectifs" value="8 collaborateurs" />
          <Row label="Adresse" value="Riviera Faya, Cocody — Lot 247" />
        </div>
      </Card>

      <Card className="p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-ink-900">
            Pièces justificatives (
            {REQUIRED_DOCS.filter((d) => d.required).length} obligatoires)
          </h3>
          <button
            type="button"
            className="text-xs text-brand-700 hover:underline inline-flex items-center gap-1"
          >
            <Icons.Edit size={12} /> Modifier
          </button>
        </div>
        <div className="text-sm text-ink-600">
          <span className="text-emerald-700 font-semibold">
            6 pièces téléversées
          </span>{" "}
          / {REQUIRED_DOCS.length} pièces requises.
        </div>
        <div className="mt-3 rounded-lg bg-amber-50 border border-amber-200 p-3 flex items-start gap-2">
          <Icons.AlertTriangle
            size={14}
            className="text-amber-700 mt-0.5 flex-shrink-0"
          />
          <p className="text-xs text-amber-900">
            Il manque 1 pièce obligatoire (Photo d&apos;identité du pharmacien
            titulaire). Vous pouvez la téléverser après le paiement, mais le
            dossier ne sera assigné à un instructeur qu&apos;une fois complet.
          </p>
        </div>
      </Card>

      <Card className="p-5 bg-gradient-to-br from-brand-50 to-white">
        <div className="text-xs uppercase tracking-widest text-brand-700 font-bold">
          Montant à régler
        </div>
        <div className="mt-2 text-4xl font-bold text-ink-900 tabular-nums">
          {licence.fees.toLocaleString("fr-FR")} XOF
        </div>
        <p className="mt-2 text-sm text-ink-600">
          Le paiement se fait à l&apos;étape suivante via Paysecurhb ou
          Tresorpay.
        </p>
      </Card>
    </div>
  );
}

function StepPayment({
  licence,
}: {
  licence: (typeof LICENCE_CATALOG)[number];
}) {
  const [method, setMethod] = useState<"paysecurhb" | "tresorpay">("paysecurhb");

  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div className="md:col-span-2 space-y-4">
        <div>
          <h3 className="font-bold text-ink-900 mb-3">
            Choisissez votre moyen de paiement
          </h3>
          <div className="space-y-2">
            <PayOption
              id="paysecurhb"
              label="Paysecurhb"
              desc="Carte bancaire, Mobile Money, Wallets — frais 1,2%"
              selected={method === "paysecurhb"}
              onClick={() => setMethod("paysecurhb")}
            />
            <PayOption
              id="tresorpay"
              label="Tresorpay"
              desc="Virement Trésor public ivoirien — frais 0%"
              selected={method === "tresorpay"}
              onClick={() => setMethod("tresorpay")}
            />
          </div>
        </div>

        {method === "paysecurhb" && (
          <Card className="p-5 fade-up">
            <div className="grid md:grid-cols-2 gap-4">
              <Field label="N° de carte" className="md:col-span-2">
                <Input placeholder="4242 4242 4242 4242" />
              </Field>
              <Field label="Date d'expiration">
                <Input placeholder="MM / AA" />
              </Field>
              <Field label="Cryptogramme">
                <Input placeholder="CVV" />
              </Field>
            </div>
          </Card>
        )}
      </div>

      <Card className="p-5 bg-ink-50/60 sticky top-4">
        <h4 className="font-bold text-ink-900">Récapitulatif</h4>
        <div className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-ink-600">Frais administratifs</span>
            <span className="tabular-nums font-medium">
              {licence.fees.toLocaleString("fr-FR")} XOF
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-ink-600">Commission</span>
            <span className="tabular-nums font-medium">
              {method === "paysecurhb"
                ? Math.round(licence.fees * 0.012).toLocaleString("fr-FR")
                : 0}{" "}
              XOF
            </span>
          </div>
          <div className="pt-3 border-t border-ink-200 flex justify-between text-lg">
            <span className="font-semibold text-ink-900">Total</span>
            <span className="font-bold text-brand-700 tabular-nums">
              {(
                licence.fees + (method === "paysecurhb" ? licence.fees * 0.012 : 0)
              ).toLocaleString("fr-FR", { maximumFractionDigits: 0 })}{" "}
              XOF
            </span>
          </div>
        </div>
        <div className="mt-4 text-[11px] text-ink-500 flex items-start gap-1.5">
          <Icons.Lock size={11} className="mt-0.5 flex-shrink-0" />
          Paiement sécurisé · TLS 1.3 · Aucune donnée bancaire n&apos;est
          conservée
        </div>
      </Card>
    </div>
  );
}

function PayOption({
  id,
  label,
  desc,
  selected,
  onClick,
}: {
  id: string;
  label: string;
  desc: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cx(
        "w-full text-left rounded-xl border-2 p-4 flex items-center gap-3 transition-all",
        selected
          ? "border-brand-500 bg-brand-50/40"
          : "border-ink-200 hover:border-brand-200",
      )}
    >
      <div
        className={cx(
          "h-5 w-5 rounded-full border-2 flex items-center justify-center flex-shrink-0",
          selected ? "border-brand-500 bg-brand-500" : "border-ink-300",
        )}
      >
        {selected && <div className="h-1.5 w-1.5 rounded-full bg-white" />}
      </div>
      <div className="flex-1">
        <div className="font-semibold text-ink-900">{label}</div>
        <div className="text-xs text-ink-500">{desc}</div>
      </div>
      <Icons.CreditCard size={20} className="text-ink-400" />
    </button>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[11px] text-ink-500 uppercase tracking-wider font-semibold">
        {label}
      </div>
      <div className="text-ink-900 font-medium">{value}</div>
    </div>
  );
}
