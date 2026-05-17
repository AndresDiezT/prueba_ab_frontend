import { describe, expect, it } from "vitest";
import { getPasswordChecks, signupMaxLength, validateSignup } from "@/features/auth/auth-validation";
import type { SignupValues } from "@/features/auth/types";

const validSignup: SignupValues = {
  firstName: "Andres",
  lastName: "Diez",
  email: "andres@example.com",
  password: "Password1!",
  confirmPassword: "Password1!",
};

describe("auth validation", () => {
  it("accepts a complete signup form", () => {
    expect(validateSignup(validSignup)).toEqual({});
  });

  it("checks password strength requirements", () => {
    expect(getPasswordChecks("password").map((check) => check.isValid)).toEqual([
      true,
      false,
      false,
      false,
    ]);
  });

  it("returns field errors for invalid signup values", () => {
    const errors = validateSignup({
      firstName: " ",
      lastName: "",
      email: "correo-invalido",
      password: "abc",
      confirmPassword: "abcd",
    });

    expect(errors).toEqual({
      firstName: "Ingresa tu nombre.",
      lastName: "Ingresa tu apellido.",
      email: "Ingresa un correo válido.",
      password: "La contraseña aún no cumple los requisitos.",
      confirmPassword: "Las contraseñas no coinciden.",
    });
  });

  it("enforces signup max lengths", () => {
    const errors = validateSignup({
      ...validSignup,
      email: `${"a".repeat(signupMaxLength.email)}@test.com`,
      password: "A".repeat(signupMaxLength.password + 1),
      confirmPassword: "A".repeat(signupMaxLength.password + 1),
    });

    expect(errors.email).toBe(`El correo debe tener máximo ${signupMaxLength.email} caracteres.`);
    expect(errors.password).toBe(
      `La contraseña debe tener máximo ${signupMaxLength.password} caracteres.`,
    );
  });
});
