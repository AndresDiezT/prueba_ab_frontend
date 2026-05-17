"use client";

import { Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import type { Vehicle } from "@/features/vehicles/types";

type DeleteVehicleModalProps = {
  vehicle: Vehicle;
  isDeleting: boolean;
  onConfirm: () => Promise<void>;
  onClose: () => void;
};

export function DeleteVehicleModal({
  vehicle,
  isDeleting,
  onConfirm,
  onClose,
}: DeleteVehicleModalProps) {
  return (
    <Modal
      title="Eliminar vehículo"
      description="Esta acción no se puede deshacer."
      onClose={onClose}
    >
      <div className="rounded-lg border border-pink-100 bg-pink-50 p-4 text-sm text-pink-950">
        <div className="flex min-w-0 gap-3">
          <Trash2 className="mt-0.5 h-5 w-5 shrink-0" />
          <p className="min-w-0 [overflow-wrap:anywhere]">
            Vas a eliminar el vehículo <strong>{vehicle.brand}</strong> asignado
            a <strong>{vehicle.applicant_name}</strong>.
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button variant="secondary" onClick={onClose} disabled={isDeleting}>
          Cancelar
        </Button>
        <Button variant="danger" onClick={onConfirm} disabled={isDeleting}>
          {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Eliminar
        </Button>
      </div>
    </Modal>
  );
}
