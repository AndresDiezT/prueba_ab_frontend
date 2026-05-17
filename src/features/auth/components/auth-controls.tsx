import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

type AuthInputProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  endAdornment?: ReactNode;
  error?: string;
  maxLength?: number;
  showCount?: boolean;
};

export function AuthInput({
  id,
  label,
  value,
  onChange,
  type = "text",
  autoComplete,
  placeholder,
  endAdornment,
  error,
  maxLength,
  showCount = false,
}: AuthInputProps) {
  return (
    <label
      className="flex w-full flex-col gap-1 text-sm font-medium leading-tight text-[var(--motion-blue)] md:text-lg"
      htmlFor={id}
    >
      <span>{label}</span>
      <span className="flex h-10 w-full items-center rounded-full border border-[#a8a8a8] bg-white transition focus-within:border-[var(--motion-cyan)] focus-within:shadow-[0_0_0_3px_rgba(64,206,228,0.16)] data-[invalid=true]:border-[var(--motion-magenta)] md:h-[41px]" data-invalid={Boolean(error)}>
        <input
          className="h-full min-w-0 flex-1 bg-transparent px-[18px] font-inherit text-[var(--motion-cyan)] outline-none placeholder:text-[rgba(64,206,228,0.5)] md:px-6"
          id={id}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          autoComplete={autoComplete}
          placeholder={placeholder}
          maxLength={maxLength}
          required
        />
        {endAdornment ? <span className="flex h-full items-center pr-3">{endAdornment}</span> : null}
      </span>
      {error || (showCount && maxLength) ? (
        <span className="flex items-center justify-between gap-2">
          {error ? (
            <span className="text-xs font-semibold text-[var(--motion-magenta)]">{error}</span>
          ) : (
            <span aria-hidden />
          )}
          {showCount && maxLength ? (
            <span className="shrink-0 text-[10px] font-semibold text-[#a8a8a8] md:text-xs">
              {value.length}/{maxLength}
            </span>
          ) : null}
        </span>
      ) : null}
    </label>
  );
}

export function MotionField({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export function OutlineButton({
  children,
  type = "button",
  disabled,
}: {
  children: ReactNode;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  return (
    <button
      className="inline-flex h-[41px] min-w-[163px] cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-[var(--motion-cyan)] bg-white px-[18px] font-sans text-[15px] font-semibold leading-none text-[var(--motion-cyan)] shadow-[0_3px_3px_rgba(0,0,0,0.15)] transition hover:bg-[var(--motion-cyan)] hover:text-white disabled:cursor-not-allowed disabled:opacity-65 md:text-lg"
      type={type}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export function TextAction({
  children,
  onClick,
}: {
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      className="cursor-pointer border-0 bg-transparent p-0 font-sans text-[15px] font-semibold leading-tight text-[var(--motion-magenta)] md:text-lg"
      type="button"
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      className="inline-flex h-[41px] min-w-[125px] cursor-pointer items-center justify-center gap-2 rounded-[20px] border-0 bg-[var(--motion-magenta)] px-[18px] font-sans text-[15px] font-semibold leading-none text-white shadow-[-2px_2px_2px_rgba(0,0,0,0.25)] md:text-lg"
      type="button"
      onClick={onClick}
    >
      <ArrowLeft className="h-[17px] w-[17px]" aria-hidden />
      Volver
    </button>
  );
}

export function PasswordToggle({
  visible,
  onClick,
}: {
  visible: boolean;
  onClick: () => void;
}) {
  const Icon = visible ? EyeOff : Eye;

  return (
    <button
      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-[var(--motion-gray)]"
      type="button"
      aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
      onClick={onClick}
    >
      <Icon className="h-[22px] w-[22px]" aria-hidden />
    </button>
  );
}

export function IconTile({
  label,
  children,
  onClick,
}: {
  label: string;
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      className="inline-flex h-[62px] w-[62px] cursor-pointer items-center justify-center rounded-2xl border-0 bg-white text-[var(--motion-cyan)] shadow-[0_0_21px_rgba(140,140,140,0.5)] transition hover:-translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--motion-cyan)] md:h-[69px] md:w-[68px] [&_svg]:h-[30px] [&_svg]:w-[30px] md:[&_svg]:h-8 md:[&_svg]:w-8"
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export function InlineLinkButton({
  children,
  onClick,
}: {
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      className="cursor-pointer border-0 bg-transparent p-0 font-semibold text-[var(--motion-cyan)] underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--motion-cyan)]"
      type="button"
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export function FormError({ children }: { children: ReactNode }) {
  return (
    <p className="-mb-1 -mt-2 text-center text-[13px] font-semibold text-[var(--motion-magenta)]">
      {children}
    </p>
  );
}
