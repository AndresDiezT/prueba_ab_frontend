import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { DeleteVehicleModal } from "@/features/vehicles/components/delete-vehicle-modal";
import type { Vehicle } from "@/features/vehicles/types";

const vehicle: Vehicle = {
  id: 1,
  brand: "Mazda",
  arrival_location: "Chapinero",
  applicant_name: "David Sandoval",
  created_at: "2026-01-01T00:00:00Z",
  updated_at: "2026-01-01T00:00:00Z",
};

describe("DeleteVehicleModal", () => {
  it("renders vehicle information and calls the close handler", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <DeleteVehicleModal
        vehicle={vehicle}
        isDeleting={false}
        onConfirm={vi.fn()}
        onClose={onClose}
      />,
    );

    expect(screen.getByRole("dialog", { name: "Eliminar vehículo" })).toBeInTheDocument();
    expect(screen.getByText("Mazda")).toBeInTheDocument();
    expect(screen.getByText("David Sandoval")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Cancelar" }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("disables actions while deleting", () => {
    render(
      <DeleteVehicleModal
        vehicle={vehicle}
        isDeleting
        onConfirm={vi.fn()}
        onClose={vi.fn()}
      />,
    );

    expect(screen.getByRole("button", { name: "Cancelar" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Eliminar" })).toBeDisabled();
  });
});
