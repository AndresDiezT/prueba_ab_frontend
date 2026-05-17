import axios from "axios";
import { API_BASE_URL } from "@/lib/config";
import { clearStoredToken, getStoredToken } from "@/lib/token";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Accept: "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Solo notificamos expiración si ya había sesión; un login fallido también puede responder 401.
    const hadSession = Boolean(getStoredToken());

    if (error.response?.status === 401 && hadSession && typeof window !== "undefined") {
      clearStoredToken();
      window.dispatchEvent(new Event("auth:session-expired"));
    }

    return Promise.reject(error);
  },
);
