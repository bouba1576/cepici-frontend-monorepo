import type { ReactNode } from "react";
import { Icons } from "@/components/icons";

export function HelpChip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] text-brand-700 bg-brand-50 border border-brand-100 rounded-md px-2 py-0.5">
      <Icons.Info size={11} /> {children}
    </span>
  );
}
