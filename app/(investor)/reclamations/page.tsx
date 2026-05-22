"use client";

import { useState } from "react";
import {
  Card,
  PageHeader,
  Button,
  Field,
  Input,
  Textarea,
  Select,
  EmptyState,
  StatusBadge,
} from "@/components/ui";
import { Icons } from "@/components/icons";
import { cx } from "@/lib/cx";

type View = "list" | "new" | "submitted";

const MY_RECLAMATIONS = [
  {
    id: "rec-001",
    numero: "REC-2026-00128",
    sujet: "Délai dépassé sur dossier 2026-D-00128",
    cat: "Délais",
    status: "UnderInstruction",
    cree: "2026-05-04",
    derniereMaj: "Il y a 2 jours",
    priority: "Moyenne",
  },
  {
    id: "rec-002",
    numero: "REC-2026-00072",
    sujet: "Document refusé sans motif clair",
    cat: "Pièces justificatives",
    status: "Approved",
    cree: "2026-04-12",
    derniereMaj: "Il y a 18 jours",
    priority: "Faible",
  },
];

export default function ReclamationsPage() {
  const [view, setView] = useState<View>("list");

  if (view === "submitted") {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center">
        <div className="mx-auto h-16 w-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-5">
          <Icons.CheckCircle size={32} />
        </div>
        <h2 className="text-2xl font-bold text-ink-900">
          Votre réclamation a bien été enregistrée
        </h2>
        <p className="mt-3 text-ink-600">
          Numéro de référence :{" "}
          <span className="font-mono font-bold text-ink-900">
            REC-2026-00214
          </span>
        </p>
        <p className="mt-2 text-sm text-ink-500 max-w-md mx-auto">
          Vous serez notifié par email à chaque mise à jour. Le délai
          réglementaire de traitement est de 15 jours ouvrés.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button onClick={() => setView("list")} variant="secondary">
            Retour à la liste
          </Button>
          <Button onClick={() => setView("new")} icon={Icons.Plus}>
            Nouvelle réclamation
          </Button>
        </div>
      </div>
    );
  }

  if (view === "new") {
    return (
      <div className="max-w-3xl mx-auto">
        <PageHeader
          breadcrumb={[
            { label: "Mes réclamations", onClick: () => setView("list") },
            { label: "Nouvelle réclamation" },
          ]}
          title="Nouvelle réclamation"
          subtitle="Décrivez votre situation avec précision pour faciliter le traitement."
        />

        <Card className="p-7 space-y-5">
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Catégorie" required>
              <Select defaultValue="">
                <option value="">— Sélectionner —</option>
                <option>Délais</option>
                <option>Pièces justificatives</option>
                <option>Décision (rejet, complément)</option>
                <option>Paiement</option>
                <option>Bug technique</option>
                <option>Autre</option>
              </Select>
            </Field>
            <Field label="Priorité" required>
              <Select defaultValue="moyenne">
                <option value="faible">Faible — information</option>
                <option value="moyenne">Moyenne — impact modéré</option>
                <option value="haute">Haute — blocage activité</option>
              </Select>
            </Field>
          </div>

          <Field label="Dossier concerné (facultatif)" hint="Numéro de dossier ou de licence existant">
            <Input placeholder="Ex. 2026-D-00128" />
          </Field>

          <Field label="Sujet de la réclamation" required>
            <Input placeholder="Résumez votre situation en une phrase" />
          </Field>

          <Field
            label="Description détaillée"
            required
            hint="Détaillez les faits, dates et personnes éventuellement impliquées."
          >
            <Textarea rows={6} placeholder="Décrivez précisément votre situation…" />
          </Field>

          <div>
            <div className="text-[13px] font-medium text-ink-700 mb-1.5">
              Pièces jointes
            </div>
            <button
              type="button"
              className="w-full border-2 border-dashed border-ink-300 rounded-lg p-6 text-center hover:border-brand-300 hover:bg-brand-50/30 transition-colors"
            >
              <Icons.Upload
                size={20}
                className="mx-auto text-ink-400 mb-2"
              />
              <div className="text-sm font-medium text-ink-700">
                Glissez vos fichiers ici ou cliquez pour parcourir
              </div>
              <div className="text-xs text-ink-500 mt-1">
                PDF, JPG, PNG — 10 Mo max par fichier
              </div>
            </button>
          </div>

          <div className="rounded-lg bg-amber-50 border border-amber-200 p-4 flex items-start gap-2">
            <Icons.Info
              size={14}
              className="text-amber-700 mt-0.5 flex-shrink-0"
            />
            <p className="text-xs text-amber-900">
              Les réclamations sont instruites par le médiateur de la
              plateforme. Vous recevrez une réponse circonstanciée sous 15 jours
              ouvrés.
            </p>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-ink-100">
            <Button variant="ghost" onClick={() => setView("list")}>
              Annuler
            </Button>
            <Button
              icon={Icons.Send}
              size="lg"
              onClick={() => setView("submitted")}
            >
              Soumettre la réclamation
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Médiation"
        title="Mes réclamations"
        subtitle="Suivez l'avancement de vos demandes de médiation et formulez-en de nouvelles."
        actions={
          <Button icon={Icons.Plus} onClick={() => setView("new")}>
            Nouvelle réclamation
          </Button>
        }
      />

      {MY_RECLAMATIONS.length === 0 ? (
        <EmptyState
          icon={Icons.AlertTriangle}
          title="Aucune réclamation"
          description="Vous n'avez encore soumis aucune réclamation."
          action={
            <Button icon={Icons.Plus} onClick={() => setView("new")}>
              Nouvelle réclamation
            </Button>
          }
        />
      ) : (
        <Card className="overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-ink-50/50 text-[11px] uppercase tracking-wider text-ink-500 font-medium">
              <tr>
                <th className="px-6 py-3 text-left">Référence</th>
                <th className="px-4 py-3 text-left">Sujet</th>
                <th className="px-4 py-3 text-left">Catégorie</th>
                <th className="px-4 py-3 text-left">Priorité</th>
                <th className="px-4 py-3 text-left">Statut</th>
                <th className="px-4 py-3 text-left">Dernière maj</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {MY_RECLAMATIONS.map((r) => (
                <tr
                  key={r.id}
                  className="hover:bg-brand-50/30 cursor-pointer"
                >
                  <td className="px-6 py-3.5 font-mono text-xs font-semibold text-ink-800 tabular-nums">
                    {r.numero}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="font-medium text-ink-800 truncate max-w-xs">
                      {r.sujet}
                    </div>
                    <div className="text-[11px] text-ink-500">
                      Créée le {r.cree}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-ink-700">{r.cat}</td>
                  <td className="px-4 py-3.5">
                    <span
                      className={cx(
                        "inline-flex items-center rounded-md text-xs font-medium px-2 py-0.5",
                        r.priority === "Haute"
                          ? "bg-rose-50 text-rose-700"
                          : r.priority === "Moyenne"
                            ? "bg-amber-50 text-amber-800"
                            : "bg-ink-100 text-ink-700",
                      )}
                    >
                      {r.priority}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={r.status} />
                  </td>
                  <td className="px-4 py-3.5 text-ink-500 text-xs">
                    {r.derniereMaj}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}
