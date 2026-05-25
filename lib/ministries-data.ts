// Data model for ministries, roles & API keys

import type { RoleKey } from "./mock-data";

export type Permission =
  | "dossier.read"
  | "dossier.instruct"
  | "dossier.validate"
  | "dossier.sign"
  | "dossier.reject"
  | "dossier.assign"
  | "inspection.create"
  | "inspection.report"
  | "commission.convoke"
  | "commission.vote"
  | "commission.sign-pv"
  | "referentiel.read"
  | "referentiel.write"
  | "workflow.read"
  | "workflow.write"
  | "users.read"
  | "users.write"
  | "ministry.read"
  | "ministry.write"
  | "api-keys.manage"
  | "audit.read"
  | "reports.read"
  | "reports.export";

export type RoleDefinition = {
  key: RoleKey;
  label: string;
  description: string;
  portal: "public" | "admin" | "ministry";
  scope: "global" | "ministry" | "service" | "personal";
  permissions: Permission[];
  usersCount: number;
  systemRole: boolean; // ne peut pas être supprimé
};

export const ROLE_DEFINITIONS: RoleDefinition[] = [
  {
    key: "investisseur",
    label: "Investisseur",
    description:
      "Opérateur économique soumettant des demandes de licences pour son compte ou pour le compte d'une entreprise.",
    portal: "public",
    scope: "personal",
    permissions: ["dossier.read"],
    usersCount: 6247,
    systemRole: true,
  },
  {
    key: "instructeur",
    label: "Instructeur",
    description:
      "Agent chargé de la revue de forme et de fond des dossiers de licence.",
    portal: "admin",
    scope: "service",
    permissions: [
      "dossier.read",
      "dossier.instruct",
      "dossier.reject",
      "referentiel.read",
      "workflow.read",
    ],
    usersCount: 47,
    systemRole: true,
  },
  {
    key: "directeur",
    label: "Directeur",
    description:
      "Valide les dossiers instruits avant transmission au signataire. Émet les ordres de mission d'inspection.",
    portal: "admin",
    scope: "service",
    permissions: [
      "dossier.read",
      "dossier.validate",
      "dossier.reject",
      "dossier.assign",
      "referentiel.read",
      "workflow.read",
      "reports.read",
    ],
    usersCount: 12,
    systemRole: true,
  },
  {
    key: "signataire",
    label: "Directeur Général / Ministre",
    description:
      "Apposition de la signature électronique finale sur les licences délivrées.",
    portal: "admin",
    scope: "ministry",
    permissions: ["dossier.read", "dossier.sign", "audit.read", "reports.read"],
    usersCount: 8,
    systemRole: true,
  },
  {
    key: "admin-central",
    label: "Administrateur Central (CEPICI)",
    description:
      "Pilotage transverse de la plateforme : référentiel, workflows, utilisateurs, ministères, clés API, audit.",
    portal: "admin",
    scope: "global",
    permissions: [
      "dossier.read",
      "dossier.assign",
      "referentiel.read",
      "referentiel.write",
      "workflow.read",
      "workflow.write",
      "users.read",
      "users.write",
      "ministry.read",
      "ministry.write",
      "api-keys.manage",
      "audit.read",
      "reports.read",
      "reports.export",
    ],
    usersCount: 4,
    systemRole: true,
  },
  {
    key: "admin-local",
    label: "Administrateur Local",
    description:
      "Gestion des utilisateurs et habilitations au sein d'un ministère partenaire.",
    portal: "ministry",
    scope: "ministry",
    permissions: [
      "dossier.read",
      "users.read",
      "users.write",
      "reports.read",
      "audit.read",
    ],
    usersCount: 9,
    systemRole: true,
  },
  {
    key: "inspecteur",
    label: "Inspecteur",
    description:
      "Effectue les inspections terrain et rédige les rapports d'inspection.",
    portal: "ministry",
    scope: "ministry",
    permissions: [
      "dossier.read",
      "inspection.create",
      "inspection.report",
    ],
    usersCount: 28,
    systemRole: true,
  },
  {
    key: "secretaire-commission",
    label: "Secrétaire de commission",
    description:
      "Convoque les membres, prépare les dossiers et rédige les PV de commission.",
    portal: "ministry",
    scope: "ministry",
    permissions: [
      "dossier.read",
      "commission.convoke",
      "commission.sign-pv",
    ],
    usersCount: 11,
    systemRole: true,
  },
  {
    key: "membre-commission",
    label: "Membre de commission",
    description:
      "Délibère et vote sur les dossiers présentés en session de commission.",
    portal: "ministry",
    scope: "ministry",
    permissions: ["dossier.read", "commission.vote"],
    usersCount: 42,
    systemRole: true,
  },
  {
    key: "president-commission",
    label: "Président de commission",
    description:
      "Préside les sessions de commission, signe les PV avec le secrétaire.",
    portal: "ministry",
    scope: "ministry",
    permissions: [
      "dossier.read",
      "commission.vote",
      "commission.sign-pv",
    ],
    usersCount: 9,
    systemRole: true,
  },
];

// ─── Ministries ───────────────────────────────────────────────────────────

