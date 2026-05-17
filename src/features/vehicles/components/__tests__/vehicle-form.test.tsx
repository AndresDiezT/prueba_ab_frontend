import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { VehicleForm } from "@/features/vehicles/components/vehicle-form";
import type { Vehicle } from "@/features/vehicles/types";

const vehicle: Vehicle = {
  id: 1,
  brand: "Mazda",
  arrival_location: "Chapinero",
  applicant_name: "David Sandoval",
  created_at: "2026-01-01T00:00:00Z",
  updated_at: "2026-01-01T00:00:00Z",
};

const baseProps = {
  isAdmin: true,
  isSubmitting: false,
  onStartCreate: vi.fn(),
  onSubmit: vi.fn(),
  onCancel: vi.fn(),
};

describe("VehicleForm", () => {
  it("starts create mode from the add button", async () => {
    const user = userEvent.setup();
    const onStartCreate = vi.fn();

    render(
      <VehicleForm
        {...baseProps}
        mode="idle"
        onStartCreate={onStartCreate}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Crear vehículo" }));

    expect(onStartCreate).toHaveBeenCalledTimes(1);
  });

  it("shows create actions and submits trimmed values", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    render(
      <VehicleForm
        {...baseProps}
        mode="create"
        onSubmit={onSubmit}
      />,
    );

    await user.type(screen.getByPlaceholderText("Mazda"), "  Toyota  ");
    await user.type(screen.getByPlaceholderText("Chapinero"), "  Medellin  ");
    await user.type(screen.getByPlaceholderText("David Sandoval"), "  Ana Perez  ");
    await user.click(screen.getByRole("button", { name: "Crear" }));

    expect(onSubmit).toHaveBeenCalledWith({
      brand: "Toyota",
      arrival_location: "Medellin",
      applicant_name: "Ana Perez",
    });
  });

  it("validates required fields before submitting", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(
      <VehicleForm
        {...baseProps}
        mode="create"
        onSubmit={onSubmit}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Crear" }));

    expect(screen.getByText("Marca obligatoria.")).toBeInTheDocument();
    expect(screen.getByText("Sucursal obligatoria.")).toBeInTheDocument();
    expect(screen.getByText("Aspirante obligatorio.")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("clears validation errors when cancelling create mode", async () => {
    const user = userEvent.setup();

    render(
      <VehicleForm
        {...baseProps}
        mode="create"
      />,
    );

    await user.click(screen.getByRole("button", { name: "Crear" }));
    expect(screen.getByText("Marca obligatoria.")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Cancelar" }));

    expect(screen.queryByText("Marca obligatoria.")).not.toBeInTheDocument();
    expect(screen.queryByText("Sucursal obligatoria.")).not.toBeInTheDocument();
    expect(screen.queryByText("Aspirante obligatorio.")).not.toBeInTheDocument();
  });

  it("configures field length limits and counters in active mode", () => {
    render(
      <VehicleForm
        {...baseProps}
        mode="create"
      />,
    );

    expect(screen.getByPlaceholderText("Mazda")).toHaveAttribute("maxLength", "80");
    expect(screen.getByPlaceholderText("Chapinero")).toHaveAttribute("maxLength", "120");
    expect(screen.getByPlaceholderText("David Sandoval")).toHaveAttribute("maxLength", "120");
    expect(screen.getByText("0/80")).toBeInTheDocument();
    expect(screen.getAllByText("0/120")).toHaveLength(2);
  });

  it("shows icon actions in edit mode and calls cancel", async () => {
    const user = userEvent.setup();
    const onCancel = vi.fn();

    render(
      <VehicleForm
        {...baseProps}
        vehicle={vehicle}
        mode="edit"
        onCancel={onCancel}
      />,
    );

    expect(screen.getByDisplayValue("Mazda")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Guardar cambios" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Cancelar edición" }));

    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it("does not allow viewers to start creating vehicles", async () => {
    const user = userEvent.setup();
    const onStartCreate = vi.fn();

    render(
      <VehicleForm
        {...baseProps}
        isAdmin={false}
        mode="idle"
        onStartCreate={onStartCreate}
      />,
    );

    const addButton = screen.getByRole("button", { name: "Crear vehículo" });
    expect(addButton).toBeDisabled();

    await user.click(addButton);

    expect(onStartCreate).not.toHaveBeenCalled();
  });
});
