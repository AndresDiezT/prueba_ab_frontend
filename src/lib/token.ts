import type { AuthUser } from "@/features/auth/types";

const TOKEN_KEY = "motion_access_token";

type JwtPayload = {
  sub?: string;
  username?: string;
  role?: AuthUser["role"];
  exp?: number;
};

export function getStoredToken() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function storeToken(token: string) {
  window.localStorage.setItem(TOKEN_KEY, token);
}

export function clearStoredToken() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(TOKEN_KEY);
}

export function decodeToken(token: string): JwtPayload | null {
  try {
    const payload = token.split(".")[1];
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const decoded = window.atob(normalized);
    return JSON.parse(decoded) as JwtPayload;
  } catch {
    return null;
  }
}

export function isTokenExpired(token: string) {
  const payload = decodeToken(token);
  if (!payload?.exp) return true;
  return payload.exp * 1000 <= Date.now();
}

export function userFromToken(token: string): AuthUser | null {
  const payload = decodeToken(token);
  if (!payload?.sub || !payload.role || isTokenExpired(token)) return null;
  const username = payload.username ?? payload.sub;

  return {
    username,
    role: payload.role,
  };
}
