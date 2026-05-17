import type { ComponentProps } from "react";

export type UserRole = "admin" | "viewer";

export type AuthUser = {
  username: string;
  role: UserRole;
};

export type LoginCredentials = {
  username: string;
  password: string;
};

export type RegisterViewerPayload = {
  username: string;
  password: string;
};

export type TokenResponse = {
  access_token: string;
  token_type: string;
};

export type AuthView = "login" | "recovery" | "signup";

export type SignupValues = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type FormSubmitHandler = NonNullable<ComponentProps<"form">["onSubmit"]>;

export type SignupFieldErrors = Partial<Record<keyof SignupValues, string>>;
