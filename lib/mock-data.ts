// Mock data for the eLicences CEPICI app

export type CategoryKey =
  | "A"
  | "B"
  | "C-Sys"
  | "C-Risk"
  | "D-Sys"
  | "D-Risk";

export type Portal = "public" | "admin" | "ministry";

export type RoleKey =
  | "investisseur"
  | "instructeur"
  | "directeur"
  | "signataire"
  | "admin-central"
  | "admin-local"
  | "inspecteur"
  | "secretaire-commission"
  | "membre-commission"
  | "president-commission";

export const LICENCE_CATEGORIES: Record<
  CategoryKey,
  {
    label: string;
    subtitle: string;
    color: "emerald" | "indigo" | "amber" | "orange" | "rose" | "fuchsia";
    steps: number;
  }
> = {
  A: { label: "Catégorie A", subtitle: "Standard — sans inspection ni commission", color: "emerald", steps: 4 },
  B: { label: "Catégorie B", subtitle: "Avec commission de délibération", color: "indigo", steps: 6 },
  "C-Sys": { label: "Catégorie C — Systématique", subtitle: "Inspection a priori systématique", color: "amber", steps: 9 },
  "C-Risk": { label: "Catégorie C — Basée risque", subtitle: "Inspection conditionnelle au risque", color: "orange", steps: 10 },
  "D-Sys": { label: "Catégorie D — Systématique", subtitle: "Inspection + commission", color: "rose", steps: 12 },
  "D-Risk": { label: "Catégorie D — Basée risque", subtitle: "Inspection conditionnelle + commission", color: "fuchsia", steps: 13 },
};

export const ROLES: Record<RoleKey, { label: string; portal: Portal; sector: string }> = {
  investisseur: { label: "Investisseur", portal: "public", sector: "P1" },
  instructeur: { label: "Instructeur", portal: "admin", sector: "P2" },
  directeur: { label: "Directeur", portal: "admin", sector: "P3" },
  signataire: { label: "Directeur Général / Ministre", portal: "admin", sector: "P3" },
  "admin-central": { label: "Administrateur Central (CEPICI)", portal: "admin", sector: "P6" },
  "admin-local": { label: "Administrateur Local", portal: "ministry", sector: "P7" },
  inspecteur: { label: "Inspecteur", portal: "ministry", sector: "P5" },
  "secretaire-commission": { label: "Secrétaire de commission", portal: "ministry", sector: "P4" },
  "membre-commission": { label: "Membre de commission", portal: "ministry", sector: "P4" },
  "president-commission": { label: "Président de commission", portal: "ministry", sector: "P4" },
};

export type Licence = {
  id: string;
  code: string;
  libelle: string;
  category: CategoryKey;
  ministere: string;
  fees: number;
  validite: number;
  delai: number;
  popularity: number;
};

export const LICENCE_CATALOG: Licence[] = [
  { id: "lic-pharma", code: "PHA-001", libelle: "Licence d'exploitation d'une pharmacie", category: "D-Sys", ministere: "Ministère de la Santé", fees: 250000, validite: 1095, delai: 45, popularity: 4 },
  { id: "lic-bar", code: "BAR-002", libelle: "Licence de débit de boissons (Cat. 1 à 3)", category: "B", ministere: "Ministère du Commerce", fees: 75000, validite: 365, delai: 21, popularity: 5 },
  { id: "lic-import", code: "IMP-003", libelle: "Agrément importateur — produits cosmétiques", category: "C-Risk", ministere: "Direction du Commerce Extérieur", fees: 180000, validite: 730, delai: 30, popularity: 3 },
  { id: "lic-transp", code: "TRA-004", libelle: "Licence de transport public de voyageurs", category: "C-Sys", ministere: "Ministère des Transports", fees: 120000, validite: 1095, delai: 35, popularity: 4 },
  { id: "lic-mining", code: "MIN-005", libelle: "Autorisation d'exploitation minière artisanale", category: "D-Risk", ministere: "Ministère des Mines", fees: 500000, validite: 1825, delai: 60, popularity: 2 },
  { id: "lic-restau", code: "RES-006", libelle: "Autorisation d'ouverture d'un restaurant", category: "A", ministere: "Mairie / Ministère du Tourisme", fees: 45000, validite: 365, delai: 5, popularity: 5 },
  { id: "lic-tour", code: "TOU-007", libelle: "Agrément agence de voyages et de tourisme", category: "B", ministere: "Ministère du Tourisme", fees: 90000, validite: 730, delai: 21, popularity: 3 },
  { id: "lic-build", code: "BAT-008", libelle: "Agrément entreprise de BTP — catégorie 2", category: "C-Sys", ministere: "Ministère de la Construction", fees: 220000, validite: 1095, delai: 40, popularity: 3 },
  { id: "lic-secu", code: "SEC-009", libelle: "Licence société de sécurité privée", category: "D-Sys", ministere: "Ministère de la Sécurité", fees: 350000, validite: 730, delai: 50, popularity: 2 },
  { id: "lic-school", code: "EDU-010", libelle: "Autorisation d'ouverture école privée", category: "C-Sys", ministere: "Ministère de l'Éducation", fees: 150000, validite: 1825, delai: 45, popularity: 3 },
  { id: "lic-vet", code: "VET-011", libelle: "Licence clinique vétérinaire", category: "C-Risk", ministere: "Ministère des Ressources Animales", fees: 95000, validite: 1095, delai: 28, popularity: 2 },
  { id: "lic-printer", code: "PRT-012", libelle: "Agrément imprimerie", category: "A", ministere: "Ministère de la Communication", fees: 30000, validite: 730, delai: 7, popularity: 3 },
];

