"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import {
  Card,
  Button,
  PageHeader,
  StatusBadge,
  CategoryPill,
  Tabs,
  type Tab,
  Avatar,
  Textarea,
  DocTile,
} from "@/components/ui";
import { Icons, type IconComponent } from "@/components/icons";
import { cx } from "@/lib/cx";
import { MY_DOSSIERS, DOSSIER_TIMELINE } from "@/lib/mock-data";

export default function TrackingPage() {
  const params = useParams<{ id: string }>();
  const dossier =
    MY_DOSSIERS.find((d) => d.id === params.id) || MY_DOSSIERS[0];
  const [tab, setTab] = useState("timeline");

  const currentStep = DOSSIER_TIMELINE.findIndex((t) => t.state === "current");
  const totalSteps = DOSSIER_TIMELINE.length;
  const progressPct = ((currentStep + 0.5) / totalSteps) * 100;

  const tabs: Tab[] = [
    { id: "timeline", label: "Suivi étape par étape" },
    { id: "documents", label: "Pièces du dossier", count: 9 },
    { id: "messages", label: "Messages", count: 2 },
  ];

  return (
    <div>
      <PageHeader
        breadcrumb={[
          { label: "Mes dossiers", href: "/my-dossiers" },
          { label: dossier.numero || "—" },
        ]}
        title={dossier.licence}
        subtitle={dossier.ministere}
        actions={
          <>
            <Button variant="secondary" icon={Icons.Download}>
              Télécharger le récépissé
            </Button>
            <Button variant="ghost" icon={Icons.HelpCircle}>
              Contacter l&apos;instructeur
            </Button>
          </>
        }
      />

      {/* Top status banner */}
      <Card className="p-6 mb-6">
        <div className="flex items-start gap-6">
          <div className="flex-shrink-0">
            <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-teal-500 to-teal-700 text-white flex items-center justify-center relative">
              <Icons.Users size={28} />
              <div className="absolute -bottom-2 -right-2 h-7 w-7 rounded-full bg-white border-2 border-teal-500 flex items-center justify-center">
                <span className="pulse-dot h-2 w-2 rounded-full bg-teal-500" />
              </div>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-xs text-ink-500 bg-ink-100 px-2 py-0.5 rounded">
                {dossier.numero}
              </span>
              <CategoryPill cat={dossier.category} />
              <StatusBadge status={dossier.status} />
            </div>
            <h2 className="mt-3 text-xl font-semibold text-ink-900">
              Session de commission planifiée
            </h2>
            <p className="mt-1 text-sm text-ink-600">
              Votre dossier sera examiné par la commission de délibération le{" "}
              <span className="font-medium text-ink-900">
                14 mai 2026 à 09h00
              </span>
              . Vous serez notifié de la décision sous 48h après la session.
            </p>

            <div className="mt-5">
              <div className="flex items-center justify-between mb-1.5">
                <div className="text-xs text-ink-500">
                  Avancement du dossier
                </div>
                <div className="text-xs font-medium text-ink-800 tabular-nums">
                  {currentStep + 1} / {totalSteps} étapes
                </div>
              </div>
              <div className="h-2 rounded-full bg-ink-100 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-brand-500 to-teal-500 rounded-full transition-all"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between mt-1.5">
                <div className="text-[11px] text-ink-500">
                  Soumis le 12 avr.
                </div>
                <div className="text-[11px] text-ink-500">
                  Délivrance estimée : 26 mai
                </div>
              </div>
            </div>
          </div>

          <div className="hidden lg:block w-56 space-y-3 flex-shrink-0 border-l border-ink-100 pl-6">
            <Info label="Soumis le" value="12 avril 2026" />
            <Info label="Délai réglementaire" value="45 jours ouvrés" />
            <Info
              label="Frais payés"
              value={`${dossier.montant.toLocaleString("fr-FR")} XOF`}
            />
            <Info label="Instructeur" value="DPM — Service licences" />
          </div>
        </div>
      </Card>

      <Tabs tabs={tabs} current={tab} onChange={setTab} />

      <div className="mt-6">
        {tab === "timeline" && <TimelineView />}
        {tab === "documents" && <DocumentsView />}
        {tab === "messages" && <MessagesView />}
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-widest text-ink-500 font-semibold">
        {label}
      </div>
      <div className="mt-0.5 text-sm font-medium text-ink-900">{value}</div>
    </div>
  );
}

