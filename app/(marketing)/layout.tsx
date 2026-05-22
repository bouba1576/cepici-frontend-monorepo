import type { ReactNode } from "react";
import {
  VitrineUtilityBar,
  VitrineHeader,
  VitrineFooter,
} from "@/components/marketing/vitrine-chrome";

export default function MarketingLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white">
      <VitrineUtilityBar />
      <VitrineHeader />
      {children}
      <VitrineFooter />
    </div>
  );
}
