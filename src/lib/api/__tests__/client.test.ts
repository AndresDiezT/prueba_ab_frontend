import axios from "axios";
import { afterEach, describe, expect, it, vi } from "vitest";
import { apiClient } from "@/lib/api/client";
import { clearStoredToken, storeToken } from "@/lib/token";

describe("apiClient", () => {
  afterEach(() => {
    clearStoredToken();
    vi.restoreAllMocks();
  });

  it("attaches the stored token to authenticated requests", async () => {
    storeToken("access-token");

    const response = await apiClient.get("/vehicles", {
      adapter: async (config) => ({
        data: null,
        status: 200,
        statusText: "OK",
        headers: {},
        config,
      }),
    });

    expect(response.config.headers.Authorization).toBe("Bearer access-token");
  });

  it("clears session and emits an event when an authenticated request receives 401", async () => {
    storeToken("expired-token");
    const listener = vi.fn();
    window.addEventListener("auth:session-expired", listener);

    await expect(
      apiClient.get("/vehicles", {
        adapter: async (config) => {
          throw new axios.AxiosError("Unauthorized", "401", config, undefined, {
            data: { message: "Unauthorized" },
            status: 401,
            statusText: "Unauthorized",
            headers: {},
            config,
          });
        },
      }),
    ).rejects.toThrow("Unauthorized");

    expect(window.localStorage.getItem("motion_access_token")).toBeNull();
    expect(listener).toHaveBeenCalledTimes(1);

    window.removeEventListener("auth:session-expired", listener);
  });

  it("does not emit session-expired for a 401 before login", async () => {
    const listener = vi.fn();
    window.addEventListener("auth:session-expired", listener);

    await expect(
      apiClient.get("/auth/login", {
        adapter: async (config) => {
          throw new axios.AxiosError("Invalid credentials", "401", config, undefined, {
            data: { message: "Invalid credentials" },
            status: 401,
            statusText: "Unauthorized",
            headers: {},
            config,
          });
        },
      }),
    ).rejects.toThrow("Invalid credentials");

    expect(listener).not.toHaveBeenCalled();

    window.removeEventListener("auth:session-expired", listener);
  });
});
