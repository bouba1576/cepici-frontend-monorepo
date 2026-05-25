"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  Button,
  CategoryPill,
  StatusBadge,
  RiskBadge,
  Tabs,
  type Tab,
  Textarea,
} from "@/components/ui";
import { Icons, type IconComponent } from "@/components/icons";
import { cx } from "@/lib/cx";
import {
  COMPANY,
  DOSSIER_TIMELINE,
  LICENCE_CATEGORIES,
  type CategoryKey,
} from "@/lib/mock-data";
import { useTweaks } from "@/components/tweaks-provider";

type Doc = {
  name: string;
  ext: "PDF" | "JPG" | "DOCX";
  size: string;
  category: "Formulaire" | "Pièce";
};

const DOCS: Doc[] = [
  { name: "Formulaire de demande", ext: "PDF", size: "0,2 Mo", category: "Formulaire" },
  { name: "Diplôme docteur en pharmacie", ext: "PDF", size: "2,4 Mo", category: "Pièce" },
  { name: "Attestation Ordre des pharmaciens", ext: "PDF", size: "1,8 Mo", category: "Pièce" },
  { name: "Plan du local — échelle 1/50", ext: "PDF", size: "4,1 Mo", category: "Pièce" },
  { name: "Bail commercial", ext: "PDF", size: "3,2 Mo", category: "Pièce" },
  { name: "Certificat de salubrité", ext: "PDF", size: "0,9 Mo", category: "Pièce" },
  { name: "Casier judiciaire", ext: "PDF", size: "0,4 Mo", category: "Pièce" },
  { name: "Photo d'identité", ext: "JPG", size: "0,3 Mo", category: "Pièce" },
  { name: "Liste du personnel", ext: "DOCX", size: "0,5 Mo", category: "Pièce" },
];

type DecisionMode = "approve" | "complement" | "reject" | null;

