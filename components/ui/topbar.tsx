import type { ReactNode } from "react";
import { Icons, type IconComponent } from "@/components/icons";
import { Avatar } from "@/components/ui/avatar";

export function TopBar({
  user,
  notifications = 3,
  contextLabel,
  contextIcon: Icon,
}: {
  user: { name: string; role: string; color?: string };
  notifications?: number;
  contextLabel?: ReactNode;
  contextIcon?: IconComponent;
}) {
  return (
    <header className="h-16 bg-white border-b border-ink-200 flex items-center justify-between px-6 flex-shrink-0">
      <div className="flex items-center gap-3 text-sm text-ink-600">
        {Icon && <Icon size={16} className="text-ink-400" />}
        {contextLabel}
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="relative h-9 w-9 rounded-full hover:bg-ink-100 flex items-center justify-center text-ink-500"
        >
          <Icons.Bell size={18} />
          {notifications > 0 && (
            <span className="absolute top-1.5 right-1.5 h-4 min-w-[16px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-semibold flex items-center justify-center">
              {notifications}
            </span>
          )}
        </button>
        <button
          type="button"
          className="h-9 w-9 rounded-full hover:bg-ink-100 flex items-center justify-center text-ink-500"
        >
          <Icons.HelpCircle size={18} />
        </button>
        <div className="h-8 w-px bg-ink-200" />
        <div className="flex items-center gap-2.5 pr-1">
          <div className="text-right leading-tight">
            <div className="text-sm font-medium text-ink-800">{user.name}</div>
            <div className="text-[11px] text-ink-500">{user.role}</div>
          </div>
          <Avatar name={user.name} colorClass={user.color || "bg-brand-600"} />
        </div>
      </div>
    </header>
  );
}