export const SECTORS = [
  { id: "sante", label: "Santé & Pharmacie", count: 8 },
  { id: "commerce", label: "Commerce & Distribution", count: 24 },
  { id: "transport", label: "Transports & Logistique", count: 11 },
  { id: "btp", label: "BTP & Immobilier", count: 15 },
  { id: "tourisme", label: "Tourisme & Restauration", count: 9 },
  { id: "education", label: "Éducation", count: 6 },
  { id: "mines", label: "Mines & Énergie", count: 7 },
  { id: "industrie", label: "Industrie", count: 13 },
  { id: "tic", label: "TIC & Médias", count: 5 },
];

export type StatusKey =
  | "Draft"
  | "Submitted"
  | "PendingInstruction"
  | "UnderInstruction"
  | "ComplementRequired"
  | "PendingInspection"
  | "PendingCommission"
  | "PendingValidation"
  | "PendingSignature"
  | "Approved"
  | "Rejected"
  | "Delivered";

export const STATUS_LABELS: Record<
  StatusKey,
  { label: string; className: string; dot: string }
> = {
  Draft: { label: "Brouillon", className: "bg-ink-100 text-ink-700", dot: "bg-ink-400" },
  Submitted: { label: "Soumis", className: "bg-brand-100 text-brand-700", dot: "bg-brand-500" },
  PendingInstruction: { label: "À instruire", className: "bg-amber-100 text-amber-800", dot: "bg-amber-500" },
  UnderInstruction: { label: "En instruction", className: "bg-indigo-100 text-indigo-700", dot: "bg-indigo-500" },
  ComplementRequired: { label: "Complément requis", className: "bg-orange-100 text-orange-700", dot: "bg-orange-500" },
  PendingInspection: { label: "En inspection", className: "bg-cyan-100 text-cyan-800", dot: "bg-cyan-500" },
  PendingCommission: { label: "En commission", className: "bg-teal-100 text-teal-800", dot: "bg-teal-500" },
  PendingValidation: { label: "Validation Dir.", className: "bg-violet-100 text-violet-700", dot: "bg-violet-500" },
  PendingSignature: { label: "À signer", className: "bg-purple-100 text-purple-700", dot: "bg-purple-500" },
  Approved: { label: "Approuvé", className: "bg-emerald-100 text-emerald-700", dot: "bg-emerald-500" },
  Rejected: { label: "Rejeté", className: "bg-rose-100 text-rose-700", dot: "bg-rose-500" },
  Delivered: { label: "Délivré", className: "bg-emerald-100 text-emerald-800", dot: "bg-emerald-600" },
};

export const COMPANY = {
  raisonSociale: "AGROVALOR SARL",
  rccm: "CI-ABJ-2024-B-08412",
  nif: "1124780 D",
  forme: "SARL",
  capital: "5 000 000 XOF",
  representant: "M. Kouamé N'Guessan",
  email: "kouame.nguessan@agrovalor.ci",
  telephone: "+225 07 89 12 34 56",
  adresse: "Cocody — II Plateaux Vallons, Lot 412",
  ville: "Abidjan",
};

