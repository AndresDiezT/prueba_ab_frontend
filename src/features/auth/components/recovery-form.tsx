import {
  AuthInput,
  BackButton,
  MotionField,
  OutlineButton,
} from "@/features/auth/components/auth-controls";
import type { FormSubmitHandler } from "@/features/auth/types";

type RecoveryFormProps = {
  email: string;
  onEmailChange: (value: string) => void;
  onSubmit: FormSubmitHandler;
  onBack: () => void;
};

export function RecoveryForm({
  email,
  onEmailChange,
  onSubmit,
  onBack,
}: RecoveryFormProps) {
  return (
    <form
      className="flex min-h-[420px] w-[min(100%,503px)] flex-col md:min-h-[560px]"
      onSubmit={onSubmit}
    >
      <div className="flex flex-col gap-[22px] md:gap-[23px]">
        <MotionField>
          <p className="m-0 text-sm font-medium leading-[1.35] text-[var(--motion-gray)] md:text-lg">
            {"Digite el correo electrónico con el que se registró la cuenta:"}
          </p>
        </MotionField>
        <MotionField delay={0.04}>
          <AuthInput
            id="recovery-email"
            label="EMAIL"
            type="email"
            value={email}
            onChange={onEmailChange}
            autoComplete="email"
            placeholder="demo@gmail.com"
          />
        </MotionField>

        <MotionField delay={0.08}>
          <div className="mt-4 flex justify-center md:mt-6">
            <OutlineButton type="submit">Enviar correo</OutlineButton>
          </div>
        </MotionField>
      </div>

      <MotionField className="mt-auto pt-16 md:pt-0" delay={0.12}>
        <BackButton onClick={onBack} />
      </MotionField>
    </form>
  );
}
