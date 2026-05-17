import type { SignupFieldErrors, SignupValues } from "@/features/auth/types";

export const signupMaxLength = {
  email: 80,
  password: 128,
};

export function getPasswordChecks(password: string) {
  return [
    { label: "8 caracteres", isValid: password.length >= 8 },
    { label: "Una mayúscula", isValid: /[A-Z]/.test(password) },
    { label: "Un número", isValid: /\d/.test(password) },
    { label: "Un símbolo", isValid: /[^A-Za-z0-9]/.test(password) },
  ];
}

export function validateSignup(values: SignupValues): SignupFieldErrors {
  const errors: SignupFieldErrors = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordChecks = getPasswordChecks(values.password);

  if (!values.firstName.trim()) errors.firstName = "Ingresa tu nombre.";
  if (!values.lastName.trim()) errors.lastName = "Ingresa tu apellido.";
  if (!emailPattern.test(values.email.trim())) {
    errors.email = "Ingresa un correo válido.";
  }
  if (values.email.trim().length > signupMaxLength.email) {
    errors.email = `El correo debe tener máximo ${signupMaxLength.email} caracteres.`;
  }
  if (!passwordChecks.every((check) => check.isValid)) {
    errors.password = "La contraseña aún no cumple los requisitos.";
  }
  if (values.password.length > signupMaxLength.password) {
    errors.password = `La contraseña debe tener máximo ${signupMaxLength.password} caracteres.`;
  }
  if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Las contraseñas no coinciden.";
  }

  return errors;
}
