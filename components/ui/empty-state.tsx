import type { ReactNode } from "react";
import { Icons, type IconComponent } from "@/components/icons";

export function EmptyState({
  icon: Icon = Icons.Inbox,
  title,
  description,
  action,
}: {
  icon?: IconComponent;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-dashed border-ink-200 bg-white py-16 px-6 text-center">
      <div className="mx-auto h-14 w-14 rounded-full bg-ink-50 flex items-center justify-center text-ink-400 mb-4">
        <Icon size={24} />
      </div>
      <h3 className="font-semibold text-ink-800">{title}</h3>
      {description && (
        <p className="mt-1 text-sm text-ink-500 max-w-md mx-auto">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
