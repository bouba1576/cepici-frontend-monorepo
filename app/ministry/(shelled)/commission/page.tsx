"use client";

import { useState } from "react";
import {
  Card,
  PageHeader,
  Button,
  Avatar,
  CategoryPill,
  StatusBadge,
} from "@/components/ui";
import { Icons } from "@/components/icons";
import { cx } from "@/lib/cx";

const SESSIONS = [
  {
    id: "comm-001",
    titre: "Commission Pharmacie — Session de mai",
    date: "14 mai 2026 · 9h00",
    lieu: "Salle Konaté, DPM Plateau",
    secretaire: "Fanta Coulibaly",
    president: "Pr. K. Adou",
    dossiers: 4,
    status: "PendingCommission",
  },
  {
    id: "comm-002",
    titre: "Commission Boissons & Tabac",
    date: "21 mai 2026 · 14h00",
    lieu: "Salle Houphouët, Min. Commerce",
    secretaire: "Mme N. Sangaré",
    president: "M. R. Touré",
    dossiers: 6,
    status: "PendingCommission",
  },
];

const MEMBERS = [
  { name: "Pr. K. Adou", role: "Président", color: "bg-teal-700" },
  { name: "Dr. M. Ouattara", role: "Inspecteur principal", color: "bg-cyan-600" },
  { name: "Mme F. Coulibaly", role: "Secrétaire", color: "bg-teal-600" },
  { name: "M. B. Sylla", role: "Représentant Ordre", color: "bg-emerald-600" },
  { name: "Mme A. Bamba", role: "Représentant CEPICI", color: "bg-indigo-600" },
];

const DOSSIERS = [
  {
    numero: "2026-D-00128",
    libelle: "Licence pharmacie — AGROVALOR SARL",
    cat: "D-Sys",
    rapporteur: "Dr. M. Ouattara",
    vote: null as "favorable" | "defavorable" | null,
  },
  {
    numero: "2026-D-00041",
    libelle: "Licence pharmacie — OFFICINE LA GRÂCE",
    cat: "D-Sys",
    rapporteur: "Dr. M. Ouattara",
    vote: null,
  },
  {
    numero: "2026-D-00204",
    libelle: "Licence pharmacie — PHARMA SANTÉ",
    cat: "D-Sys",
    rapporteur: "Dr. M. Ouattara",
    vote: null,
  },
  {
    numero: "2026-D-00231",
    libelle: "Licence pharmacie — LE BIEN-ÊTRE",
    cat: "D-Sys",
    rapporteur: "Dr. M. Ouattara",
    vote: null,
  },
];