export type Dossier = {
  id: string;
  numero: string;
  licence: string;
  ministere: string;
  category: CategoryKey;
  type: "Nouvelle" | "Renouvellement";
  status: StatusKey;
  soumis: string | null;
  echeance: string | null;
  montant: number;
  paid: boolean;
};

export const MY_DOSSIERS: Dossier[] = [
  { id: "dos-001", numero: "2026-D-00128", licence: "Licence d'exploitation d'une pharmacie", ministere: "Ministère de la Santé", category: "D-Sys", type: "Nouvelle", status: "PendingCommission", soumis: "2026-04-12", echeance: null, montant: 250000, paid: true },
  { id: "dos-002", numero: "2026-A-00412", licence: "Autorisation d'ouverture d'un restaurant", ministere: "Ministère du Tourisme", category: "A", type: "Nouvelle", status: "UnderInstruction", soumis: "2026-05-11", echeance: null, montant: 45000, paid: true },
  { id: "dos-003", numero: "2026-B-00087", licence: "Licence de débit de boissons (Cat. 2)", ministere: "Ministère du Commerce", category: "B", type: "Renouvellement", status: "Delivered", soumis: "2025-12-04", echeance: "2027-01-15", montant: 75000, paid: true },
  { id: "dos-004", numero: "2026-C-00211", licence: "Agrément importateur — cosmétiques", ministere: "Direction du Commerce Extérieur", category: "C-Risk", type: "Nouvelle", status: "ComplementRequired", soumis: "2026-04-30", echeance: null, montant: 180000, paid: true },
  { id: "dos-005", numero: "2026-A-00009", licence: "Agrément imprimerie", ministere: "Ministère de la Communication", category: "A", type: "Nouvelle", status: "Draft", soumis: null, echeance: null, montant: 30000, paid: false },
];

export const DOSSIER_TIMELINE = [
  { ts: "2026-04-12 09:14", action: "Dossier soumis", actor: "Investisseur", role: "Vous", icon: "Send", state: "done" },
  { ts: "2026-04-12 09:14", action: "Accusé de réception envoyé", actor: "Système", role: "—", icon: "Mail", state: "done" },
  { ts: "2026-04-12 09:15", action: "Paiement confirmé — 250 000 XOF", actor: "Paysecurhb", role: "—", icon: "CreditCard", state: "done" },
  { ts: "2026-04-14 10:42", action: "Assignation instructeur (FIFO)", actor: "Système", role: "—", icon: "Inbox", state: "done" },
  { ts: "2026-04-15 14:08", action: "Revue de forme — recevabilité confirmée", actor: "M. T. Bamba", role: "Instructeur DPM", icon: "ClipboardList", state: "done" },
  { ts: "2026-04-18 11:30", action: "Ordre de mission d'inspection émis", actor: "Mme A. Diallo", role: "Directrice DPM", icon: "ScrollText", state: "done" },
  { ts: "2026-04-22 09:00", action: "Inspection terrain effectuée", actor: "M. K. Yao", role: "Inspecteur", icon: "Microscope", state: "done" },
  { ts: "2026-04-23 16:45", action: "Rapport d'inspection — Avis favorable avec réserves mineures", actor: "M. K. Yao", role: "Inspecteur", icon: "FileText", state: "done" },
  { ts: "2026-05-08 10:00", action: "Convocation commission de délibération", actor: "Mme F. Coulibaly", role: "Secrétaire commission", icon: "Calendar", state: "done" },
  { ts: "2026-05-14 09:00", action: "Session de commission planifiée", actor: "—", role: "—", icon: "Users", state: "current" },
  { ts: "—", action: "Validation Directeur", actor: "—", role: "—", icon: "ShieldCheck", state: "pending" },
  { ts: "—", action: "Signature DG / Ministre", actor: "—", role: "—", icon: "PenTool", state: "pending" },
  { ts: "—", action: "Délivrance de la licence", actor: "—", role: "—", icon: "Star", state: "pending" },
] as const;

