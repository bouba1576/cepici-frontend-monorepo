"use client";

import { useState } from "react";
import { MY_DOSSIERS } from "@/lib/mock-data";
import { DossiersList } from "@/components/public/dossiers-list";
import { PageHeader } from "@/components/ui";

export default function MyDossiersPage() {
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
    <div>
      <PageHeader
        title="Mes dossiers"
        subtitle="Tous vos dossiers d'agréments et permis d'affaires"
      />
      <DossiersList
        filtered={filtered}
        filter={filter}
        setFilter={setFilter}
        fullPage
      />
    </div>
  );
}
