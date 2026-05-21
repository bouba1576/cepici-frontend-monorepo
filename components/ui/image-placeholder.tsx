import { cx } from "@/lib/cx";

export function ImagePlaceholder({
  label,
  className = "",
  aspect = "16/10",
}: {
  label: string;
  className?: string;
  aspect?: string;
}) {
  return (
    <div
      className={cx(
        "ph-stripes rounded-lg border border-ink-200 flex items-center justify-center",
        className,
      )}
      style={{ aspectRatio: aspect }}
    >
      <span className="font-mono text-[10px] text-ink-500 uppercase tracking-wider bg-white/80 px-2 py-1 rounded">
        {label}
      </span>
    </div>
  );
}