export const FIFO_QUEUE = [
  { numero: "2026-A-00501", licence: "Autorisation d'ouverture d'un restaurant", cat: "A" as CategoryKey, entreprise: "LE BAOBAB SARL", soumis: "Il y a 1j", attente: "1j 4h", risque: null, priority: false },
  { numero: "2026-A-00502", licence: "Agrément imprimerie", cat: "A" as CategoryKey, entreprise: "PRINT CI", soumis: "Il y a 1j", attente: "1j 2h", risque: null, priority: false },
  { numero: "2026-B-00128", licence: "Licence débit de boissons Cat. 2", cat: "B" as CategoryKey, entreprise: "CHEZ FATOU", soumis: "Il y a 2j", attente: "2j 8h", risque: null, priority: false },
  { numero: "2026-C-00211", licence: "Agrément importateur cosmétiques", cat: "C-Risk" as CategoryKey, entreprise: "BEAUTÉ AFRIQUE", soumis: "Il y a 3j", attente: "3j 1h", risque: "Modéré", priority: false },
  { numero: "2026-D-00041", licence: "Licence pharmacie", cat: "D-Sys" as CategoryKey, entreprise: "OFFICINE LA GRÂCE", soumis: "Il y a 4j", attente: "4j 6h", risque: null, priority: true },
  { numero: "2026-D-00128", licence: "Licence pharmacie", cat: "D-Sys" as CategoryKey, entreprise: "AGROVALOR SARL", soumis: "Il y a 5j", attente: "5j 3h", risque: null, priority: false },
  { numero: "2026-C-00198", licence: "Licence transport public", cat: "C-Sys" as CategoryKey, entreprise: "TRANSPORT EXPRESS CI", soumis: "Il y a 7j", attente: "7j", risque: null, priority: false },
  { numero: "2026-C-00099", licence: "Licence clinique vétérinaire", cat: "C-Risk" as CategoryKey, entreprise: "DR. KONÉ VÉTÉRINAIRE", soumis: "Il y a 8j", attente: "8j 2h", risque: "Faible", priority: false },
];

export const ADMIN_KPIS = [
  { label: "Dossiers actifs", value: "1 284", delta: "+12%", trend: "up" as const, sub: "vs mois dernier" },
  { label: "Délai moyen (Cat. A)", value: "4,2 j", delta: "−0,8", trend: "up" as const, sub: "objectif < 5 j" },
  { label: "Taux d'approbation", value: "78%", delta: "+3 pts", trend: "up" as const, sub: "30 derniers jours" },
  { label: "Dossiers à instruire", value: "47", delta: "8 urgents", trend: "alert" as const, sub: "votre file FIFO" },
];

export const VOLUME_BY_CAT = [
  { cat: "A", new: 412, renew: 188, total: 600 },
  { cat: "B", new: 156, renew: 72, total: 228 },
  { cat: "C-Sys", new: 98, renew: 41, total: 139 },
  { cat: "C-Risk", new: 74, renew: 33, total: 107 },
  { cat: "D-Sys", new: 52, renew: 21, total: 73 },
  { cat: "D-Risk", new: 41, renew: 18, total: 59 },
];

export const MINISTRIES_LOAD = [
  { name: "Ministère de la Santé", inflight: 184, delai: "32j", satisfied: 81 },
  { name: "Ministère du Commerce", inflight: 312, delai: "18j", satisfied: 89 },
  { name: "Ministère des Transports", inflight: 142, delai: "28j", satisfied: 74 },
  { name: "Ministère de la Construction", inflight: 98, delai: "35j", satisfied: 71 },
  { name: "Ministère du Tourisme", inflight: 124, delai: "12j", satisfied: 92 },
  { name: "Ministère des Mines", inflight: 67, delai: "48j", satisfied: 68 },
];

export const REQUIRED_DOCS = [
  { id: "doc1", name: "Diplôme de docteur en pharmacie", required: true },
  { id: "doc2", name: "Attestation d'inscription à l'Ordre des pharmaciens", required: true },
  { id: "doc3", name: "Plan détaillé du local (échelle 1/50)", required: true },
  { id: "doc4", name: "Titre de propriété ou bail du local", required: true },
  { id: "doc5", name: "Certificat de salubrité du local", required: true },
  { id: "doc6", name: "Casier judiciaire (moins de 3 mois)", required: true },
  { id: "doc7", name: "Photo d'identité du pharmacien titulaire", required: true },
  { id: "doc8", name: "Liste du personnel et qualifications", required: false },
  { id: "doc9", name: "Engagement écrit de respect des horaires de garde", required: false },
];

export const WIZARD_STEPS = [
  { id: "company", label: "Entreprise", icon: "Building", description: "Vérifiez les informations de votre entreprise" },
  { id: "project", label: "Votre projet", icon: "Briefcase", description: "Détails de l'activité projetée" },
  { id: "form", label: "Formulaire spécifique", icon: "ClipboardList", description: "Champs propres à cette licence" },
  { id: "documents", label: "Pièces justificatives", icon: "Paperclip", description: "Téléversez les pièces requises" },
  { id: "review", label: "Vérification", icon: "Eye", description: "Relisez avant paiement" },
  { id: "payment", label: "Paiement", icon: "CreditCard", description: "250 000 XOF — Paysecurhb / Tresorpay" },
] as const;