export default function InstructionPage() {
  const router = useRouter();
  const { tweaks } = useTweaks();
  const cat = tweaks.category;
  const catInfo = LICENCE_CATEGORIES[cat];
  const isRisk = cat.endsWith("Risk");

  const [tab, setTab] = useState("form");
  const [docIdx, setDocIdx] = useState(0);
  const [decisionMode, setDecisionMode] = useState<DecisionMode>(null);

  const currentDoc = DOCS[docIdx];

  const tabs: Tab[] = [
    { id: "form", label: "Formulaire" },
    { id: "company", label: "Entreprise" },
    { id: "attachments", label: "Pièces jointes", count: ATTACHMENTS.length },
    { id: "history", label: "Historique" },
    { id: "annotations", label: "Annotations", count: 3 },
  ];

  return (
    <div>
      {/* Header strip */}
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            size="sm"
            variant="ghost"
            icon={Icons.ArrowLeft}
            onClick={() => router.push("/admin/fifo")}
          >
            File FIFO
          </Button>
          <div className="h-5 w-px bg-ink-200" />
          <span className="font-mono text-sm font-semibold text-ink-800">
            2026-D-00128
          </span>
          <CategoryPill cat={cat} />
          <StatusBadge status="UnderInstruction" />
          {isRisk && <RiskBadge level="Modéré" />}
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="ghost" icon={Icons.ChevronLeft}>
            Précédent
          </Button>
          <span className="text-xs text-ink-500 tabular-nums">5 / 47</span>
          <Button size="sm" variant="ghost" iconRight={Icons.ChevronRight}>
            Suivant
          </Button>
        </div>
      </div>

      {/* Title bar */}
      <Card className="p-5 mb-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center flex-shrink-0">
              <Icons.FileText size={20} />
            </div>
            <div>
              <h1 className="font-semibold text-ink-900 text-lg">
                Licence d&apos;exploitation d&apos;une pharmacie
              </h1>
              <div className="text-sm text-ink-500 mt-0.5">
                AGROVALOR SARL · soumis il y a 5 jours · DPM — Direction de la
                Pharmacie
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="secondary" icon={Icons.Mail}>
              Notifier l&apos;investisseur
            </Button>
            <Button size="sm" variant="secondary" icon={Icons.AlertTriangle}>
              Complément requis
            </Button>
          </div>
        </div>
      </Card>

      {/* Main split view 5 / 5 / 2 */}
      <div className="grid grid-cols-12 gap-5">
        {/* Left: data panel */}
        <div className="col-span-12 xl:col-span-5">
          <Card className="overflow-hidden">
            <Tabs tabs={tabs} current={tab} onChange={setTab} />
            <div className="p-5 max-h-[640px] overflow-y-auto">
              {tab === "form" && <FormPane />}
              {tab === "company" && <CompanyPane />}
              {tab === "attachments" && <AttachmentsPane />}
              {tab === "history" && <HistoryPane />}
              {tab === "annotations" && <AnnotationsPane />}
            </div>
          </Card>
        </div>

        {/* Middle: document viewer */}
        <div className="col-span-12 xl:col-span-5">
          <Card className="overflow-hidden flex flex-col">
            <div className="px-4 py-2.5 border-b border-ink-100 bg-ink-50/40 flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0">
                <Icons.FileText
                  size={14}
                  className="text-ink-500 flex-shrink-0"
                />
                <div className="text-sm font-medium text-ink-800 truncate">
                  {currentDoc.name}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-rose-100 text-rose-700 px-1.5 py-0.5 rounded">
                  {currentDoc.ext}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  className="h-7 w-7 rounded hover:bg-ink-100 flex items-center justify-center text-ink-500"
                  title="Télécharger"
                >
                  <Icons.Download size={13} />
                </button>
                <button
                  type="button"
                  className="h-7 w-7 rounded hover:bg-ink-100 flex items-center justify-center text-ink-500"
                  title="Ouvrir dans un nouvel onglet"
                >
                  <Icons.ArrowUpRight size={13} />
                </button>
              </div>
            </div>

            {/* PDF page placeholder */}
            <div className="bg-ink-100 px-6 py-5 h-[640px] overflow-y-auto">
              <div
                className="bg-white shadow-md rounded-sm max-w-[400px] mx-auto p-8"
                style={{ aspectRatio: "210/297", minHeight: "500px" }}
              >
                <div className="border-b border-ink-200 pb-3 mb-4">
                  <div className="text-[10px] uppercase tracking-widest text-ink-500">
                    République de Côte d&apos;Ivoire
                  </div>
                  <div className="text-sm font-semibold text-ink-900 mt-1">
                    MINISTÈRE DE LA SANTÉ
                  </div>
                  <div className="text-xs text-ink-600">
                    Direction de la Pharmacie et du Médicament
                  </div>
                </div>
                <div className="text-sm font-bold text-center text-ink-900 mb-4 uppercase">
                  {currentDoc.name}
                </div>

                {currentDoc.name.includes("Plan") ? (
                  <div className="ph-stripes rounded h-64 flex items-center justify-center text-[10px] text-ink-500 font-mono uppercase">
                    Plan d&apos;aménagement — 85m²
                  </div>
                ) : currentDoc.name.includes("Photo") ? (
                  <div className="bg-ink-200 rounded-md w-32 h-40 mx-auto flex items-center justify-center text-ink-400">
                    <Icons.User size={28} />
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="h-2 bg-ink-100 rounded w-full" />
                    <div className="h-2 bg-ink-100 rounded w-11/12" />
                    <div className="h-2 bg-ink-100 rounded w-full" />
                    <div className="h-2 bg-ink-100 rounded w-10/12" />
                    <div className="h-2 bg-ink-100 rounded w-full" />
                    <div className="h-2 bg-ink-100 rounded w-9/12" />
                    <div className="h-4" />
                    <div className="h-2 bg-ink-100 rounded w-1/2" />
                    <div className="h-2 bg-ink-100 rounded w-full" />
                    <div className="h-2 bg-ink-100 rounded w-full" />
                    <div className="h-2 bg-ink-100 rounded w-8/12" />
                  </div>
                )}

                <div className="mt-8 pt-4 border-t border-ink-100 text-[10px] text-ink-500 flex justify-between">
                  <span>Page 1 sur 3</span>
                  <span>Document signé · 2026-04-12</span>
                </div>
              </div>
            </div>

            {/* Doc nav */}
            <div className="border-t border-ink-100 px-3 py-2 flex items-center gap-2 bg-white">
              <Button
                size="xs"
                variant="ghost"
                icon={Icons.ChevronLeft}
                onClick={() => setDocIdx(Math.max(0, docIdx - 1))}
              >
                Préc.
              </Button>
              <div className="flex-1 flex items-center gap-1 overflow-x-auto">
                {DOCS.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setDocIdx(i)}
                    className={cx(
                      "text-[10px] px-2 py-1 rounded whitespace-nowrap font-medium",
                      i === docIdx
                        ? "bg-brand-100 text-brand-700"
                        : "bg-ink-50 text-ink-600 hover:bg-ink-100",
                    )}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              <Button
                size="xs"
                variant="ghost"
                iconRight={Icons.ChevronRight}
                onClick={() =>
                  setDocIdx(Math.min(DOCS.length - 1, docIdx + 1))
                }
              >
                Suiv.
              </Button>
            </div>
          </Card>
        </div>

        {/* Right: actions / decision / risk / metadata */}
        <div className="col-span-12 xl:col-span-2 space-y-4">
          {/* Decision */}
          <Card className="p-4">
            <div className="text-[10px] uppercase tracking-widest text-ink-500 font-semibold mb-3">
              Votre décision
            </div>
            <div className="space-y-2">
              <DecisionButton
                active={decisionMode === "approve"}
                onClick={() => setDecisionMode("approve")}
                tone="emerald"
                icon={Icons.CheckCircle}
                title="Avis favorable"
                desc="Transmettre au Directeur pour validation"
              />
              <DecisionButton
                active={decisionMode === "complement"}
                onClick={() => setDecisionMode("complement")}
                tone="amber"
                icon={Icons.AlertTriangle}
                title="Demander un complément"
                desc="Le dossier passe en attente"
              />
              <DecisionButton
                active={decisionMode === "reject"}
                onClick={() => setDecisionMode("reject")}
                tone="rose"
                icon={Icons.XCircle}
                title="Rejeter"
                desc="Motivation obligatoire (RG-03)"
              />
            </div>

            {decisionMode && (
              <div className="mt-3 pt-3 border-t border-ink-100 fade-up">
                <label className="text-[11px] font-semibold text-ink-700 uppercase tracking-wider">
                  {decisionMode === "reject"
                    ? "Motivation du rejet *"
                    : decisionMode === "complement"
                      ? "Pièces à compléter *"
                      : "Commentaire (facultatif)"}
                </label>
                <Textarea
                  rows={4}
                  className="mt-1.5 text-xs"
                  placeholder={
                    decisionMode === "reject"
                      ? "Motif détaillé…"
                      : decisionMode === "complement"
                        ? "Liste des corrections…"
                        : "Observations…"
                  }
                />
                <Button
                  size="sm"
                  className="w-full mt-2"
                  iconRight={Icons.ArrowRight}
                >
                  {decisionMode === "approve"
                    ? "Transmettre"
                    : decisionMode === "complement"
                      ? "Demander complément"
                      : "Confirmer le rejet"}
                </Button>
              </div>
            )}
          </Card>

          {/* Risk scoring (only for *Risk categories) */}
          {isRisk && <RiskScoringCard />}

          {/* Metadata */}
          <Card className="p-4 text-xs space-y-2.5">
            <div className="text-[10px] uppercase tracking-widest text-ink-500 font-semibold">
              Métadonnées
            </div>
            <Meta k="Catégorie" v={`${cat} — ${catInfo.subtitle}`} />
            <Meta
              k="Étapes restantes"
              v={`${catInfo.steps - 4} sur ${catInfo.steps}`}
            />
            <Meta k="Délai écoulé" v="5 j / 45 j" />
            <Meta k="Frais payés" v="250 000 XOF" />
          </Card>
        </div>
      </div>
    </div>
  );
}

