"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Icons, type IconComponent, type IconName } from "@/components/icons";
import { useTweaks } from "./tweaks-provider";
import { cx } from "@/lib/cx";
import type { RoleKey } from "@/lib/mock-data";

const PORTALS = {
  public: {
    label: "Portail Investisseur",
    short: "Public",
    color: "bg-brand-600",
    icon: "User" as IconName,
    base: "/",
  },
  admin: {
    label: "Portail Admin CEPICI",
    short: "CEPICI",
    color: "bg-ink-800",
    icon: "ShieldCheck" as IconName,
    base: "/admin",
  },
  ministry: {
    label: "Portail Ministères",
    short: "Ministère",
    color: "bg-[#0d4a4a]",
    icon: "Building" as IconName,
    base: "/ministry",
  },
} as const;

type PortalKey = keyof typeof PORTALS;

function detectPortal(pathname: string): PortalKey {
  if (pathname.startsWith("/admin")) return "admin";
  if (pathname.startsWith("/ministry")) return "ministry";
  return "public";
}

const roleForPortal: Record<PortalKey, RoleKey> = {
  public: "investisseur",
  admin: "instructeur",
  ministry: "inspecteur",
};

type Shortcut = { icon: IconComponent; label: string; href: string; accent?: boolean };

const shortcuts: Shortcut[] = [
  { icon: Icons.Globe, label: "Site vitrine publique", href: "/vitrine", accent: true },
  { icon: Icons.FilePlus, label: "Nouvelle demande (wizard)", href: "/wizard/lic-pharma" },
  { icon: Icons.User, label: "Création de compte", href: "/signup" },
  { icon: Icons.RefreshCw, label: "Renouvellement", href: "/renewals/ali-001" },
  { icon: Icons.Eye, label: "Suivi de dossier", href: "/tracking/dos-001" },
  { icon: Icons.Search, label: "Catalogue", href: "/catalog" },
  { icon: Icons.QrCode, label: "Vérifier une licence", href: "/verify" },
  { icon: Icons.Inbox, label: "File FIFO instructeur", href: "/admin/fifo" },
  { icon: Icons.FileText, label: "Instruction split-view", href: "/admin/instruction" },
  { icon: Icons.Workflow, label: "Designer workflow", href: "/admin/workflow" },
  { icon: Icons.Microscope, label: "Rapport d'inspection", href: "/ministry/inspection" },
  { icon: Icons.Users, label: "Commission", href: "/ministry/commission" },
];

