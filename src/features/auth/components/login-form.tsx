import { Headset, Info, Loader2 } from "lucide-react";
import {
  AuthInput,
  FormError,
  IconTile,
  MotionField,
  OutlineButton,
  PasswordToggle,
  TextAction,
} from "@/features/auth/components/auth-controls";
import type { FormSubmitHandler } from "@/features/auth/types";

type LoginFormProps = {
  username: string;
  password: string;
  passwordVisible: boolean;
  isSubmitting: boolean;
  error: string | null;
  onUsernameChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onTogglePassword: () => void;
  onSubmit: FormSubmitHandler;
  onRecovery: () => void;
  onSignup: () => void;
  onInfo: () => void;
  onSupport: () => void;
};

export function LoginForm({
  username,
  password,
  passwordVisible,
  isSubmitting,
  error,
  onUsernameChange,
  onPasswordChange,
  onTogglePassword,
  onSubmit,
  onRecovery,
  onSignup,
  onInfo,
  onSupport,
}: LoginFormProps) {
  return (
    <form className="flex w-[min(100%,503px)] flex-col gap-6 md:gap-10" onSubmit={onSubmit}>
      <MotionField>
        <AuthInput
          id="login-username"
          label="USUARIO"
          value={username}
          onChange={onUsernameChange}
          autoComplete="username"
          placeholder="design@monitoringinnovation.com"
        />
      </MotionField>
      <MotionField delay={0.04}>
        <AuthInput
          id="login-password"
          label={"CONTRASE\u00d1A"}
          type={passwordVisible ? "text" : "password"}
          value={password}
          onChange={onPasswordChange}
          autoComplete="current-password"
          placeholder="***************"
          endAdornment={<PasswordToggle visible={passwordVisible} onClick={onTogglePassword} />}
        />
      </MotionField>

      {error ? <FormError>{error}</FormError> : null}

      <MotionField delay={0.08}>
        <div className="mt-0.5 flex justify-center md:-mt-2">
          <OutlineButton type="submit" disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {"Iniciar sesión"}
          </OutlineButton>
        </div>
      </MotionField>

      <MotionField delay={0.12}>
        <div className="mt-6 flex w-full flex-col items-center gap-4 md:mt-[38px] md:flex-row md:justify-between">
          <TextAction onClick={onRecovery}>
            {"Olvid\u00e9"} <strong className="font-extrabold">mi</strong> {"contraseña"}
          </TextAction>
          <TextAction onClick={onSignup}>Registrarse</TextAction>
        </div>
      </MotionField>

      <MotionField delay={0.16}>
        <div className="mt-[22px] flex justify-center gap-5 md:mt-[38px]">
          <IconTile label="Información" onClick={onInfo}>
            <Info aria-hidden />
          </IconTile>
          <IconTile label="Soporte" onClick={onSupport}>
            <Headset aria-hidden />
          </IconTile>
        </div>
      </MotionField>
    </form>
  );
}