// ─── Subcomponents ────────────────────────────────────────────────────────

function DecisionButton({
  active,
  onClick,
  tone,
  icon: Icon,
  title,
  desc,
}: {
  active: boolean;
  onClick: () => void;
  tone: "emerald" | "amber" | "rose";
  icon: IconComponent;
  title: string;
  desc: string;
}) {
  const map: Record<string, { border: string; bg: string; ring: string; text: string }> = {
    emerald: {
      border: "border-emerald-500",
      bg: "bg-emerald-50",
      ring: "ring-emerald-100",
      text: "text-emerald-700",
    },
    amber: {
      border: "border-amber-500",
      bg: "bg-amber-50",
      ring: "ring-amber-100",
      text: "text-amber-700",
    },
    rose: {
      border: "border-rose-500",
      bg: "bg-rose-50",
      ring: "ring-rose-100",
      text: "text-rose-700",
    },
  };
  const c = map[tone];
  return (
    <button
      type="button"
      onClick={onClick}
      className={cx(
        "w-full text-left p-3 rounded-md border-2 transition-all",
        active
          ? cx(c.border, c.bg, "ring-2", c.ring)
          : "border-ink-200 hover:border-ink-300",
      )}
    >
      <div className={cx("flex items-center gap-2", c.text)}>
        <Icon size={14} />
        <span className="font-semibold text-sm">{title}</span>
      </div>
      <div className="text-[11px] text-ink-500 mt-1">{desc}</div>
    </button>
  );
}

