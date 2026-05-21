"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { Icons, type IconComponent } from "@/components/icons";
import { cx } from "@/lib/cx";
import { MY_DOSSIERS } from "@/lib/mock-data";
import { DossiersList } from "@/components/public/dossiers-list";

export default function PublicDashboard() {
  const router = useRouter();
  const [filter, setFilter] = useState("all");

  const dossiers = MY_DOSSIERS;
  const filtered =
    filter === "all"
      ? dossiers
      : filter === "active"
        ? dossiers.filter(
            (d) => !["Delivered", "Rejected", "Draft"].includes(d.status),
          )
        : filter === "drafts"
          ? dossiers.filter((d) => d.status === "Draft")
          : filter === "done"
            ? dossiers.filter((d) => ["Delivered"].includes(d.status))
            : dossiers;

  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-brand-700 via-brand-800 to-ink-900 text-white p-8 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle at 90% 10%, white 2px, transparent 2px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-lime-400/10 blur-3xl" />
        <div className="relative flex items-start justify-between gap-6">
          <div>
            <div className="text-[11px] uppercase tracking-widest text-brand-200 font-semibold">
              Bienvenue
            </div>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight">
              Bonjour, M. N&apos;Guessan
            </h1>
            <p className="mt-2 text-brand-100 max-w-xl">
              Vous avez{" "}
              <span className="font-semibold text-white">
                3 dossiers en cours d&apos;instruction
              </span>
              ,{" "}
              <span className="font-semibold text-white">
                1 licence à renouveler sous 22 jours
              </span>{" "}
              et{" "}
              <span className="font-semibold text-white">
                1 dossier nécessite votre attention
              </span>
              .
            </p>
            <div className="mt-6 flex gap-3">
              <Button
                size="lg"
                variant="secondary"
                className="bg-white text-brand-800 border-white hover:bg-brand-50"
                icon={Icons.Plus}
                onClick={() => router.push("/catalog")}
              >
                Nouvelle demande
              </Button>
              <Button
                size="lg"
                variant="ghost"
                className="text-white hover:bg-white/10"
                icon={Icons.RefreshCw}
                onClick={() => router.push("/renewals")}
              >
                Renouveler une licence
              </Button>
            </div>
          </div>

          <div className="hidden lg:block w-80 rounded-xl bg-white/10 backdrop-blur border border-white/20 p-4">
            <div className="flex items-center gap-2 text-accent-300">
              <Icons.AlertTriangle size={14} />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Action requise
              </span>
            </div>
            <div className="mt-2 text-sm font-medium">Dossier 2026-C-00211</div>
            <div className="mt-1 text-xs text-brand-100">
              Complément requis — la qualité d&apos;un document doit être améliorée.
            </div>
            <Link
              href="/tracking/dos-004"
              className="mt-3 text-xs font-medium text-white inline-flex items-center gap-1 hover:gap-2 transition-all"
            >
              Voir le détail <Icons.ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-amber-200 bg-gradient-to-r from-amber-50 via-orange-50 to-white p-4 flex items-center gap-4 mt-6">
        <div className="h-11 w-11 rounded-xl bg-amber-500 text-white flex items-center justify-center flex-shrink-0">
          <Icons.RefreshCw size={20} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-widest font-bold bg-amber-200/70 text-amber-900 px-1.5 py-0.5 rounded">
              Rappel J−22
            </span>
            <span className="text-sm font-semibold text-ink-900">
              Licence de débit de boissons (Cat. 2) à renouveler
            </span>
          </div>
          <p className="text-xs text-ink-600 mt-1">
            Votre licence{" "}
            <span className="font-mono">CEPICI-2024-B-04127</span> expire le 12
            juin 2026. Anticipez pour éviter toute interruption.
          </p>
        </div>
        <Button
          variant="outline"
          icon={Icons.RefreshCw}
          onClick={() => router.push("/renewals/ali-001")}
        >
          Démarrer le renouvellement
        </Button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <KpiTile label="En cours" value="3" sub="dossiers actifs" tone="blue" icon={Icons.Clock} />
        <KpiTile label="Délivrés" value="1" sub="cette année" tone="green" icon={Icons.CheckCircle} />
        <KpiTile label="À renouveler" value="1" sub="dans les 90 jours" tone="amber" icon={Icons.RefreshCw} />
        <KpiTile label="Brouillons" value="1" sub="non soumis" tone="ink" icon={Icons.Edit} />
      </div>

      <DossiersList filtered={filtered.slice(0, 5)} />

      <div className="grid grid-cols-3 gap-4">
        <QuickAction
          icon={Icons.Search}
          title="Trouver la bonne licence"
          desc="Plus de 120 licences référencées par secteur."
          href="/catalog"
        />
        <QuickAction
          icon={Icons.QrCode}
          title="Vérifier une licence"
          desc="Scanner ou saisir le QR code pour authentifier."
          href="/verify"
        />
        <QuickAction
          icon={Icons.HelpCircle}
          title="Comment ça marche ?"
          desc="Guide pas-à-pas pour soumettre un dossier."
          href="/help"
        />
      </div>
    </div>
  );
}

function KpiTile({
  label,
  value,
  sub,
  tone,
  icon: Icon,
}: {
  label: string;
  value: string;
  sub: string;
  tone: "blue" | "green" | "amber" | "ink";
  icon: IconComponent;
}) {
  const tones: Record<string, string> = {
    blue: "bg-brand-50 text-brand-700 ring-brand-100",
    green: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    amber: "bg-amber-50 text-amber-700 ring-amber-100",
    ink: "bg-ink-50 text-ink-700 ring-ink-100",
  };
  return (
    <div className="bg-white rounded-xl border border-ink-200 p-5 shadow-card">
      <div className="flex items-center justify-between mb-3">
        <div className="text-xs font-medium text-ink-500 uppercase tracking-wider">
          {label}
        </div>
        <div className={cx("h-8 w-8 rounded-lg flex items-center justify-center", tones[tone])}>
          <Icon size={15} />
        </div>
      </div>
      <div className="text-3xl font-semibold text-ink-900 tabular-nums tracking-tight">
        {value}
      </div>
      <div className="mt-1 text-xs text-ink-500">{sub}</div>
    </div>
  );
}

function QuickAction({
  icon: Icon,
  title,
  desc,
  href,
}: {
  icon: IconComponent;
  title: string;
  desc: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="text-left bg-white rounded-xl border border-ink-200 p-5 hover:border-brand-300 hover:shadow-card transition-all group block"
    >
      <div className="h-10 w-10 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center mb-3 group-hover:bg-brand-600 group-hover:text-white transition-colors">
        <Icon size={18} />
      </div>
      <div className="font-semibold text-ink-900">{title}</div>
      <div className="mt-1 text-sm text-ink-500">{desc}</div>
      <div className="mt-3 text-xs text-brand-600 font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
        Commencer <Icons.ArrowRight size={12} />
      </div>
    </Link>
  );
}
