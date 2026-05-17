import axios from "axios";
import { describe, expect, it } from "vitest";
import { getErrorMessage } from "@/lib/errors";

describe("getErrorMessage", () => {
  it("normalizes backend max-length validation messages", () => {
    const error = new axios.AxiosError(
      "Request failed",
      "400",
      undefined,
      undefined,
      {
        data: {
          errors: [
            "body.brand: String should have at most 80 characters.",
            "body.arrival_location: String should have at most 120 characters.",
          ],
        },
        status: 400,
        statusText: "Bad Request",
        headers: {},
        config: { headers: {} },
      },
    );

    expect(getErrorMessage(error)).toBe(
      "Marca debe tener máximo 80 caracteres. Sucursal debe tener máximo 120 caracteres.",
    );
  });

  it("uses a readable fallback for unknown errors", () => {
    expect(getErrorMessage(null)).toBe("Ocurrió un error inesperado.");
  });
});
