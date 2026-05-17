import { afterEach, describe, expect, it, vi } from "vitest";
import {
  clearStoredToken,
  decodeToken,
  getStoredToken,
  isTokenExpired,
  storeToken,
  userFromToken,
} from "@/lib/token";

function makeToken(payload: Record<string, unknown>) {
  const encodedPayload = window
    .btoa(JSON.stringify(payload))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

  return `header.${encodedPayload}.signature`;
}

describe("token helpers", () => {
  afterEach(() => {
    window.localStorage.clear();
    vi.useRealTimers();
  });

  it("stores, reads and clears the access token", () => {
    storeToken("token-123");

    expect(getStoredToken()).toBe("token-123");

    clearStoredToken();

    expect(getStoredToken()).toBeNull();
  });

  it("decodes a valid jwt payload", () => {
    const token = makeToken({ sub: "admin@test.com", role: "admin" });

    expect(decodeToken(token)).toEqual({ sub: "admin@test.com", role: "admin" });
  });

  it("returns null when the token is malformed", () => {
    expect(decodeToken("invalid-token")).toBeNull();
  });

  it("builds the authenticated user when the token is still valid", () => {
    vi.setSystemTime(new Date("2026-01-01T00:00:00Z"));
    const token = makeToken({
      sub: "admin@test.com",
      username: "Admin User",
      role: "admin",
      exp: Date.parse("2026-01-01T01:00:00Z") / 1000,
    });

    expect(userFromToken(token)).toEqual({
      username: "Admin User",
      role: "admin",
    });
  });

  it("treats expired tokens as invalid", () => {
    vi.setSystemTime(new Date("2026-01-01T02:00:00Z"));
    const token = makeToken({
      sub: "viewer@test.com",
      role: "viewer",
      exp: Date.parse("2026-01-01T01:00:00Z") / 1000,
    });

    expect(isTokenExpired(token)).toBe(true);
    expect(userFromToken(token)).toBeNull();
  });
});
