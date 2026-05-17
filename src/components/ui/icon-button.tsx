import { ButtonHTMLAttributes } from "react";
import { clsx } from "clsx";
import type { LucideIcon } from "lucide-react";

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: LucideIcon;
  label: string;
  tone?: "neutral" | "danger" | "brand";
};

const tones = {
  neutral: "text-slate-500 hover:bg-slate-100 hover:text-slate-900",
  danger: "text-pink-700 hover:bg-pink-50 hover:text-pink-900",
  brand: "text-[var(--motion-blue)] hover:bg-blue-50",
};

export function IconButton({
  icon: Icon,
  label,
  tone = "neutral",
  className,
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <button
      aria-label={label}
      title={label}
      type={type}
      className={clsx(
        "grid h-9 w-9 place-items-center rounded-lg transition disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer",
        tones[tone],
        className,
      )}
      {...props}
    >
      <Icon className="h-4 w-4" />
    </button>
  );
}