export default function CommissionPage() {
  const [selected, setSelected] = useState<string>(SESSIONS[0].id);
  const [activeDossier, setActiveDossier] = useState(0);
  const session = SESSIONS.find((s) => s.id === selected) || SESSIONS[0];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Commissions"
        title="Sessions de délibération"
        subtitle="Préparez et tenez les sessions de commission, votez les dossiers, signez les PV."
        actions={
          <>
            <Button variant="secondary" icon={Icons.Calendar}>
              Calendrier
            </Button>
            <Button icon={Icons.Plus} className="bg-[#0d4a4a] hover:bg-[#0a3838]">
              Convoquer une session
            </Button>
          </>
        }
      />

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 overflow-hidden">
          <div className="px-4 py-3 border-b border-ink-100">
            <h3 className="font-semibold text-ink-900 text-sm">
              Sessions à venir
            </h3>
          </div>
          <div className="divide-y divide-ink-100">
            {SESSIONS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelected(s.id)}
                className={cx(
                  "w-full text-left px-4 py-3.5 hover:bg-teal-50/30",
                  selected === s.id &&
                    "bg-teal-50/50 border-l-4 border-[#0d4a4a]",
                )}
              >
                <div className="font-semibold text-ink-900 text-sm">
                  {s.titre}
                </div>
                <div className="mt-1 text-xs text-ink-500 inline-flex items-center gap-1">
                  <Icons.Calendar size={11} /> {s.date}
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[11px] text-ink-500 inline-flex items-center gap-1">
                    <Icons.MapPin size={10} /> {s.lieu.split(",")[0]}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-teal-100 text-teal-700 px-2 py-0.5 rounded">
                    {s.dossiers} dossiers
                  </span>
                </div>
              </button>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-2 p-7">
          <div className="flex items-start justify-between mb-5">
            <div>
              <h2 className="text-xl font-bold text-ink-900">{session.titre}</h2>
              <div className="mt-1 text-sm text-ink-600 flex items-center gap-3 flex-wrap">
                <span className="inline-flex items-center gap-1">
                  <Icons.Calendar size={13} /> {session.date}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Icons.MapPin size={13} /> {session.lieu}
                </span>
              </div>
            </div>
            <StatusBadge status={session.status} />
          </div>

          <div className="rounded-xl bg-teal-50/40 border border-teal-200/50 p-5 mb-6">
            <h3 className="font-semibold text-ink-900 text-sm uppercase tracking-wider mb-3">
              Présents
            </h3>
            <div className="flex items-center gap-3 flex-wrap">
              {MEMBERS.map((m) => (
                <div key={m.name} className="flex items-center gap-2">
                  <Avatar
                    name={m.name}
                    colorClass={m.color}
                    size="sm"
                  />
                  <div>
                    <div className="text-xs font-semibold text-ink-900">
                      {m.name}
                    </div>
                    <div className="text-[10px] text-ink-500">{m.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-ink-900 text-sm uppercase tracking-wider mb-3">
              Ordre du jour ({DOSSIERS.length} dossiers)
            </h3>
            <div className="space-y-2">
              {DOSSIERS.map((d, i) => (
                <div
                  key={d.numero}
                  className={cx(
                    "rounded-xl border bg-white p-4 transition-colors",
                    activeDossier === i
                      ? "border-[#0d4a4a] ring-1 ring-[#0d4a4a]/30"
                      : "border-ink-200 hover:border-ink-300",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setActiveDossier(i)}
                    className="w-full text-left"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <div className="h-7 w-7 rounded-md bg-ink-900 text-white text-xs font-bold flex items-center justify-center tabular-nums">
                          {i + 1}
                        </div>
                        <CategoryPill cat={d.cat} size="xs" />
                        <span className="font-mono text-xs font-semibold text-ink-800">
                          {d.numero}
                        </span>
                      </div>
                      <Icons.ChevronDown
                        size={14}
                        className={cx(
                          "text-ink-400 transition-transform",
                          activeDossier === i && "rotate-180",
                        )}
                      />
                    </div>
                    <div className="mt-2 text-sm font-medium text-ink-900">
                      {d.libelle}
                    </div>
                    <div className="mt-1 text-[11px] text-ink-500">
                      Rapporteur : {d.rapporteur}
                    </div>
                  </button>

                  {activeDossier === i && (
                    <div className="mt-4 pt-4 border-t border-ink-100 space-y-4 fade-up">
                      <div className="rounded-lg bg-brand-50/50 border border-brand-100 p-3 text-xs">
                        <div className="font-semibold text-brand-900 mb-1">
                          Synthèse du rapport
                        </div>
                        <p className="text-ink-700 leading-relaxed">
                          Le dossier remplit toutes les conditions
                          réglementaires. L&apos;inspection a relevé deux
                          réserves mineures (affichage de la garde, registre)
                          déjà corrigées sur place. Recommandation : avis
                          favorable.
                        </p>
                      </div>

                      <div>
                        <div className="text-xs uppercase tracking-widest text-teal-700 font-bold mb-2">
                          Vote des membres
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <Button
                            variant="success"
                            icon={Icons.CheckCircle}
                            className="w-full"
                          >
                            Avis favorable
                          </Button>
                          <Button
                            variant="danger"
                            icon={Icons.XCircle}
                            className="w-full"
                          >
                            Avis défavorable
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-5 gap-2 text-center text-xs">
                        {MEMBERS.map((m) => (
                          <div key={m.name} className="rounded-md bg-ink-50 p-2">
                            <div className="font-semibold text-ink-700 truncate">
                              {m.name.split(" ").slice(-1)[0]}
                            </div>
                            <div className="text-[10px] text-ink-500 mt-0.5">
                              En attente
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-ink-100 flex items-center justify-between">
            <div className="text-xs text-ink-500">
              Une fois tous les dossiers votés, un PV automatique sera généré
              pour signature.
            </div>
            <Button
              icon={Icons.PenTool}
              className="bg-[#0d4a4a] hover:bg-[#0a3838]"
            >
              Établir le PV
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
