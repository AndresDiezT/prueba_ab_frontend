"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { useToast } from "@/components/ui/toast";
import { useAuth } from "@/features/auth/auth-context";
import { AuthBrand } from "@/features/auth/components/auth-brand";
import { LoginForm } from "@/features/auth/components/login-form";
import { RecoveryForm } from "@/features/auth/components/recovery-form";
import { SignupForm } from "@/features/auth/components/signup-form";
import { registerViewer } from "@/features/auth/services/auth-service";
import type {
  AuthView,
  FormSubmitHandler,
  SignupFieldErrors,
  SignupValues,
} from "@/features/auth/types";
import { getErrorMessage } from "@/lib/errors";
import { validateSignup } from "@/features/auth/auth-validation";

type PasswordField = "login" | "signup" | "confirm";

const overlayGradients: Record<AuthView, string> = {
  login:
    "bg-[linear-gradient(180deg,rgba(217,217,217,0.38)_7%,rgba(1,190,219,0.18)_67%,rgba(226,128,190,0.2)_100%)]",
  recovery:
    "bg-[linear-gradient(180deg,rgba(217,217,217,0.72)_0%,rgba(255,255,255,0.34)_38%,rgba(1,190,219,0.72)_100%)]",
  signup:
    "bg-[linear-gradient(180deg,rgba(217,217,217,0.82)_0%,rgba(255,255,255,0.58)_46%,rgba(226,128,190,0.64)_100%)]",
};

const viewMeta: Record<AuthView, { overlayClass: string; softVeilClass: string; title: string }> = {
  login: {
    overlayClass: clsx(overlayGradients.login, "mix-blend-lighten opacity-45"),
    softVeilClass: "bg-white/20",
    title: "Iniciar sesión",
  },
  recovery: {
    overlayClass: overlayGradients.recovery,
    softVeilClass: "bg-white/10",
    title: "Recuperar contraseña",
  },
  signup: {
    overlayClass: overlayGradients.signup,
    softVeilClass: "bg-white/20",
    title: "Registrarse",
  },
};

const initialSignupValues: SignupValues = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const viewOrder: Record<AuthView, number> = {
  recovery: 0,
  login: 1,
  signup: 2,
};

const backgroundFilters: Record<AuthView, string> = {
  login: "brightness(1) contrast(1) saturate(1)",
  recovery: "brightness(1.05) contrast(0.8) saturate(0.9)",
  signup: "brightness(1.1) contrast(0.75) saturate(0.75)",
};

function getSignupErrorMessage(error: unknown) {
  return getErrorMessage(error).replace(/nombre de usuario/gi, "correo");
}

