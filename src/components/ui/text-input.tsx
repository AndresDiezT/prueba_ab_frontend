import { InputHTMLAttributes } from "react";
import { clsx } from "clsx";
import type { LucideIcon } from "lucide-react";

type TextInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  icon?: LucideIcon;
  error?: string;
};

export function TextInput({
  label,
  icon: Icon,
  error,
  className,
  id,
  ...props
}: TextInputProps) {
  const inputId = id ?? props.name ?? label;

  return (
    <label className="block" htmlFor={inputId}>
      <span className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </span>
      <span
        className={clsx(
          "flex h-11 items-center gap-3 rounded-lg border bg-white px-3 transition focus-within:border-[var(--motion-cyan)] focus-within:ring-4 focus-within:ring-cyan-100",
          error ? "border-pink-300" : "border-slate-200",
          className,
        )}
      >
        {Icon ? <Icon className="h-4 w-4 text-slate-400" /> : null}
        <input
          id={inputId}
          className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          {...props}
        />
      </span>
      {error ? <span className="mt-1 block text-xs text-pink-700">{error}</span> : null}
    </label>
  );
}
