import type { ReactNode } from "react";
import { InvestorShell } from "@/components/shells/investor-shell";

export default function InvestorLayout({ children }: { children: ReactNode }) {
  return <InvestorShell>{children}</InvestorShell>;
}
