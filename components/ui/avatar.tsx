import { cx } from "@/lib/cx";

export function Avatar({
  name = "",
  role = "",
  size = "md",
  colorClass = "bg-brand-600",
}: {
  name?: string;
  role?: string;
  size?: "sm" | "md" | "lg";
  colorClass?: string;
}) {
  const initials =
    name
      .split(" ")
      .map((s) => s[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase() || "?";
  const sz: Record<string, string> = {
    sm: "h-7 w-7 text-[11px]",
    md: "h-9 w-9 text-xs",
    lg: "h-11 w-11 text-sm",
  };
  return (
    <div
      className={cx(
        "inline-flex items-center justify-center rounded-full text-white font-semibold",
        sz[size],
        colorClass,
      )}
      title={role}
    >
      {initials}
    </div>
  );
}
