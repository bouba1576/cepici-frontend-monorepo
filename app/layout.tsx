import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { TweaksProvider } from "@/components/tweaks-provider";
import { PortalSwitcherFab } from "@/components/portal-switcher-fab";
import { TweaksPanel } from "@/components/tweaks-panel";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "e.Licences — Agréments & Permis d'affaires",
  description:
    "Plateforme numérique de gestion des agréments et permis d'affaires — CEPICI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${jetbrains.variable}`}>
      <body>
        <TweaksProvider>
          {children}
          <TweaksPanel />
          <PortalSwitcherFab />
        </TweaksProvider>
      </body>
    </html>
  );
}