export type ApiKey = {
  id: string;
  label: string;
  environment: "production" | "sandbox";
  publicKey: string;
  secretMask: string; // shown as sk_live_MS_••••••4f8a
  status: "active" | "revoked";
  createdAt: string;
  lastRotated: string;
  expiresAt: string | null;
  scopes: string[];
};

export type Ministry = {
  id: string;
  name: string;
  code: string;
  sector: string;
  gradient: string;
  adminName: string;
  adminEmail: string;
  agentsCount: number;
  inspectorsCount: number;
  inflightDossiers: number;
  apiKeys: ApiKey[];
  status: "active" | "onboarding" | "disabled";
  createdAt: string;
};

export const MINISTRIES: Ministry[] = [
  {
    id: "sante",
    name: "Ministère de la Santé",
    code: "MS",
    sector: "Santé · Pharmacie · Médicaments",
    gradient: "from-cyan-500 to-teal-600",
    adminName: "Adama Bamba",
    adminEmail: "a.bamba@sante.gov.ci",
    agentsCount: 24,
    inspectorsCount: 6,
    inflightDossiers: 184,
    status: "active",
    createdAt: "2024-02-12",
    apiKeys: [
      {
        id: "ak_sante_prod_2024",
        label: "Production",
        environment: "production",
        publicKey: "pk_live_MS_4f8a32b1c9e7d2",
        secretMask: "sk_live_MS_••••••4f8a",
        status: "active",
        createdAt: "2024-02-12",
        lastRotated: "2025-12-04",
        expiresAt: "2026-12-04",
        scopes: ["dossier.read", "inspection.report", "commission.vote"],
      },
      {
        id: "ak_sante_sbx_2024",
        label: "Sandbox",
        environment: "sandbox",
        publicKey: "pk_test_MS_9b3a48d6f8c1e2",
        secretMask: "sk_test_MS_••••••9b3a",
        status: "active",
        createdAt: "2024-02-12",
        lastRotated: "2024-02-12",
        expiresAt: null,
        scopes: ["dossier.read"],
      },
    ],
  },
  {
    id: "commerce",
    name: "Ministère du Commerce",
    code: "MC",
    sector: "Commerce intérieur & extérieur",
    gradient: "from-amber-500 to-orange-600",
    adminName: "N. Ouattara",
    adminEmail: "n.ouattara@commerce.gov.ci",
    agentsCount: 41,
    inspectorsCount: 12,
    inflightDossiers: 312,
    status: "active",
    createdAt: "2024-02-12",
    apiKeys: [
      {
        id: "ak_commerce_prod_2024",
        label: "Production",
        environment: "production",
        publicKey: "pk_live_MC_8c2d57a9e4b1f3",
        secretMask: "sk_live_MC_••••••8c2d",
        status: "active",
        createdAt: "2024-02-12",
        lastRotated: "2025-09-15",
        expiresAt: "2026-09-15",
        scopes: ["dossier.read", "inspection.report"],
      },
    ],
  },
  {
    id: "transport",
    name: "Ministère des Transports",
    code: "MT",
    sector: "Transport public · Logistique",
    gradient: "from-blue-500 to-indigo-600",
    adminName: "R. Touré",
    adminEmail: "r.toure@transports.gov.ci",
    agentsCount: 18,
    inspectorsCount: 8,
    inflightDossiers: 142,
    status: "active",
    createdAt: "2024-03-08",
    apiKeys: [
      {
        id: "ak_transport_prod_2024",
        label: "Production",
        environment: "production",
        publicKey: "pk_live_MT_3a9e21f4c7b8d6",
        secretMask: "sk_live_MT_••••••3a9e",
        status: "active",
        createdAt: "2024-03-08",
        lastRotated: "2025-11-22",
        expiresAt: "2026-11-22",
        scopes: ["dossier.read", "inspection.report"],
      },
    ],
  },
  {
    id: "construct",
    name: "Ministère de la Construction",
    code: "MC2",
    sector: "BTP · Aménagement urbain",
    gradient: "from-stone-500 to-stone-700",
    adminName: "Désiré Goré",
    adminEmail: "d.gore@construction.gov.ci",
    agentsCount: 14,
    inspectorsCount: 5,
    inflightDossiers: 98,
    status: "active",
    createdAt: "2024-04-22",
    apiKeys: [
      {
        id: "ak_construct_prod_2024",
        label: "Production",
        environment: "production",
        publicKey: "pk_live_MC2_5d8b14e9a2f7c3",
        secretMask: "sk_live_MC2_••••••5d8b",
        status: "active",
        createdAt: "2024-04-22",
        lastRotated: "2024-04-22",
        expiresAt: "2025-04-22",
        scopes: ["dossier.read"],
      },
    ],
  },
  {
    id: "tourisme",
    name: "Ministère du Tourisme",
    code: "MTO",
    sector: "Tourisme · Restauration · Hôtellerie",
    gradient: "from-rose-500 to-pink-600",
    adminName: "K. Diabaté",
    adminEmail: "k.diabate@tourisme.gov.ci",
    agentsCount: 16,
    inspectorsCount: 4,
    inflightDossiers: 124,
    status: "active",
    createdAt: "2024-02-12",
    apiKeys: [
      {
        id: "ak_tourisme_prod_2024",
        label: "Production",
        environment: "production",
        publicKey: "pk_live_MTO_7e1a93b8c4f2d5",
        secretMask: "sk_live_MTO_••••••7e1a",
        status: "active",
        createdAt: "2024-02-12",
        lastRotated: "2025-08-30",
        expiresAt: "2026-08-30",
        scopes: ["dossier.read", "inspection.report"],
      },
    ],
  },
  {
    id: "mines",
    name: "Ministère des Mines",
    code: "MM",
    sector: "Exploitation minière · Énergie",
    gradient: "from-orange-600 to-amber-800",
    adminName: "B. Sangaré",
    adminEmail: "b.sangare@mines.gov.ci",
    agentsCount: 11,
    inspectorsCount: 5,
    inflightDossiers: 67,
    status: "active",
    createdAt: "2024-05-14",
    apiKeys: [
      {
        id: "ak_mines_prod_2024",
        label: "Production",
        environment: "production",
        publicKey: "pk_live_MM_2c8f47a1e9d3b5",
        secretMask: "sk_live_MM_••••••2c8f",
        status: "active",
        createdAt: "2024-05-14",
        lastRotated: "2025-10-12",
        expiresAt: "2026-10-12",
        scopes: ["dossier.read", "inspection.report"],
      },
    ],
  },
  {
    id: "edu",
    name: "Ministère de l'Éducation",
    code: "ME",
    sector: "Établissements privés · Formation",
    gradient: "from-violet-500 to-purple-700",
    adminName: "C. Yapi",
    adminEmail: "c.yapi@education.gov.ci",
    agentsCount: 9,
    inspectorsCount: 3,
    inflightDossiers: 53,
    status: "active",
    createdAt: "2024-06-18",
    apiKeys: [
      {
        id: "ak_edu_prod_2024",
        label: "Production",
        environment: "production",
        publicKey: "pk_live_ME_6b4d72a8c1e5f9",
        secretMask: "sk_live_ME_••••••6b4d",
        status: "active",
        createdAt: "2024-06-18",
        lastRotated: "2024-06-18",
        expiresAt: "2025-06-18",
        scopes: ["dossier.read"],
      },
    ],
  },
  {
    id: "secu",
    name: "Ministère de la Sécurité",
    code: "MS2",
    sector: "Sécurité privée · Sûreté",
    gradient: "from-slate-600 to-slate-800",
    adminName: "P. Kambou",
    adminEmail: "p.kambou@securite.gov.ci",
    agentsCount: 12,
    inspectorsCount: 4,
    inflightDossiers: 41,
    status: "active",
    createdAt: "2024-07-03",
    apiKeys: [
      {
        id: "ak_secu_prod_2024",
        label: "Production",
        environment: "production",
        publicKey: "pk_live_MS2_9f3c81b6e7a4d2",
        secretMask: "sk_live_MS2_••••••9f3c",
        status: "active",
        createdAt: "2024-07-03",
        lastRotated: "2025-07-03",
        expiresAt: "2026-07-03",
        scopes: ["dossier.read", "inspection.report"],
      },
    ],
  },
  {
    id: "comm",
    name: "Ministère de la Communication",
    code: "MCom",
    sector: "Médias · Imprimerie · TIC",
    gradient: "from-fuchsia-500 to-purple-700",
    adminName: "D. Kouassi",
    adminEmail: "d.kouassi@communication.gov.ci",
    agentsCount: 8,
    inspectorsCount: 2,
    inflightDossiers: 29,
    status: "active",
    createdAt: "2024-08-21",
    apiKeys: [
      {
        id: "ak_comm_prod_2024",
        label: "Production",
        environment: "production",
        publicKey: "pk_live_MCom_4a7e23c8f1b9d6",
        secretMask: "sk_live_MCom_••••••4a7e",
        status: "active",
        createdAt: "2024-08-21",
        lastRotated: "2025-08-21",
        expiresAt: "2026-08-21",
        scopes: ["dossier.read"],
      },
    ],
  },
  {
    id: "agri",
    name: "Ministère de l'Agriculture",
    code: "MA",
    sector: "Agriculture · Élevage · Pêche",
    gradient: "from-lime-500 to-emerald-700",
    adminName: "F. Bakayoko",
    adminEmail: "f.bakayoko@agriculture.gov.ci",
    agentsCount: 6,
    inspectorsCount: 2,
    inflightDossiers: 0,
    status: "onboarding",
    createdAt: "2026-04-30",
    apiKeys: [
      {
        id: "ak_agri_sbx_2026",
        label: "Sandbox",
        environment: "sandbox",
        publicKey: "pk_test_MA_8c1f54a3e7b9d6",
        secretMask: "sk_test_MA_••••••8c1f",
        status: "active",
        createdAt: "2026-04-30",
        lastRotated: "2026-04-30",
        expiresAt: null,
        scopes: ["dossier.read"],
      },
    ],
  },
];
