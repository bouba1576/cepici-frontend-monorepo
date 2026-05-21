"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Sidebar, TopBar, type NavItem } from "@/components/ui";
import { Icons } from "@/components/icons";
import { COMPANY } from "@/lib/mock-data";

const nav: NavItem[] = [
  { section: "Espace investisseur" },
  { path: "/dashboard", label: "Tableau de bord", icon: "Home" },
  { path: "/catalog", label: "Catalogue licences", icon: "Search" },
  { path: "/my-dossiers", label: "Mes dossiers", icon: "FileText", badge: 5 },
  { path: "/renewals", label: "Renouvellements", icon: "RefreshCw", badge: 1 },
  { path: "/reclamations", label: "Réclamations", icon: "AlertTriangle" },
  { section: "Outils publics" },
  { path: "/verify", label: "Vérifier une licence", icon: "QrCode" },
  { path: "/aide", label: "Aide & guides", icon: "HelpCircle" },
];

function pickActive(pathname: string): string {
  if (pathname.startsWith("/licence")) return "/catalog";
  if (pathname.startsWith("/wizard")) return "/catalog";
  if (pathname.startsWith("/tracking")) return "/catalog";
  if (pathname.startsWith("/renewals")) return "/renewals";
  return pathname;
}

export function InvestorShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/dashboard";

  return (
    <div className="flex h-screen overflow-hidden bg-ink-50">
      <Sidebar
        brand="blue"
        items={nav}
        currentPath={pickActive(pathname)}
        header={
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-full bg-brand-700 flex items-center justify-center text-white text-xs font-semibold">
              KN
            </div>
            <div className="leading-tight min-w-0">
              <div className="text-xs font-medium text-white truncate">
                {COMPANY.representant}
              </div>
              <div className="text-[10px] text-brand-200 truncate">
                {COMPANY.raisonSociale}
              </div>
            </div>
          </div>
        }
        footer={
          <Link
            href="/login"
            className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm text-brand-100 hover:bg-brand-800"
          >
            <Icons.LogOut size={16} /> Se déconnecter
          </Link>
        }
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar
          user={{ name: COMPANY.representant, role: "Investisseur" }}
          notifications={2}
          contextIcon={Icons.Building}
          contextLabel={
            <span>
              <span className="font-medium text-ink-700">
                {COMPANY.raisonSociale}
              </span>
              <span className="mx-2 text-ink-300">·</span>
              <span>RCCM {COMPANY.rccm}</span>
            </span>
          }
        />
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-8 py-8 fade-up" key={pathname}>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