export const WORKFLOW_D_SYS = [
  { id: "submit", label: "Soumission investisseur", role: "Investisseur", type: "start" },
  { id: "intake", label: "Réception & paiement", role: "Système", type: "auto" },
  { id: "form", label: "Revue de forme", role: "Instructeur", type: "task" },
  { id: "om", label: "Émission ordre de mission", role: "Instructeur", type: "task" },
  { id: "om-sign", label: "Signature ordre de mission", role: "Directeur", type: "task" },
  { id: "inspect", label: "Inspection terrain", role: "Inspecteur", type: "task" },
  { id: "report", label: "Rapport d'inspection", role: "Inspecteur", type: "task" },
  { id: "fond", label: "Revue de fond", role: "Instructeur", type: "task" },
  { id: "comm-plan", label: "Convocation commission", role: "Secrétaire", type: "task" },
  { id: "comm", label: "Délibération commission", role: "Membres", type: "task" },
  { id: "pv", label: "Établissement du PV", role: "Secrétaire", type: "task" },
  { id: "validate", label: "Validation hiérarchique", role: "Directeur", type: "task" },
  { id: "sign", label: "Signature finale", role: "DG / Ministre", type: "task" },
  { id: "deliver", label: "Délivrance & notification", role: "Système", type: "end" },
] as const;

export const ACTIVE_LICENCES = [
  { id: "ali-001", numero: "CEPICI-2024-B-04127", licenceLibelle: "Licence de débit de boissons (Cat. 2)", licenceId: "lic-bar", ministere: "Ministère du Commerce", category: "B" as CategoryKey, delivree: "2025-06-12", expire: "2026-06-12", daysLeft: 22, fees: 75000, signataire: "Mme N. Ouattara — Directrice du Commerce Intérieur", qrCode: "CEPICI-2024-B-04127-A7K9" },
  { id: "ali-002", numero: "CEPICI-2024-A-09812", licenceLibelle: "Autorisation d'ouverture d'un restaurant", licenceId: "lic-restau", ministere: "Ministère du Tourisme", category: "A" as CategoryKey, delivree: "2025-08-05", expire: "2026-08-05", daysLeft: 76, fees: 45000, signataire: "M. R. Touré — Directeur des Établissements Touristiques", qrCode: "CEPICI-2024-A-09812-M3X2" },
  { id: "ali-003", numero: "CEPICI-2023-D-00204", licenceLibelle: "Licence d'exploitation d'une pharmacie", licenceId: "lic-pharma", ministere: "Ministère de la Santé", category: "D-Sys" as CategoryKey, delivree: "2023-09-18", expire: "2026-09-18", daysLeft: 120, fees: 250000, signataire: "Pr. A. Sangaré — Directrice de la Pharmacie et du Médicament", qrCode: "CEPICI-2023-D-00204-P8R1" },
  { id: "ali-004", numero: "CEPICI-2024-C-01573", licenceLibelle: "Agrément importateur — produits cosmétiques", licenceId: "lic-import", ministere: "Direction du Commerce Extérieur", category: "C-Risk" as CategoryKey, delivree: "2024-11-22", expire: "2026-11-22", daysLeft: 184, fees: 180000, signataire: "M. B. Touré — Directeur du Commerce Extérieur", qrCode: "CEPICI-2024-C-01573-Q4N7" },
  { id: "ali-005", numero: "CEPICI-2024-A-08745", licenceLibelle: "Agrément imprimerie", licenceId: "lic-printer", ministere: "Ministère de la Communication", category: "A" as CategoryKey, delivree: "2024-04-09", expire: "2027-04-09", daysLeft: 322, fees: 30000, signataire: "M. D. Kouassi — Directeur de la Communication", qrCode: "CEPICI-2024-A-08745-T2L8" },
];

export const RENEWAL_HISTORY = [
  { numero: "REN-2024-B-04127", licence: "Licence de débit de boissons (Cat. 2)", date: "2024-06-10", status: "Approved" as StatusKey, validite: "2024 → 2025" },
  { numero: "REN-2023-B-04127", licence: "Licence de débit de boissons (Cat. 2)", date: "2023-05-28", status: "Approved" as StatusKey, validite: "2023 → 2024" },
];
