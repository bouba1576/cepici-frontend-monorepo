import { Fragment, type ReactNode } from "react";
import { Icons } from "@/components/icons";

export type Crumb = { label: string; onClick?: () => void; href?: string };

export function PageHeader({
  title,
  subtitle,
  breadcrumb = [],
  actions,
  eyebrow,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  breadcrumb?: Crumb[];
  actions?: ReactNode;
  eyebrow?: ReactNode;
}) {
  return (
    <div className="mb-6">
      {breadcrumb.length > 0 && (
        <nav className="flex items-center gap-1.5 text-xs text-ink-500 mb-2">
          {breadcrumb.map((b, i) => (
            <Fragment key={i}>
              {i > 0 && <Icons.ChevronRight size={12} className="text-ink-300" />}
              {b.onClick ? (
                <button
                  onClick={b.onClick}
                  className="hover:text-brand-600"
                  type="button"
                >
                  {b.label}
                </button>
              ) : (
                <span
                  className={
                    i === breadcrumb.length - 1 ? "text-ink-700 font-medium" : ""
                  }
                >
                  {b.label}
                </span>
              )}
            </Fragment>
          ))}
        </nav>
      )}
      <div className="flex items-start justify-between gap-4">
        <div>
          {eyebrow && (
            <div className="text-[11px] uppercase tracking-widest text-brand-600 font-semibold mb-1">
              {eyebrow}
            </div>
          )}
          <h1 className="text-2xl font-semibold text-ink-900 tracking-tight">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-ink-500">{subtitle}</p>}
        </div>
        {actions && (
          <div className="flex items-center gap-2 flex-shrink-0">{actions}</div>
        )}
      </div>
    </div>
  );
}
