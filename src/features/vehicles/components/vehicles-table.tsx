"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { Vehicle } from "@/features/vehicles/types";

type VehiclesTableProps = {
  vehicles: Vehicle[];
  isAdmin: boolean;
  activeVehicleId?: number | null;
  onEdit: (vehicle: Vehicle) => void;
  onDelete: (vehicle: Vehicle) => void;
};

export function VehiclesTable({
  vehicles,
  isAdmin,
  activeVehicleId,
  onEdit,
  onDelete,
}: VehiclesTableProps) {
  const hadRowsRef = useRef(vehicles.length > 0);
  const [isSettlingEmptyTable, setIsSettlingEmptyTable] = useState(false);

  useEffect(() => {
    if (vehicles.length > 0) {
      hadRowsRef.current = true;
      return;
    }

    if (!hadRowsRef.current) {
      return;
    }

    setIsSettlingEmptyTable(true);
    // Mantiene el encabezado durante la salida de la última fila para evitar saltos visuales.
    const timeout = window.setTimeout(() => {
      hadRowsRef.current = false;
      setIsSettlingEmptyTable(false);
    }, 300);

    return () => window.clearTimeout(timeout);
  }, [vehicles.length]);

  const showTableShell = vehicles.length > 0 || isSettlingEmptyTable;
  const showEmptyState = vehicles.length === 0 && !isSettlingEmptyTable;

  return (
    <div className="w-full overflow-hidden">
      <div className="w-full overflow-x-auto overflow-y-hidden">
        <table className="w-full min-w-[520px] table-fixed border-collapse text-left text-[13px] sm:min-w-[600px] md:text-[clamp(0.9rem,1vw,17px)] xl:min-w-[760px] xl:text-[22px]">
          <colgroup>
            <col className="w-[28%]" />
            <col className="w-[26%]" />
            <col className="w-[46%]" />
          </colgroup>
          {showTableShell ? (
            <thead>
              <tr className="text-white">
                <th className="h-10 border-r-[6px] border-white bg-[var(--motion-pink)] px-3 py-2 text-center font-medium xl:h-12 xl:px-4">
                  Marca
                </th>
                <th className="h-10 border-r-[6px] border-white bg-[var(--motion-pink)] px-3 py-2 text-center font-medium xl:h-12 xl:px-4">
                  Sucursal
                </th>
                <th className="h-10 bg-[var(--motion-pink)] px-3 py-2 text-center font-medium xl:h-12 xl:px-4">
                  Aspirante
                </th>
              </tr>
            </thead>
          ) : null}
          <tbody>
            <AnimatePresence>
              {vehicles.map((vehicle) => {
                const isActive = vehicle.id === activeVehicleId;
                const actionSuffix = activeVehicleId && !isActive ? "" : "1";

                return (
                  <motion.tr
                    key={vehicle.id}
                    layout
                    className="h-9 origin-center border-b border-[var(--motion-pink)] text-[#c5c5c5] md:h-10 xl:h-11 xl:border-b-[1.5px]"
                    initial={{ opacity: 0, y: -6, scaleY: 0.98, backgroundColor: "rgba(64, 206, 228, 0.08)" }}
                    animate={{ opacity: 1, y: 0, scaleY: 1, backgroundColor: "rgba(255, 255, 255, 0)" }}
                    exit={{ opacity: 0, y: -6, scaleY: 0.96, backgroundColor: "rgba(198, 0, 126, 0.08)" }}
                    transition={{
                      layout: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                      opacity: { duration: 0.26 },
                      y: { duration: 0.26, ease: "easeOut" },
                      scaleY: { duration: 0.26, ease: "easeOut" },
                      backgroundColor: { duration: 0.3 },
                    }}
                    style={{ transformOrigin: "center top" }}
                  >
                    <td className="truncate px-3 py-[3px] font-medium xl:px-4">{vehicle.brand}</td>
                    <td className="truncate px-3 py-[3px] font-medium xl:px-4">{vehicle.arrival_location}</td>
                    <td className="px-3 py-[3px] font-medium xl:px-4">
                      <div className="flex min-w-0 items-center gap-2">
                        <span className="min-w-0 flex-1 truncate">{vehicle.applicant_name}</span>
                        {isAdmin ? (
                          <span className="flex shrink-0 items-center gap-1 md:gap-1.5 xl:gap-4">
                            <TableAction
                              asset={`/assets/Icon_editar${actionSuffix}.svg`}
                              label="Editar vehículo"
                              onClick={() => onEdit(vehicle)}
                            />
                            <TableAction
                              asset={`/assets/Icon_eliminar${actionSuffix}.svg`}
                              label="Eliminar vehículo"
                              onClick={() => onDelete(vehicle)}
                            />
                          </span>
                        ) : null}
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      <AnimatePresence initial={false}>
        {showEmptyState ? (
          <motion.div
            key="empty-vehicles"
            className="grid min-h-[260px] place-items-center border-y border-[var(--motion-pink)] text-center text-lg font-medium text-[#c5c5c5] xl:min-h-[460px] xl:text-[22px]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
          >
            No hay vehículos registrados.
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function VehiclesTableSkeleton() {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-[520px] table-fixed border-collapse text-left text-[13px] sm:min-w-[600px] md:text-[clamp(0.9rem,1vw,17px)] xl:min-w-[760px] xl:text-[22px]">
        <colgroup>
          <col className="w-[28%]" />
          <col className="w-[26%]" />
          <col className="w-[46%]" />
        </colgroup>
        <thead>
          <tr className="text-white">
            <th className="h-10 border-r-[6px] border-white bg-[var(--motion-pink)] px-3 py-2 text-center font-medium xl:h-12 xl:px-4">
              Marca
            </th>
            <th className="h-10 border-r-[6px] border-white bg-[var(--motion-pink)] px-3 py-2 text-center font-medium xl:h-12 xl:px-4">
              Sucursal
            </th>
            <th className="h-10 bg-[var(--motion-pink)] px-3 py-2 text-center font-medium xl:h-12 xl:px-4">
              Aspirante
            </th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: 6 }).map((_, index) => (
            <tr
              key={index}
              className="h-9 border-b border-[var(--motion-pink)] md:h-10 xl:h-11 xl:border-b-[1.5px]"
            >
              <SkeletonCell width={index % 3 === 0 ? "w-2/3" : "w-4/5"} />
              <SkeletonCell width={index % 2 === 0 ? "w-3/5" : "w-4/5"} />
              <td className="px-3 py-[3px] xl:px-4">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="h-3.5 w-3/5 animate-pulse rounded-full bg-[#e8e8e8] md:h-4 xl:h-5" />
                  <span className="ml-auto flex shrink-0 items-center gap-1 md:gap-1.5 xl:gap-4">
                    <span className="h-[18px] w-[18px] animate-pulse rounded-full bg-[#e8e8e8] md:h-5 md:w-5 xl:h-8 xl:w-8" />
                    <span className="h-[18px] w-[18px] animate-pulse rounded-full bg-[#e8e8e8] md:h-5 md:w-5 xl:h-8 xl:w-8" />
                  </span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SkeletonCell({ width }: { width: string }) {
  return (
    <td className="px-3 py-[3px] xl:px-4">
      <span className={`block h-3.5 animate-pulse rounded-full bg-[#e8e8e8] md:h-4 xl:h-5 ${width}`} />
    </td>
  );
}

function TableAction({
  asset,
  label,
  onClick,
}: {
  asset: string;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      className="grid h-6 w-6 place-items-center transition hover:scale-110 md:h-7 md:w-7 xl:h-8 xl:w-8 cursor-pointer"
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
    >
      <Image className="h-[18px] w-[18px] md:h-[20px] md:w-[20px] xl:h-8 xl:w-8" src={asset} alt="" width={38} height={38} />
    </button>
  );
}