function RiskScoringCard() {
  const levels: { v: string; desc: string; active: boolean }[] = [
    { v: "Faible", desc: "Inspection a posteriori", active: false },
    { v: "Modéré", desc: "Inspection a priori", active: true },
    { v: "Important", desc: "Inspection a priori", active: false },
    { v: "Majeur", desc: "Inspection a priori", active: false },
  ];
  const activeColor: Record<string, string> = {
    Faible: "bg-emerald-50 border-emerald-300 ring-1 ring-emerald-200",
    Modéré: "bg-amber-50 border-amber-300 ring-1 ring-amber-200",
    Important: "bg-orange-50 border-orange-300 ring-1 ring-orange-200",
    Majeur: "bg-rose-50 border-rose-300 ring-1 ring-rose-200",
  };
  return (
    <Card className="p-4">
      <div className="text-[10px] uppercase tracking-widest text-ink-500 font-semibold mb-2">
        Cotation du risque
      </div>
      <p className="text-[11px] text-ink-500 mb-3">
        Selon les critères CEPICI. Détermine le circuit applicable.
      </p>
      <div className="space-y-1">
        {levels.map((r) => (
          <label
            key={r.v}
            className={cx(
              "flex items-center gap-2 p-2 rounded border cursor-pointer text-xs",
              r.active ? activeColor[r.v] : "border-ink-200",
            )}
          >
            <input type="radio" name="risk" defaultChecked={r.active} />
            <span className="font-medium text-ink-800">{r.v}</span>
            <span className="ml-auto text-[10px] text-ink-500">{r.desc}</span>
          </label>
        ))}
      </div>
    </Card>
  );
}

function Meta({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="text-[10px] text-ink-500 uppercase tracking-wider">{k}</div>
      <div className="text-[12px] font-medium text-ink-800 mt-0.5">{v}</div>
    </div>
  );
}

// ─── Left tab panes ───────────────────────────────────────────────────────

function FormPane() {
  return (
    <div className="space-y-4 text-sm">
      <Section title="Identification de la pharmacie">
        <KV k="Intitulé" v="Pharmacie de la Riviera Palmeraie" />
        <KV
          k="Localisation"
          v="Cocody II Plateaux Vallons — Lot 412 bis"
        />
        <KV k="Surface utile" v="85 m²" />
        <KV k="Date de démarrage" v="15 juillet 2026" />
      </Section>

      <Section title="Pharmacien titulaire">
        <KV k="Nom" v="Dr. AKA Yves-Marc" />
        <KV k="N° Ordre" v="ORDPH-2018-1284" />
        <KV k="Diplôme" v="UFR Sciences Pharmaceutiques — UFHB" />
        <KV k="Année d'obtention" v="2017" />
      </Section>

      <Section title="Conformité technique">
        <KV k="Distance pharmacie la plus proche" v="480 m" />
        <KV k="Local en rez-de-chaussée" v="Oui" />
        <KV k="Engagement Code de déontologie" v="✓ Signé" highlight />
      </Section>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-ink-200 overflow-hidden">
      <div className="px-3 py-2 bg-ink-50/60 border-b border-ink-100 text-xs font-semibold text-ink-700 uppercase tracking-wider">
        {title}
      </div>
      <div className="p-3 space-y-2">{children}</div>
    </div>
  );
}

