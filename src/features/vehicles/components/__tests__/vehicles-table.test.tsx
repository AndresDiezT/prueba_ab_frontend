import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { VehiclesTable } from "@/features/vehicles/components/vehicles-table";
import type { Vehicle } from "@/features/vehicles/types";

const vehicles: Vehicle[] = [
  {
    id: 1,
    brand: "Mazda",
    arrival_location: "Chapinero",
    applicant_name: "David Sandoval",
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  },
];

describe("VehiclesTable", () => {
  it("shows vehicle data", () => {
    render(
      <VehiclesTable
        vehicles={vehicles}
        isAdmin
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />,
    );

    expect(screen.getByText("Mazda")).toBeInTheDocument();
    expect(screen.getByText("Chapinero")).toBeInTheDocument();
    expect(screen.getByText("David Sandoval")).toBeInTheDocument();
  });

  it("shows edit and delete actions only for admins", () => {
    const { rerender } = render(
      <VehiclesTable
        vehicles={vehicles}
        isAdmin
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />,
    );

    expect(screen.getByRole("button", { name: "Editar vehículo" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Eliminar vehículo" })).toBeInTheDocument();

    rerender(
      <VehiclesTable
        vehicles={vehicles}
        isAdmin={false}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />,
    );

    expect(screen.queryByRole("button", { name: "Editar vehículo" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Eliminar vehículo" })).not.toBeInTheDocument();
  });

  it("calls edit and delete handlers with the selected vehicle", async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();
    const onDelete = vi.fn();

    render(
      <VehiclesTable
        vehicles={vehicles}
        isAdmin
        onEdit={onEdit}
        onDelete={onDelete}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Editar vehículo" }));
    await user.click(screen.getByRole("button", { name: "Eliminar vehículo" }));

    expect(onEdit).toHaveBeenCalledWith(vehicles[0]);
    expect(onDelete).toHaveBeenCalledWith(vehicles[0]);
  });

  it("shows an empty state when there are no vehicles", () => {
    render(
      <VehiclesTable
        vehicles={[]}
        isAdmin
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />,
    );

    expect(screen.getByText("No hay vehículos registrados.")).toBeInTheDocument();
  });
});
