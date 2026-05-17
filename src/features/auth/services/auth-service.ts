import { apiClient } from "@/lib/api/client";
import type { ApiResponse } from "@/features/shared/types";
import type {
  LoginCredentials,
  RegisterViewerPayload,
  TokenResponse,
} from "@/features/auth/types";

export async function login(credentials: LoginCredentials) {
  const formData = new URLSearchParams();
  formData.set("username", credentials.username);
  formData.set("password", credentials.password);

  const { data } = await apiClient.post<ApiResponse<TokenResponse>>(
    "/auth/login",
    formData,
    {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    },
  );

  if (!data.data?.access_token) {
    throw new Error(data.message || "No fue posible iniciar sesión.");
  }

  return data.data.access_token;
}

export async function registerViewer(payload: RegisterViewerPayload) {
  const { data } = await apiClient.post<ApiResponse<unknown>>("/auth/register", payload);

  if (!data.success) {
    throw new Error(data.message || "No fue posible registrar el usuario.");
  }
}
