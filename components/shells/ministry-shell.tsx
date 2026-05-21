"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Sidebar, TopBar, type NavItem } from "@/components/ui";
import { Icons } from "@/components/icons";
import { useTweaks } from "@/components/tweaks-provider";

const nav: NavItem[] = [
  { section: "Mon activité" },
  { path: "/ministry", label: "Tableau de bord", icon: "Home" },
  { path: "/ministry/inspection", label: "Inspections", icon: "Microscope", badge: 5 },
  { path: "/ministry/commission", label: "Commissions", icon: "Users", badge: 2 },
  { section: "Mes dossiers" },
  { path: "/ministry/fifo", label: "Dossiers à traiter", icon: "Inbox", badge: 12 },
  { path: "/ministry/validation", label: "Avis à émettre", icon: "ClipboardList" },
  { section: "Configuration" },
  { path: "/ministry/workflow", label: "Workflow local", icon: "Workflow" },
  { path: "/ministry/users", label: "Agents du service", icon: "Users" },
];

const roleUser: Record<
  string,
  { name: string; role: string; color: string; count: number }
> = {
  inspecteur: { name: "Kouassi Yao", role: "Inspecteur · DPM", color: "bg-cyan-600", count: 5 },
  "secretaire-commission": { name: "Fanta Coulibaly", role: "Secrétaire commission", color: "bg-teal-600", count: 3 },
  "membre-commission": { name: "Yvette Kouamé", role: "Membre commission", color: "bg-teal-600", count: 2 },
  "president-commission": { name: "Henri Béhi", role: "Président commission", color: "bg-teal-700", count: 1 },
  "admin-local": { name: "Désiré Goré", role: "Admin local — Min. Construction", color: "bg-emerald-700", count: 0 },
};

export function MinistryShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/ministry";
  const { tweaks } = useTweaks();
  const user = roleUser[tweaks.role] || roleUser.inspecteur;

  return (
    <div className="flex h-screen overflow-hidden bg-ink-50">
      <Sidebar
        brand="teal"
        items={nav}
        currentPath={pathname}
        header={
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-widest text-teal-100/70">
              Portail Ministères
            </div>
            <div className="text-xs text-white mt-0.5">Min. Santé · DPM</div>
          </div>
        }
        footer={
          <Link
            href="/ministry/login"
            className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm text-teal-100/80 hover:bg-[#0a3838]"
          >
            <Icons.LogOut size={16} /> Se déconnecter
          </Link>
        }
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar
          user={{ name: user.name, role: user.role, color: user.color }}
          notifications={user.count}
          contextIcon={Icons.Globe}
          contextLabel={
            <span>
              <span className="font-medium text-ink-700">
                Ministère de la Santé · Direction de la Pharmacie &amp; du Médicament
              </span>
              <span className="mx-2 text-ink-300">·</span>
              <span className="text-ink-500">Plateau, Abidjan</span>
            </span>
          }
        />
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-[1500px] mx-auto px-8 py-7 fade-up" key={pathname}>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
