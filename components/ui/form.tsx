import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { cx } from "@/lib/cx";
import { Icons } from "@/components/icons";

export function Field({
  label,
  required,
  hint,
  error,
  children,
  className = "",
}: {
  label: ReactNode;
  required?: boolean;
  hint?: ReactNode;
  error?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={cx("block", className)}>
      <div className="text-[13px] font-medium text-ink-700 mb-1.5 flex items-center gap-1">
        {label}
        {required && <span className="text-rose-500">*</span>}
      </div>
      {children}
      {hint && !error && (
        <div className="mt-1 text-[12px] text-ink-500">{hint}</div>
      )}
      {error && (
        <div className="mt-1 text-[12px] text-rose-600 flex items-center gap-1">
          <Icons.AlertTriangle size={12} />
          {error}
        </div>
      )}
    </label>
  );
}

export function Input({
  className = "",
  ...rest
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cx(
        "w-full h-10 px-3 bg-white border border-ink-200 rounded-md text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition",
        className,
      )}
      {...rest}
    />
  );
}

export function Textarea({
  className = "",
  rows = 3,
  ...rest
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      rows={rows}
      className={cx(
        "w-full px-3 py-2 bg-white border border-ink-200 rounded-md text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition",
        className,
      )}
      {...rest}
    />
  );
}

export function Select({
  className = "",
  children,
  ...rest
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select
        className={cx(
          "w-full h-10 pl-3 pr-9 bg-white border border-ink-200 rounded-md text-sm text-ink-900 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 appearance-none transition",
          className,
        )}
        {...rest}
      >
        {children}
      </select>
      <Icons.ChevronDown
        size={14}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 pointer-events-none"
      />
    </div>
  );
}