function TimelineView() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-2 p-6">
        <h3 className="font-semibold text-ink-900 mb-5">
          Historique du dossier
        </h3>
        <ol className="relative">
          {DOSSIER_TIMELINE.map((entry, i) => {
            const IconKey = entry.icon as keyof typeof Icons;
            const Icon = (Icons[IconKey] as IconComponent) ?? Icons.Activity;
            const isLast = i === DOSSIER_TIMELINE.length - 1;
            const isCurrent = entry.state === "current";
            const isDone = entry.state === "done";

            return (
              <li key={i} className="flex gap-4 pb-5 last:pb-0">
                <div className="flex flex-col items-center">
                  <div
                    className={cx(
                      "h-9 w-9 rounded-full flex items-center justify-center flex-shrink-0 relative",
                      isDone
                        ? "bg-emerald-100 text-emerald-700"
                        : isCurrent
                          ? "bg-brand-100 text-brand-700 ring-4 ring-brand-50"
                          : "bg-ink-100 text-ink-400",
                    )}
                  >
                    {isCurrent && (
                      <span className="absolute inset-0 rounded-full bg-brand-400/30 pulse-dot" />
                    )}
                    <Icon size={15} className="relative" />
                  </div>
                  {!isLast && (
                    <div
                      className={cx(
                        "w-px flex-1 mt-1 min-h-[20px]",
                        isDone ? "bg-emerald-200" : "bg-ink-200",
                      )}
                    />
                  )}
                </div>
                <div
                  className={cx(
                    "flex-1 pb-1 -mt-0.5",
                    !isDone && !isCurrent && "opacity-60",
                  )}
                >
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={cx(
                        "text-sm font-semibold",
                        isCurrent ? "text-brand-700" : "text-ink-900",
                      )}
                    >
                      {entry.action}
                    </span>
                    {isCurrent && (
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-brand-100 text-brand-700 px-1.5 py-0.5 rounded">
                        En cours
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-ink-500 mt-1 flex items-center gap-2 flex-wrap">
                    <Icons.Clock size={11} />
                    <span className="tabular-nums">{entry.ts}</span>
                    {entry.actor !== "—" && (
                      <>
                        <span className="text-ink-300">·</span>
                        <span>{entry.actor}</span>
                        {entry.role !== "—" && (
                          <span className="text-ink-400">({entry.role})</span>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </Card>

      <div className="space-y-4">
        <Card className="p-5 bg-gradient-to-br from-teal-50 to-cyan-50 border-teal-200">
          <div className="flex items-center gap-2 text-teal-700 mb-2">
            <Icons.Calendar size={14} />
            <div className="text-xs font-semibold uppercase tracking-wider">
              Prochaine étape
            </div>
          </div>
          <h4 className="font-semibold text-ink-900">
            Délibération en commission
          </h4>
          <div className="mt-3 space-y-1.5">
            <div className="flex items-center gap-2 text-sm text-ink-700">
              <Icons.Calendar size={13} className="text-ink-400" /> Jeudi 14 mai
              2026
            </div>
            <div className="flex items-center gap-2 text-sm text-ink-700">
              <Icons.Clock size={13} className="text-ink-400" /> 09h00 — 11h00
            </div>
            <div className="flex items-center gap-2 text-sm text-ink-700">
              <Icons.Users size={13} className="text-ink-400" /> 7 membres
              convoqués
            </div>
            <div className="flex items-center gap-2 text-sm text-ink-700">
              <Icons.MapPin size={13} className="text-ink-400" /> Salle de
              réunion DPM, Plateau
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <div className="text-[11px] uppercase tracking-widest text-ink-500 font-semibold mb-3">
            Que se passe-t-il ensuite ?
          </div>
          <ul className="space-y-3 text-sm text-ink-700">
            <li className="flex gap-2">
              <span className="text-brand-500 font-semibold">1.</span> La
              commission délibère et émet un avis.
            </li>
            <li className="flex gap-2">
              <span className="text-brand-500 font-semibold">2.</span> Le
              secrétaire rédige le procès-verbal.
            </li>
            <li className="flex gap-2">
              <span className="text-brand-500 font-semibold">3.</span> Le
              Directeur valide la décision.
            </li>
            <li className="flex gap-2">
              <span className="text-brand-500 font-semibold">4.</span> Le
              Ministre signe la licence.
            </li>
            <li className="flex gap-2">
              <span className="text-brand-500 font-semibold">5.</span> Vous
              recevez votre licence PDF par email.
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}

function DocumentsView() {
  return (
    <Card className="p-6">
      <h3 className="font-semibold text-ink-900 mb-4">Pièces du dossier</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <DocTile
          name="Diplôme de docteur en pharmacie.pdf"
          size="2,4 Mo"
          status="uploaded"
        />
        <DocTile
          name="Attestation Ordre des pharmaciens.pdf"
          size="1,8 Mo"
          status="uploaded"
        />
        <DocTile
          name="Plan du local — échelle 1/50.pdf"
          size="4,1 Mo"
          status="uploaded"
        />
        <DocTile
          name="Bail commercial du local.pdf"
          size="3,2 Mo"
          status="uploaded"
        />
        <DocTile
          name="Certificat de salubrité.pdf"
          size="0,9 Mo"
          status="uploaded"
        />
        <DocTile name="Casier judiciaire.pdf" size="0,4 Mo" status="uploaded" />
        <DocTile name="Photo d'identité.jpg" size="0,3 Mo" status="uploaded" />
        <DocTile
          name="Liste du personnel.docx"
          size="0,5 Mo"
          status="uploaded"
        />
        <DocTile
          name="Rapport d'inspection — DPM.pdf"
          size="1,2 Mo"
          status="uploaded"
        />
      </div>
    </Card>
  );
}

function MessagesView() {
  return (
    <Card className="p-6">
      <h3 className="font-semibold text-ink-900 mb-4">
        Messages avec l&apos;instructeur
      </h3>
      <div className="space-y-4">
        <Message
          author="Mme A. Diallo"
          role="Directrice DPM"
          time="18 avr. à 11h30"
          body="Bonjour, votre dossier est recevable. Un ordre de mission d'inspection vient d'être émis. L'inspecteur prendra contact avec vous sous 5 jours pour planifier la visite du local."
          mine={false}
        />
        <Message
          author="Vous"
          role="Investisseur"
          time="22 avr. à 14h10"
          body="Merci pour la confirmation. Le local est entièrement aménagé et l'inspecteur peut passer à sa convenance entre 9h et 18h."
          mine={true}
        />
      </div>

      <div className="mt-6 pt-6 border-t border-ink-100">
        <Textarea rows={3} placeholder="Tapez votre message…" />
        <div className="mt-3 flex items-center justify-between">
          <button
            type="button"
            className="text-xs text-ink-500 hover:text-brand-600 inline-flex items-center gap-1"
          >
            <Icons.Paperclip size={13} /> Joindre un fichier
          </button>
          <Button icon={Icons.Send}>Envoyer</Button>
        </div>
      </div>
    </Card>
  );
}

function Message({
  author,
  role,
  time,
  body,
  mine,
}: {
  author: string;
  role: string;
  time: string;
  body: string;
  mine: boolean;
}) {
  return (
    <div className={cx("flex gap-3", mine && "flex-row-reverse")}>
      <Avatar
        name={author}
        colorClass={mine ? "bg-brand-600" : "bg-emerald-600"}
      />
      <div
        className={cx(
          "max-w-xl rounded-2xl px-4 py-3",
          mine ? "bg-brand-600 text-white" : "bg-ink-100 text-ink-900",
        )}
      >
        <div
          className={cx(
            "text-xs font-semibold flex items-center gap-2",
            mine ? "text-brand-100" : "text-ink-600",
          )}
        >
          {author} <span className="opacity-70">· {role}</span>
        </div>
        <div className="text-sm mt-1 leading-relaxed">{body}</div>
        <div
          className={cx(
            "text-[10px] mt-2",
            mine ? "text-brand-200" : "text-ink-500",
          )}
        >
          {time}
        </div>
      </div>
    </div>
  );
}