export function LoginPage() {
  const { login } = useAuth();
  const toast = useToast();
  const [view, setView] = useState<AuthView>("login");
  const [previousView, setPreviousView] = useState<AuthView>("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [recoveryEmail, setRecoveryEmail] = useState("");
  const [signupValues, setSignupValues] = useState<SignupValues>(initialSignupValues);
  const [signupErrors, setSignupErrors] = useState<SignupFieldErrors>({});
  const [visiblePasswords, setVisiblePasswords] = useState<Record<PasswordField, boolean>>({
    login: false,
    signup: false,
    confirm: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const activeView = viewMeta[view];
  const direction = Math.sign(viewOrder[view] - viewOrder[previousView]);

  function goTo(nextView: AuthView) {
    setError(null);
    setSignupErrors({});
    setPreviousView(view);
    setView(nextView);
  }

  function updateSignupField(field: keyof SignupValues, value: string) {
    setSignupValues((current) => ({ ...current, [field]: value }));
    setSignupErrors((current) => ({ ...current, [field]: undefined }));
  }

  function togglePassword(field: PasswordField) {
    setVisiblePasswords((current) => ({
      ...current,
      [field]: !current[field],
    }));
  }

  const handleLogin: FormSubmitHandler = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    setError(null);
    setIsSubmitting(true);
    try {
      await login({ username, password });
    } catch (loginError) {
      setError(getErrorMessage(loginError));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRecovery: FormSubmitHandler = (event) => {
    event.preventDefault();
    toast.info("Si el correo est\u00e1 registrado, recibir\u00e1s instrucciones para recuperar el acceso.");
    goTo("login");
  };

  const handleSignup: FormSubmitHandler = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    setError(null);
    const nextErrors = validateSignup(signupValues);

    if (Object.keys(nextErrors).length > 0) {
      setSignupErrors(nextErrors);
      setError("Revisa los campos marcados para continuar.");
      return;
    }

    setIsSubmitting(true);
    try {
      const username = signupValues.email.trim().toLowerCase();
      await registerViewer({ username, password: signupValues.password });
      toast.success("Registro exitoso. Entrando como viewer.");
      await login({ username, password: signupValues.password });
    } catch (signupError) {
      setError(getSignupErrorMessage(signupError));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative flex min-h-dvh w-full items-center justify-center overflow-y-auto bg-white px-4 pb-7 pt-[76px] font-sans md:min-h-screen md:px-6 md:py-11">
      <div
        className="fixed inset-0 z-0 bg-[url('/assets/fondo-pantalla.jpg')] bg-cover bg-center"
        style={{ filter: backgroundFilters[view], transition: "filter 520ms ease" }}
        aria-hidden
      />
      <AnimatePresence initial={false}>
        <motion.div
          key={`auth-background-${view}`}
          className="fixed inset-0 z-[1]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.48, ease: "easeOut" }}
          aria-hidden
        >
          <div className={clsx("absolute inset-0", activeView.overlayClass)} />
          <div className={clsx("absolute inset-0", activeView.softVeilClass)} />
        </motion.div>
      </AnimatePresence>

      <motion.div
        className="fixed left-[18px] top-[18px] z-[3] md:left-[34px] md:top-[23px]"
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Link
          className="block rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--motion-cyan)]"
          href="/"
          aria-label="Ir al inicio"
        >
          <Image src="/assets/Imagologo_motion.svg" alt="Motion" width={40} height={40} priority />
        </Link>
      </motion.div>

      <motion.section
        className="relative z-[2] flex w-[min(100%,640px)] flex-col items-center rounded-[20px] bg-white/90 px-6 pb-[34px] pt-[34px] shadow-[7.43046px_0_18.5762px_rgba(0,0,0,0.25)] md:min-h-[min(914px,calc(100vh-44px))] md:px-[69px] md:pb-[56px] md:pt-[52px]"
        aria-label={activeView.title}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <AuthBrand view={view} />

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={view}
            className="w-[min(100%,503px)]"
            initial={{ opacity: 0, x: direction >= 0 ? 26 : -26, filter: "blur(2px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: direction >= 0 ? -26 : 26, filter: "blur(2px)" }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            {view === "login" ? (
              <LoginForm
                username={username}
                password={password}
                passwordVisible={visiblePasswords.login}
                isSubmitting={isSubmitting}
                error={error}
                onUsernameChange={setUsername}
                onPasswordChange={setPassword}
                onTogglePassword={() => togglePassword("login")}
                onSubmit={handleLogin}
                onRecovery={() => goTo("recovery")}
                onSignup={() => goTo("signup")}
                onInfo={() => toast.info("Información disponible en la maqueta de la prueba.")}
                onSupport={() => toast.info("El canal de soporte no está habilitado en esta demo.")}
              />
            ) : null}

            {view === "recovery" ? (
              <RecoveryForm
                email={recoveryEmail}
                onEmailChange={setRecoveryEmail}
                onSubmit={handleRecovery}
                onBack={() => goTo("login")}
              />
            ) : null}

            {view === "signup" ? (
              <SignupForm
                values={signupValues}
                errors={signupErrors}
                error={error}
                isSubmitting={isSubmitting}
                passwordVisible={visiblePasswords.signup}
                confirmVisible={visiblePasswords.confirm}
                onChange={updateSignupField}
                onTogglePassword={() => togglePassword("signup")}
                onToggleConfirm={() => togglePassword("confirm")}
                onSubmit={handleSignup}
                onBack={() => goTo("login")}
                onLegalInfo={() => toast.info("Documento informativo no habilitado en esta demo.")}
              />
            ) : null}
          </motion.div>
        </AnimatePresence>
      </motion.section>
    </main>
  );
}