function KV({
  k,
  v,
  highlight,
}: {
  k: string;
  v: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex justify-between gap-3">
      <span className="text-[11px] text-ink-500 mt-0.5">{k}</span>
      <span
        className={cx(
          "text-xs font-medium text-right",
          highlight ? "text-emerald-700" : "text-ink-800",
        )}
      >
        {v}
      </span>
    </div>
  );
}

function CompanyPane() {
  return (
    <div className="space-y-2 text-sm">
      <KV k="Raison sociale" v={COMPANY.raisonSociale} />
      <KV k="RCCM" v={COMPANY.rccm} />
      <KV k="NIF" v={COMPANY.nif} />
      <KV k="Forme" v={COMPANY.forme} />
      <KV k="Capital" v={COMPANY.capital} />
      <KV k="Représentant" v={COMPANY.representant} />
      <KV k="Téléphone" v={COMPANY.telephone} />
      <KV k="Email" v={COMPANY.email} />
      <KV k="Adresse" v={COMPANY.adresse} />
    </div>
  );
}

type AttachmentKind =
  | "ordre-mission"
  | "rapport-inspection"
  | "pv-commission"
  | "recepisse-paiement"
  | "note-interne"
  | "courriel"
  | "photos";

const ATTACHMENTS: {
  id: string;
  kind: AttachmentKind;
  name: string;
  ext: string;
  size: string;
  uploadedBy: string;
  uploadedAt: string;
}[] = [
  { id: "att-001", kind: "ordre-mission", name: "OM-2026-00214", ext: "PDF", size: "342 Ko", uploadedBy: "Mme A. Diallo", uploadedAt: "18/04 11:30" },
  { id: "att-002", kind: "rapport-inspection", name: "Rapport_inspection_22-04", ext: "PDF", size: "1,4 Mo", uploadedBy: "M. K. Yao", uploadedAt: "23/04 16:45" },
  { id: "att-003", kind: "photos", name: "Photos_local_pharmacie", ext: "ZIP", size: "8,2 Mo", uploadedBy: "M. K. Yao", uploadedAt: "22/04 14:10" },
  { id: "att-004", kind: "pv-commission", name: "PV_commission_14-05", ext: "PDF", size: "456 Ko", uploadedBy: "Mme F. Coulibaly", uploadedAt: "14/05 11:20" },
  { id: "att-005", kind: "recepisse-paiement", name: "Recepisse_paiement_250000", ext: "PDF", size: "78 Ko", uploadedBy: "Paysecurhb", uploadedAt: "12/04 09:15" },
  { id: "att-006", kind: "courriel", name: "Accuse_reception", ext: "EML", size: "12 Ko", uploadedBy: "Système", uploadedAt: "12/04 09:14" },
  { id: "att-007", kind: "note-interne", name: "Note_revue_forme", ext: "TXT", size: "3 Ko", uploadedBy: "M. T. Bamba", uploadedAt: "15/04 14:08" },
];

const ATTACHMENT_META: Record<
  AttachmentKind,
  { label: string; icon: IconComponent; tone: string }
> = {
  "ordre-mission": { label: "Ordre de mission", icon: Icons.ScrollText, tone: "bg-violet-50 text-violet-700" },
  "rapport-inspection": { label: "Rapport d'inspection", icon: Icons.Microscope, tone: "bg-cyan-50 text-cyan-700" },
  "pv-commission": { label: "PV de commission", icon: Icons.Users, tone: "bg-teal-50 text-teal-700" },
  "recepisse-paiement": { label: "Récépissé", icon: Icons.CreditCard, tone: "bg-emerald-50 text-emerald-700" },
  "note-interne": { label: "Note interne", icon: Icons.Edit, tone: "bg-ink-100 text-ink-700" },
  courriel: { label: "Courriel", icon: Icons.Mail, tone: "bg-brand-50 text-brand-700" },
  photos: { label: "Photos", icon: Icons.Image, tone: "bg-rose-50 text-rose-700" },
};

