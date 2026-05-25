"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Sidebar, TopBar, type NavItem } from "@/components/ui";
import { Icons } from "@/components/icons";
import { useTweaks } from "@/components/tweaks-provider";

const nav: NavItem[] = [
  { section: "Pilotage" },
  { path: "/admin", label: "Tableau de bord", icon: "BarChart" },
  { path: "/admin/reporting", label: "Reporting & exports", icon: "PieChart" },
  { section: "Instruction" },
  { path: "/admin/fifo", label: "File FIFO", icon: "Inbox", badge: 47 },
  { path: "/admin/instruction", label: "Dossier en cours", icon: "FileText" },
  { path: "/admin/validation", label: "Validations", icon: "ShieldCheck", badge: 4 },
  { path: "/admin/signature", label: "Signatures", icon: "PenTool", badge: 2 },
  { section: "Configuration" },
  { path: "/admin/categories", label: "Catégories", icon: "Tag" },
  { path: "/admin/referentiel", label: "Référentiel licences", icon: "Layers" },
  { path: "/admin/workflow", label: "Workflows", icon: "Workflow" },
  { section: "IAM & partenaires" },
  { path: "/admin/users", label: "Utilisateurs", icon: "Users" },
  { path: "/admin/roles", label: "Rôles & permissions", icon: "ShieldCheck" },
  { path: "/admin/ministries", label: "Ministères & API", icon: "Building" },
  { path: "/admin/audit", label: "Journal d'audit", icon: "ScrollText" },
];

const roleUser: Record<
  string,
  { name: string; role: string; color: string; count: number }
> = {
  instructeur: { name: "Inès Bamba", role: "Instructeur · DPM", color: "bg-indigo-600", count: 8 },
  directeur: { name: "Aïcha Diallo", role: "Directrice DPM", color: "bg-violet-600", count: 4 },
  signataire: { name: "Pr. K. Adou", role: "Directeur Général", color: "bg-purple-700", count: 2 },
  "admin-central": { name: "S. Konaté", role: "Admin Central CEPICI", color: "bg-rose-600", count: 0 },
};

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/admin";
  const { tweaks } = useTweaks();
  const user = roleUser[tweaks.role] || roleUser.instructeur;

  return (
    <div className="flex h-screen overflow-hidden bg-ink-50">
      <Sidebar
        brand="slate"
        items={nav}
        currentPath={pathname}
        header={
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-widest text-ink-300">
              Back-office CEPICI
            </div>
            <div className="text-xs text-white mt-0.5">
              Direction de la Pharmacie &amp; Médicament
            </div>
          </div>
        }
        footer={
          <div className="space-y-1">
            <button
              type="button"
              className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm text-ink-200 hover:bg-ink-800"
            >
              <Icons.Settings size={16} /> Préférences
            </button>
            <Link
              href="/admin/login"
              className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm text-ink-200 hover:bg-ink-800"
            >
              <Icons.LogOut size={16} /> Se déconnecter
            </Link>
          </div>
        }
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar
          user={{ name: user.name, role: user.role, color: user.color }}
          notifications={user.count}
          contextIcon={Icons.Building}
          contextLabel={
            <span>
              <span className="font-medium text-ink-700">
                CEPICI — Centre de Promotion des Investissements
              </span>
              <span className="mx-2 text-ink-300">·</span>
              <span className="text-ink-500">Production · Abidjan</span>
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
