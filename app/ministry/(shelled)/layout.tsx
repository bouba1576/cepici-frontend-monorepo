import type { ReactNode } from "react";
import { MinistryShell } from "@/components/shells/ministry-shell";

export default function MinistryLayout({ children }: { children: ReactNode }) {
  return <MinistryShell>{children}</MinistryShell>;
}
