import { Check, Plus } from "lucide-react";
import clsx from "clsx";
import {
  AuthInput,
  BackButton,
  FormError,
  InlineLinkButton,
  MotionField,
  OutlineButton,
  PasswordToggle,
} from "@/features/auth/components/auth-controls";
import { getPasswordChecks, signupMaxLength } from "@/features/auth/auth-validation";
import type {
  FormSubmitHandler,
  SignupFieldErrors,
  SignupValues,
} from "@/features/auth/types";

type SignupFormProps = {
  values: SignupValues;
  errors: SignupFieldErrors;
  error: string | null;
  isSubmitting: boolean;
  passwordVisible: boolean;
  confirmVisible: boolean;
  onChange: (field: keyof SignupValues, value: string) => void;
  onTogglePassword: () => void;
  onToggleConfirm: () => void;
  onSubmit: FormSubmitHandler;
  onBack: () => void;
  onLegalInfo: () => void;
};

export function SignupForm({
  values,
  errors,
  error,
  isSubmitting,
  passwordVisible,
  confirmVisible,
  onChange,
  onTogglePassword,
  onToggleConfirm,
  onSubmit,
  onBack,
  onLegalInfo,
}: SignupFormProps) {
  const passwordChecks = getPasswordChecks(values.password);
  const showPasswordChecks = values.password.length > 0;

  return (
    <form className="flex w-[min(100%,503px)] flex-col gap-5 md:gap-10" onSubmit={onSubmit}>
      <MotionField>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,211px)_30px_minmax(0,211px)] md:items-end md:justify-center md:gap-5">
          <AuthInput
            id="signup-first-name"
            label="NOMBRE"
            value={values.firstName}
            onChange={(value) => onChange("firstName", value)}
            autoComplete="given-name"
            placeholder="NOMBRE"
            error={errors.firstName}
          />
          <div
            className="-my-1 flex h-7 items-center justify-center text-[var(--motion-gray)] md:my-0 md:h-[41px]"
            aria-hidden
          >
            <Plus className="h-7 w-7 md:h-[36px] md:w-[36px]" />
          </div>
          <AuthInput
            id="signup-last-name"
            label="APELLIDO"
            value={values.lastName}
            onChange={(value) => onChange("lastName", value)}
            autoComplete="family-name"
            placeholder="APELLIDO"
            error={errors.lastName}
          />
        </div>
      </MotionField>

      <MotionField delay={0.04}>
        <AuthInput
          id="signup-email"
          label="CORREO"
          type="email"
          value={values.email}
          onChange={(value) => onChange("email", value)}
          autoComplete="email"
          placeholder="design@monitoringinnovation.com"
          error={errors.email}
          maxLength={signupMaxLength.email}
          showCount
        />
      </MotionField>

      <MotionField delay={0.08}>
        <AuthInput
          id="signup-password"
          label={"CONTRASE\u00d1A"}
          type={passwordVisible ? "text" : "password"}
          value={values.password}
          onChange={(value) => onChange("password", value)}
          autoComplete="new-password"
          placeholder="***************"
          endAdornment={<PasswordToggle visible={passwordVisible} onClick={onTogglePassword} />}
          error={errors.password}
          maxLength={signupMaxLength.password}
          showCount
        />
      </MotionField>

      {showPasswordChecks ? (
        <MotionField delay={0.1}>
          <PasswordChecklist checks={passwordChecks} />
        </MotionField>
      ) : null}

      <MotionField delay={0.12}>
        <AuthInput
          id="signup-confirm-password"
          label={"CONFIRMAR CONTRASE\u00d1A"}
          type={confirmVisible ? "text" : "password"}
          value={values.confirmPassword}
          onChange={(value) => onChange("confirmPassword", value)}
          autoComplete="new-password"
          placeholder="***************"
          endAdornment={<PasswordToggle visible={confirmVisible} onClick={onToggleConfirm} />}
          error={errors.confirmPassword}
          maxLength={signupMaxLength.password}
          showCount
        />
      </MotionField>

      <MotionField delay={0.16}>
        <p className="mx-auto mt-1 max-w-[409px] text-center text-xs font-medium leading-[1.35] text-black md:mt-2 md:text-[13px]">
          {"Al hacer clic en crear cuenta, acepta los t\u00e9rminos de las "}
          <InlineLinkButton onClick={onLegalInfo}>
            {"pol\u00edticas de privacidad"}
          </InlineLinkButton>
          {" y "}
          <InlineLinkButton onClick={onLegalInfo}>
            {"t\u00e9rminos del servicio"}
          </InlineLinkButton>
          .
        </p>
      </MotionField>

      {error ? <FormError>{error}</FormError> : null}

      <MotionField delay={0.2}>
        <div className="mt-1 flex w-full flex-col-reverse items-center justify-center gap-4 md:mt-2 md:flex-row md:justify-start md:gap-[31px]">
          <BackButton onClick={onBack} />
          <OutlineButton type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Registrando..." : "Registrar"}
          </OutlineButton>
        </div>
      </MotionField>
    </form>
  );
}

function PasswordChecklist({
  checks,
}: {
  checks: Array<{ label: string; isValid: boolean }>;
}) {
  return (
    <ul className="-mt-3 grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] font-semibold md:-mt-4 md:text-xs">
      {checks.map((check) => (
        <li
          key={check.label}
          className={clsx(
            "flex items-center gap-1.5",
            check.isValid ? "text-[var(--motion-cyan)]" : "text-slate-400",
          )}
        >
          <span
            className={clsx(
              "grid h-3.5 w-3.5 place-items-center rounded-full border",
              check.isValid
                ? "border-[var(--motion-cyan)] bg-cyan-50"
                : "border-slate-300 bg-white",
            )}
            aria-hidden
          >
            {check.isValid ? <Check className="h-2.5 w-2.5" /> : null}
          </span>
          {check.label}
        </li>
      ))}
    </ul>
  );
}