function AttachmentsPane() {
  return (
    <div className="space-y-3">
      <div className="rounded-md bg-brand-50/50 border border-brand-100 p-2.5 text-[11px] text-brand-900 flex items-start gap-2">
        <Icons.Info
          size={11}
          className="text-brand-600 mt-0.5 flex-shrink-0"
        />
        Documents produits durant l&apos;instruction (ordres, rapports, PV,
        courriels). Différents des pièces téléversées par
        l&apos;investisseur.
      </div>

      {ATTACHMENTS.map((a) => {
        const meta = ATTACHMENT_META[a.kind];
        const Icon = meta.icon;
        return (
          <div
            key={a.id}
            className="flex items-center gap-2.5 rounded-lg border border-ink-200 bg-white p-2.5 hover:border-brand-300 transition-colors group"
          >
            <div
              className={cx(
                "h-9 w-9 rounded-md flex items-center justify-center flex-shrink-0",
                meta.tone,
              )}
            >
              <Icon size={14} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <div className="text-xs font-semibold text-ink-800 truncate">
                  {a.name}
                </div>
                <span className="text-[9px] font-bold uppercase tracking-wider bg-ink-100 text-ink-700 px-1 py-0.5 rounded flex-shrink-0">
                  {a.ext}
                </span>
              </div>
              <div className="text-[10px] text-ink-500 mt-0.5 truncate">
                {meta.label} · {a.uploadedBy} · {a.uploadedAt} · {a.size}
              </div>
            </div>
            <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
              <button
                type="button"
                className="h-6 w-6 rounded hover:bg-ink-100 flex items-center justify-center text-ink-500"
                title="Aperçu"
              >
                <Icons.Eye size={11} />
              </button>
              <button
                type="button"
                className="h-6 w-6 rounded hover:bg-ink-100 flex items-center justify-center text-ink-500"
                title="Télécharger"
              >
                <Icons.Download size={11} />
              </button>
            </div>
          </div>
        );
      })}

      <button
        type="button"
        className="w-full text-xs text-brand-600 font-medium border border-dashed border-brand-300 rounded-lg py-2.5 hover:bg-brand-50 inline-flex items-center justify-center gap-1"
      >
        <Icons.Upload size={12} /> Ajouter une pièce jointe
      </button>
    </div>
  );
}

function HistoryPane() {
  return (
    <div className="space-y-3 text-xs">
      {DOSSIER_TIMELINE.slice(0, 7).map((e, i) => {
        const IconKey = e.icon as keyof typeof Icons;
        const Icon = (Icons[IconKey] as IconComponent) ?? Icons.Activity;
        return (
          <div key={i} className="flex gap-2.5">
            <div className="h-6 w-6 rounded-full bg-ink-100 flex items-center justify-center text-ink-600 flex-shrink-0">
              <Icon size={12} />
            </div>
            <div className="flex-1">
              <div className="font-medium text-ink-800">{e.action}</div>
              <div className="text-[10px] text-ink-500">
                {e.ts} · {e.actor}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function AnnotationsPane() {
  const items: { author: string; note: string; time: string; external?: boolean }[] = [
    {
      author: "Vous",
      note: "Surface du local conforme au minimum réglementaire (60 m²). RAS sur la cohérence du plan.",
      time: "15 avr.",
    },
    {
      author: "Vous",
      note: "Casier judiciaire daté du 2 avril 2026 — conforme (< 3 mois).",
      time: "15 avr.",
    },
    {
      author: "M. T. Bamba",
      note: "À vérifier en commission : la distance de 480m avec la pharmacie la plus proche est à la limite du seuil de 500m.",
      time: "Hier",
      external: true,
    },
  ];
  return (
    <div className="space-y-3">
      {items.map((a, i) => (
        <div
          key={i}
          className={cx(
            "rounded-lg p-3",
            a.external
              ? "bg-amber-50 border border-amber-200"
              : "bg-brand-50/40 border border-brand-100",
          )}
        >
          <div className="flex items-center justify-between text-[10px] mb-1">
            <span className="font-semibold text-ink-700">{a.author}</span>
            <span className="text-ink-500">{a.time}</span>
          </div>
          <p className="text-xs text-ink-700 leading-relaxed">{a.note}</p>
        </div>
      ))}
      <button
        type="button"
        className="w-full text-xs text-brand-600 font-medium border border-dashed border-brand-300 rounded-lg py-2.5 hover:bg-brand-50"
      >
        + Ajouter une annotation
      </button>
    </div>
  );
}
