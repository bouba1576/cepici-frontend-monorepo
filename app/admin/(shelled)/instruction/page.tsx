"use client";

import { useState } from "react";
import {
  Card,
  Button,
  CategoryPill,
  StatusBadge,
  Tabs,
  type Tab,
  Field,
  Textarea,
  Select,
} from "@/components/ui";
import { Icons, type IconComponent } from "@/components/icons";
import { cx } from "@/lib/cx";
import { REQUIRED_DOCS, COMPANY } from "@/lib/mock-data";

export default function InstructionPage() {
  const [tab, setTab] = useState("formulaire");
  const [docTab, setDocTab] = useState(0);
  const [decision, setDecision] = useState<"approve" | "reject" | "complement" | "">("");

  const tabs: Tab[] = [
    { id: "formulaire", label: "Formulaire" },
    { id: "documents", label: "Pièces", count: REQUIRED_DOCS.length },
    { id: "historique", label: "Historique" },
  ];

  return (
    <div className="h-[calc(100vh-128px)] -mx-8 -my-7 flex flex-col">
      {/* Sticky header */}
      <div className="bg-white border-b border-ink-200 px-8 py-4 flex items-center justify-between flex-shrink-0">
        <div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="text-ink-500 hover:text-ink-900"
            >
              <Icons.ArrowLeft size={16} />
            </button>
            <span className="font-mono text-sm font-bold text-ink-900">
              2026-D-00128
            </span>
            <CategoryPill cat="D-Sys" />
            <StatusBadge status="UnderInstruction" />
          </div>
          <h1 className="mt-1 text-xl font-bold text-ink-900">
            Licence d&apos;exploitation d&apos;une pharmacie · AGROVALOR SARL
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" icon={Icons.ScrollText}>
            Émettre ordre de mission
          </Button>
          <Button variant="secondary" icon={Icons.Send}>
            Demander un complément
          </Button>
          <Button variant="primary" icon={Icons.ShieldCheck}>
            Soumettre à validation
          </Button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-3 gap-0 min-h-0">
        {/* LEFT — content */}
        <div className="col-span-2 border-r border-ink-200 overflow-y-auto">
          <div className="px-8 py-4 sticky top-0 bg-white border-b border-ink-100 z-10">
            <Tabs tabs={tabs} current={tab} onChange={setTab} />
          </div>

          <div className="p-8">
            {tab === "formulaire" && (
              <div className="space-y-5">
                <Block title="Entreprise">
                  <Grid>
                    <Info label="Raison sociale" value={COMPANY.raisonSociale} />
                    <Info label="RCCM" value={COMPANY.rccm} />
                    <Info label="NIF" value={COMPANY.nif} />
                    <Info label="Représentant" value={COMPANY.representant} />
                    <Info label="Capital" value={COMPANY.capital} />
                    <Info label="Forme" value={COMPANY.forme} />
                    <Info label="Email" value={COMPANY.email} />
                    <Info label="Téléphone" value={COMPANY.telephone} />
                    <Info
                      label="Adresse siège"
                      value={`${COMPANY.adresse}, ${COMPANY.ville}`}
                    />
                  </Grid>
                </Block>

                <Block title="Projet">
                  <Grid>
                    <Info
                      label="Nom commercial"
                      value="Pharmacie de la Riviera"
                    />
                    <Info label="Date de démarrage" value="01/09/2026" />
                    <Info label="Effectifs" value="8 collaborateurs" />
                    <Info label="CA prévisionnel" value="120 M XOF" />
                    <Info
                      label="Adresse établissement"
                      value="Riviera Faya, Cocody — Lot 247"
                    />
                  </Grid>
                </Block>

                <Block title="Pharmacie — données spécifiques">
                  <Grid>
                    <Info label="Pharmacien titulaire" value="Dr. AKA Yves-Marc" />
                    <Info
                      label="N° Ordre"
                      value={
                        <span className="font-mono">OP-CI-2014-00428</span>
                      }
                    />
                    <Info label="Surface du local" value="120 m²" />
                    <Info label="Officine de garde" value="Oui" />
                    <Info
                      label="Pharmacien adjoint"
                      value="Dr. KONÉ Mathieu"
                    />
                  </Grid>
                </Block>
              </div>
            )}

            {tab === "documents" && (
              <div className="grid grid-cols-3 gap-5">
                <div className="col-span-1 space-y-1.5">
                  {REQUIRED_DOCS.map((d, i) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setDocTab(i)}
                      className={cx(
                        "w-full text-left p-3 rounded-lg flex items-center gap-2.5 transition-colors",
                        docTab === i
                          ? "bg-brand-50 border border-brand-200"
                          : "border border-transparent hover:bg-ink-50/60",
                      )}
                    >
                      <div
                        className={cx(
                          "h-8 w-8 rounded-md flex items-center justify-center flex-shrink-0",
                          i < 6
                            ? "bg-brand-50 text-brand-600"
                            : "bg-amber-100 text-amber-700",
                        )}
                      >
                        {i < 6 ? (
                          <Icons.FileText size={14} />
                        ) : (
                          <Icons.AlertTriangle size={14} />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-medium text-ink-800 truncate">
                          {d.name}
                        </div>
                        <div className="text-[10px] text-ink-500">
                          {i < 6 ? "Téléversé" : "Manquant"}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="col-span-2">
                  <Card className="p-4 sticky top-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="font-semibold text-ink-900 text-sm">
                        {REQUIRED_DOCS[docTab].name}
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          className="h-7 w-7 rounded-md hover:bg-ink-100 flex items-center justify-center text-ink-500"
                        >
                          <Icons.Download size={14} />
                        </button>
                        <button
                          type="button"
                          className="h-7 w-7 rounded-md hover:bg-ink-100 flex items-center justify-center text-ink-500"
                        >
                          <Icons.Eye size={14} />
                        </button>
                      </div>
                    </div>
                    <div className="aspect-[3/4] rounded-lg ph-stripes border border-ink-200 flex items-center justify-center text-ink-500 font-mono text-xs uppercase tracking-wider">
                      <span className="bg-white/80 px-2 py-1 rounded">
                        Aperçu PDF
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <Button variant="success" size="sm" icon={Icons.Check}>
                        Valider la pièce
                      </Button>
                      <Button variant="danger" size="sm" icon={Icons.X}>
                        Rejeter
                      </Button>
                    </div>
                  </Card>
                </div>
              </div>
            )}

            {tab === "historique" && (
              <div className="space-y-3">
                {[
                  {
                    ts: "Aujourd'hui 14:08",
                    icon: Icons.ClipboardList,
                    actor: "M. T. Bamba",
                    role: "Instructeur",
                    action: "Revue de forme effectuée — recevabilité confirmée",
                  },
                  {
                    ts: "Hier 10:42",
                    icon: Icons.Inbox,
                    actor: "Système",
                    role: "—",
                    action: "Assignation à M. T. Bamba (FIFO)",
                  },
                  {
                    ts: "12/04 09:15",
                    icon: Icons.CreditCard,
                    actor: "Paysecurhb",
                    role: "—",
                    action: "Paiement confirmé — 250 000 XOF",
                  },
                  {
                    ts: "12/04 09:14",
                    icon: Icons.Send,
                    actor: "Investisseur",
                    role: "AGROVALOR",
                    action: "Dossier soumis",
                  },
                ].map((e, i) => {
                  const Icon = e.icon as IconComponent;
                  return (
                    <div
                      key={i}
                      className="flex gap-3 items-start border-l-2 border-brand-200 pl-4 pb-1"
                    >
                      <div className="h-9 w-9 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center flex-shrink-0">
                        <Icon size={16} />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-semibold text-ink-900">
                          {e.action}
                        </div>
                        <div className="text-xs text-ink-500 mt-0.5">
                          {e.ts} · {e.actor}{" "}
                          {e.role !== "—" && (
                            <span className="text-ink-400">({e.role})</span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT — decision panel */}
        <div className="col-span-1 bg-ink-50/40 overflow-y-auto p-6 space-y-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-brand-700 font-bold mb-2">
              Décision d&apos;instruction
            </div>
            <h3 className="font-bold text-ink-900">Votre avis</h3>
            <p className="mt-1 text-xs text-ink-500">
              Validez la recevabilité ou demandez un complément avant
              l&apos;ordre de mission.
            </p>
          </div>

          <div className="space-y-2">
            {[
              {
                id: "approve",
                label: "Recevabilité confirmée",
                desc: "Transmettre pour ordre de mission inspection.",
                icon: Icons.CheckCircle,
                color: "emerald",
              },
              {
                id: "complement",
                label: "Demander un complément",
                desc: "Pièce manquante ou information à compléter.",
                icon: Icons.AlertTriangle,
                color: "amber",
              },
              {
                id: "reject",
                label: "Rejeter le dossier",
                desc: "Conditions d'éligibilité non remplies.",
                icon: Icons.XCircle,
                color: "rose",
              },
            ].map((d) => {
              const Icon = d.icon as IconComponent;
              const selected = decision === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDecision(d.id as typeof decision)}
                  className={cx(
                    "w-full text-left rounded-xl border-2 p-3 transition-all flex gap-2.5",
                    selected
                      ? d.color === "emerald"
                        ? "border-emerald-500 bg-emerald-50/40"
                        : d.color === "amber"
                          ? "border-amber-500 bg-amber-50/40"
                          : "border-rose-500 bg-rose-50/40"
                      : "border-ink-200 bg-white hover:border-ink-300",
                  )}
                >
                  <Icon
                    size={18}
                    className={cx(
                      "mt-0.5 flex-shrink-0",
                      d.color === "emerald"
                        ? "text-emerald-600"
                        : d.color === "amber"
                          ? "text-amber-700"
                          : "text-rose-600",
                    )}
                  />
                  <div>
                    <div className="font-semibold text-sm text-ink-900">
                      {d.label}
                    </div>
                    <div className="text-xs text-ink-500 mt-0.5">{d.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {decision === "complement" && (
            <Field
              label="Précisez les éléments à compléter"
              hint="L'investisseur recevra cette information par email"
            >
              <Textarea
                rows={5}
                placeholder="Ex. La photo d'identité du pharmacien doit être de meilleure qualité (résolution insuffisante)."
              />
            </Field>
          )}

          {decision === "reject" && (
            <Field label="Motif de rejet" required>
              <Select defaultValue="">
                <option value="">— Sélectionner —</option>
                <option>Conditions d&apos;éligibilité non remplies</option>
                <option>Pièces non conformes</option>
                <option>Incompatibilité réglementaire</option>
                <option>Autre (à préciser)</option>
              </Select>
            </Field>
          )}

          <Field label="Note d'instruction (interne)">
            <Textarea
              rows={4}
              placeholder="Note visible uniquement par les autres agents…"
            />
          </Field>

          <Button
            size="lg"
            className="w-full"
            disabled={!decision}
            icon={Icons.Send}
          >
            Valider ma décision
          </Button>
        </div>
      </div>
    </div>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-ink-900 text-sm uppercase tracking-wider">
          {title}
        </h3>
      </div>
      {children}
    </Card>
  );
}

function Grid({ children }: { children: React.ReactNode }) {
  return (
    <dl className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-3 text-sm">
      {children}
    </dl>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div>
      <dt className="text-[11px] text-ink-500 uppercase tracking-wider font-semibold">
        {label}
      </dt>
      <dd className="text-ink-900 font-medium mt-0.5 truncate">{value}</dd>
    </div>
  );
}
