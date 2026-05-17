"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getErrorMessage } from "@/lib/errors";
import {
  clearStoredToken,
  getStoredToken,
  storeToken,
  userFromToken,
} from "@/lib/token";
import { useToast } from "@/components/ui/toast";
import { login as loginRequest } from "@/features/auth/services/auth-service";
import type { AuthUser, LoginCredentials } from "@/features/auth/types";

type AuthContextValue = {
  user: AuthUser | null;
  token: string | null;
  isAdmin: boolean;
  isBootstrapping: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: (message?: string) => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const toast = useToast();
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isBootstrapping, setIsBootstrapping] = useState(true);

  const logout = useCallback(
    (message?: string) => {
      clearStoredToken();
      setToken(null);
      setUser(null);
      if (message) toast.info(message);
      router.replace("/login");
    },
    [router, toast],
  );

  useEffect(() => {
    // Espera al cliente para leer localStorage sin forzar diferencias entre SSR e hidratación.
    const timer = window.setTimeout(() => {
      const savedToken = getStoredToken();
      const savedUser = savedToken ? userFromToken(savedToken) : null;

      if (savedToken && savedUser) {
        setToken(savedToken);
        setUser(savedUser);
      } else {
        clearStoredToken();
      }

      setIsBootstrapping(false);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    // apiClient emite este evento cuando un token existente deja de ser válido.
    const onExpiredSession = () => {
      logout("Tu sesión expiró. Inicia sesión nuevamente.");
    };

    window.addEventListener("auth:session-expired", onExpiredSession);
    return () => window.removeEventListener("auth:session-expired", onExpiredSession);
  }, [logout]);

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      try {
        const nextToken = await loginRequest(credentials);
        const nextUser = userFromToken(nextToken);

        if (!nextUser) {
          throw new Error("La respuesta de autenticación no contiene un usuario válido.");
        }

        storeToken(nextToken);
        setToken(nextToken);
        setUser(nextUser);
        toast.success("Inicio de sesión exitoso.");
        router.replace("/dashboard");
      } catch (error) {
        toast.error(getErrorMessage(error));
        throw error;
      }
    },
    [router, toast],
  );

  useEffect(() => {
    if (!isBootstrapping && user && pathname === "/login") {
      router.replace("/dashboard");
    }
  }, [isBootstrapping, pathname, router, user]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isAdmin: user?.role === "admin",
      isBootstrapping,
      login,
      logout,
    }),
    [isBootstrapping, login, logout, token, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error("useAuth debe usarse dentro de AuthProvider.");
  }

  return value;
}
