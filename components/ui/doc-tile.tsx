import { cx } from "@/lib/cx";
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";

export function DocTile({
  name,
  size,
  status = "uploaded",
  required,
  onRemove,
}: {
  name: string;
  size?: string;
  status?: "uploaded" | "missing" | "error";
  required?: boolean;
  onRemove?: () => void;
}) {
  return (
    <div
      className={cx(
        "flex items-center gap-3 rounded-lg border px-3 py-2.5",
        status === "uploaded"
          ? "border-ink-200 bg-white"
          : status === "missing"
            ? "border-amber-200 bg-amber-50"
            : "border-rose-200 bg-rose-50",
      )}
    >
      <div
        className={cx(
          "h-9 w-9 rounded-md flex items-center justify-center flex-shrink-0",
          status === "uploaded"
            ? "bg-brand-50 text-brand-600"
            : status === "missing"
              ? "bg-amber-100 text-amber-700"
              : "bg-rose-100 text-rose-600",
        )}
      >
        {status === "uploaded" ? (
          <Icons.FileText size={16} />
        ) : (
          <Icons.AlertTriangle size={16} />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <div className="text-sm font-medium text-ink-800 truncate">{name}</div>
          {required && <span className="text-rose-500 text-xs">*</span>}
        </div>
        <div className="text-[11px] text-ink-500">
          {status === "uploaded"
            ? size
            : status === "missing"
              ? "À téléverser"
              : "Erreur — fichier rejeté"}
        </div>
      </div>
      {status === "uploaded" ? (
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="h-7 w-7 rounded-md hover:bg-ink-100 flex items-center justify-center text-ink-500"
          >
            <Icons.Eye size={14} />
          </button>
          <button
            type="button"
            onClick={onRemove}
            className="h-7 w-7 rounded-md hover:bg-rose-100 hover:text-rose-600 flex items-center justify-center text-ink-500"
          >
            <Icons.X size={14} />
          </button>
        </div>
      ) : (
        <Button size="xs" variant="soft" icon={Icons.Upload}>
          Téléverser
        </Button>
      )}
    </div>
  );
}