export function PortalSwitcherFab() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || "/";
  const router = useRouter();
  const { setTweak } = useTweaks();

  const currentPortal = detectPortal(pathname);
  const PortalIcon = Icons[PORTALS[currentPortal].icon];

  const goTo = (portalKey: PortalKey, href: string) => {
    const r = roleForPortal[portalKey];
    setTweak("role", r);
    router.push(href);
    setOpen(false);
  };

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
      {open && (
        <div className="mb-3 bg-white rounded-2xl shadow-pop border border-ink-200 w-[640px] overflow-hidden fade-up">
          <div className="px-5 py-3.5 border-b border-ink-100 bg-gradient-to-r from-ink-50/60 to-white flex items-center justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-widest text-ink-500 font-semibold">
                Démonstration · Navigation rapide
              </div>
              <div className="text-sm font-semibold text-ink-900 mt-0.5">
                Accédez à n&apos;importe quel écran en un clic
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="h-7 w-7 rounded-md hover:bg-ink-100 flex items-center justify-center text-ink-500"
            >
              <Icons.X size={14} />
            </button>
          </div>

          <div className="grid grid-cols-3 divide-x divide-ink-100">
            {(Object.entries(PORTALS) as [PortalKey, (typeof PORTALS)[PortalKey]][]).map(
              ([key, p]) => {
                const Icon = Icons[p.icon];
                const active = key === currentPortal;
                const dashboardHref =
                  key === "public"
                    ? "/dashboard"
                    : key === "admin"
                      ? "/admin"
                      : "/ministry";
                const loginHref =
                  key === "public"
                    ? "/login"
                    : key === "admin"
                      ? "/admin/login"
                      : "/ministry/login";
                return (
                  <div
                    key={key}
                    className={cx(
                      "p-4 flex flex-col",
                      active && "bg-brand-50/30",
                    )}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <div
                        className={cx(
                          "h-9 w-9 rounded-lg flex items-center justify-center text-white",
                          p.color,
                        )}
                      >
                        <Icon size={15} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-ink-900 truncate">
                          {p.short}
                        </div>
                        <div className="text-[10px] text-ink-500 truncate">
                          {key === "public"
                            ? "Investisseurs"
                            : key === "admin"
                              ? "Back-office"
                              : "Administrations"}
                        </div>
                      </div>
                      {active && (
                        <span className="text-[9px] font-bold uppercase tracking-wider bg-brand-600 text-white px-1.5 py-0.5 rounded">
                          Actif
                        </span>
                      )}
                    </div>

                    <div className="space-y-1 flex-1">
                      <button
                        type="button"
                        onClick={() => goTo(key, dashboardHref)}
                        className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md text-xs font-medium text-ink-700 hover:bg-ink-100 transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <Icons.Home size={12} className="text-ink-500" />
                          Tableau de bord
                        </span>
                        <Icons.ArrowRight size={11} className="text-ink-400" />
                      </button>
                      <button
                        type="button"
                        onClick={() => goTo(key, loginHref)}
                        className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md text-xs font-medium text-ink-700 hover:bg-ink-100 transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <Icons.Lock size={12} className="text-ink-500" />
                          Page de connexion
                        </span>
                        <Icons.ArrowRight size={11} className="text-ink-400" />
                      </button>
                    </div>
                  </div>
                );
              },
            )}
          </div>

          <div className="px-4 py-3 border-t border-ink-100 bg-ink-50/40">
            <div className="text-[10px] uppercase tracking-widest text-ink-500 font-semibold mb-2">
              Raccourcis de démo
            </div>
            <div className="flex flex-wrap gap-1.5">
              {shortcuts.map((s) => (
                <Link
                  key={s.href + s.label}
                  href={s.href}
                  onClick={() => setOpen(false)}
                  className={cx(
                    "inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-xs font-medium transition-colors border",
                    s.accent
                      ? "bg-brand-600 text-white border-brand-600 hover:bg-brand-700"
                      : "bg-white text-ink-700 border-ink-200 hover:border-brand-300 hover:text-brand-700",
                  )}
                >
                  <s.icon size={12} />
                  {s.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="px-5 py-2.5 border-t border-ink-100 text-[10px] text-ink-500">
            Astuce : panneau{" "}
            <span className="font-semibold text-ink-700">Tweaks</span> en bas à
            droite pour changer rôle et catégorie de licence.
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="h-12 pl-3 pr-4 rounded-full bg-ink-900 text-white shadow-pop border border-ink-700 flex items-center gap-2.5 hover:bg-ink-800 transition-colors"
      >
        <div
          className={cx(
            "h-7 w-7 rounded-full flex items-center justify-center text-white ring-2 ring-white/15",
            PORTALS[currentPortal].color,
          )}
        >
          <PortalIcon size={14} />
        </div>
        <div className="text-left">
          <div className="text-[10px] uppercase tracking-widest text-ink-300 font-semibold leading-none">
            Démo · vous voyez
          </div>
          <div className="text-sm font-semibold leading-tight mt-0.5">
            {PORTALS[currentPortal].short}
          </div>
        </div>
        <div className="h-6 w-px bg-ink-700 mx-1" />
        <div className="flex items-center gap-1.5 text-xs font-medium text-brand-300">
          <Icons.LayoutGrid size={13} />
          <span>Navigation</span>
        </div>
        <Icons.ChevronDown
          size={14}
          className={cx(
            "text-ink-400 transition-transform ml-1",
            open && "rotate-180",
          )}
        />
      </button>
    </div>
  );
}
