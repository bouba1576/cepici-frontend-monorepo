import { cx } from "@/lib/cx";

export function BrandMark({
  inverted = false,
  compact = false,
  size = "md",
}: {
  inverted?: boolean;
  compact?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const h: Record<string, string> = { sm: "h-7", md: "h-9", lg: "h-12" };
  if (inverted) {
    return (
      <div className="flex items-center gap-2.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/logo-mark.png" alt="" className={cx(h[size], "w-auto")} />
        {!compact && (
          <div className="leading-tight">
            <div className="font-bold text-[17px] tracking-tight text-white">
              e<span className="text-brand-300">.</span>Licences
            </div>
            <div className="text-[9px] font-semibold tracking-[0.18em] uppercase text-accent-300 mt-0.5">
              Agréments &amp; Permis d&apos;affaires
            </div>
          </div>
        )}
      </div>
    );
  }
  return (
    <div className="flex items-center gap-2.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/logo.png"
        alt="eLicences — Agréments et Permis d'affaires"
        className={cx(h[size], "w-auto")}
      />
    </div>
  );
}
