"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { LogOut, RefreshCw, ShieldCheck } from "lucide-react";
import { ProtectedRoute } from "@/features/auth/components/protected-route";
import { useAuth } from "@/features/auth/auth-context";
import { IconButton } from "@/components/ui/icon-button";
import { useToast } from "@/components/ui/toast";
import { getErrorMessage } from "@/lib/errors";
import {
  createVehicle,
  deleteVehicle,
  getVehicles,
  updateVehicle,
} from "@/features/vehicles/services/vehicle-service";
import { DeleteVehicleModal } from "@/features/vehicles/components/delete-vehicle-modal";
import { VehicleForm } from "@/features/vehicles/components/vehicle-form";
import { VehiclesTable, VehiclesTableSkeleton } from "@/features/vehicles/components/vehicles-table";
import type { Vehicle, VehiclePayload } from "@/features/vehicles/types";

type FormMode =
  | { type: "closed" }
  | { type: "create" }
  | { type: "edit"; vehicle: Vehicle };

export function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}

function DashboardContent() {
  const { user, isAdmin, logout } = useAuth();
  const toast = useToast();
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formMode, setFormMode] = useState<FormMode>({ type: "closed" });
  const [vehicleToDelete, setVehicleToDelete] = useState<Vehicle | null>(null);

  const activeVehicleId = formMode.type === "edit" ? formMode.vehicle.id : null;

  const loadVehicles = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getVehicles();
      setVehicles(data);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadVehicles();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [loadVehicles]);

  async function handleSubmit(payload: VehiclePayload) {
    setIsSubmitting(true);
    try {
      if (formMode.type === "edit") {
        const updatedVehicle = await updateVehicle(formMode.vehicle.id, payload);
        setVehicles((current) =>
          current.map((vehicle) =>
            vehicle.id === updatedVehicle.id ? updatedVehicle : vehicle,
          ),
        );
        toast.success("Vehiculo actualizado correctamente.");
      } else {
        const createdVehicle = await createVehicle(payload);
        setVehicles((current) => [createdVehicle, ...current]);
        toast.success("Vehiculo creado correctamente.");
      }
      setFormMode({ type: "closed" });
    } catch (requestError) {
      toast.error(getErrorMessage(requestError));
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDelete() {
    if (!vehicleToDelete) return;

    setIsDeleting(true);
    try {
      await deleteVehicle(vehicleToDelete.id);
      setVehicles((current) =>
        current.filter((vehicle) => vehicle.id !== vehicleToDelete.id),
      );
      toast.success("Vehiculo eliminado correctamente.");
      setVehicleToDelete(null);
      if (activeVehicleId === vehicleToDelete.id) setFormMode({ type: "closed" });
    } catch (requestError) {
      toast.error(getErrorMessage(requestError));
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-white px-4 py-6 font-sans md:px-8 md:py-8">
      <div className="mx-auto flex w-full max-w-[1380px] items-center justify-end gap-2">
        <div className="hidden items-center gap-2 rounded-full bg-white/90 px-3 py-2 text-xs font-semibold text-[#a8a8a8] shadow-sm ring-1 ring-slate-100 sm:flex">
          <ShieldCheck className="h-4 w-4 text-[var(--motion-cyan)]" />
          {user?.username} - {isAdmin ? "Admin" : "Viewer"}
        </div>
        <IconButton icon={RefreshCw} label="Actualizar" onClick={loadVehicles} />
        <IconButton icon={LogOut} label="Cerrar sesión" onClick={() => logout()} />
      </div>

      <section className="mx-auto grid min-h-[calc(100vh-88px)] w-full max-w-[1380px] grid-rows-[1fr_auto] items-center gap-8 pt-6 md:min-h-[calc(100vh-104px)] md:pt-8">
        <div className="grid items-start gap-8 min-[769px]:grid-cols-[minmax(250px,330px)_minmax(0,780px)] min-[769px]:gap-[clamp(1.25rem,2.4vw,44px)] xl:grid-cols-[minmax(320px,420px)_minmax(0,840px)] xl:gap-[clamp(1.75rem,3.4vw,64px)]">
          <div>
            <VehicleForm
              vehicle={formMode.type === "edit" ? formMode.vehicle : null}
              isAdmin={isAdmin}
              isSubmitting={isSubmitting}
              mode={formMode.type === "closed" ? "idle" : formMode.type}
              onStartCreate={() => setFormMode({ type: "create" })}
              onSubmit={handleSubmit}
              onCancel={() => setFormMode({ type: "closed" })}
            />
          </div>

          <div className="min-w-0">
            {isLoading ? (
              <VehiclesTableSkeleton />
            ) : error ? (
              <div className="border-y border-[var(--motion-pink)] px-4 py-8 text-sm text-[var(--motion-magenta)]">
                <p className="font-semibold">No fue posible cargar la lista.</p>
                <p className="mt-1">{error}</p>
                <button
                  className="mt-4 h-[28px] rounded-[7px] border border-[var(--motion-cyan)] px-4 text-xs font-semibold text-[var(--motion-cyan)]"
                  type="button"
                  onClick={loadVehicles}
                >
                  Reintentar
                </button>
              </div>
            ) : (
              <VehiclesTable
                vehicles={vehicles}
                isAdmin={isAdmin}
                activeVehicleId={activeVehicleId}
                onEdit={(vehicle) => setFormMode({ type: "edit", vehicle })}
                onDelete={setVehicleToDelete}
              />
            )}
          </div>
        </div>

        <div className="flex justify-center pb-2">
          <Image
            src="/assets/Imagologotipo_motion.svg"
            alt="Motion"
            width={150}
            height={52}
            priority
            className="h-auto w-[130px] md:w-[170px] xl:w-[210px]"
          />
        </div>
      </section>

      <AnimatePresence>
        {vehicleToDelete ? (
          <DeleteVehicleModal
            key={vehicleToDelete.id}
            vehicle={vehicleToDelete}
            isDeleting={isDeleting}
            onClose={() => setVehicleToDelete(null)}
            onConfirm={handleDelete}
          />
        ) : null}
      </AnimatePresence>
    </main>
  );
}
