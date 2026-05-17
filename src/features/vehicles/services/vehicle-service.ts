import { apiClient } from "@/lib/api/client";
import type { ApiResponse } from "@/features/shared/types";
import type { Vehicle, VehiclePayload } from "@/features/vehicles/types";

export async function getVehicles() {
  const { data } = await apiClient.get<ApiResponse<Vehicle[]>>("/vehicles");
  return data.data ?? [];
}

export async function createVehicle(payload: VehiclePayload) {
  const { data } = await apiClient.post<ApiResponse<Vehicle>>("/vehicles", payload);
  if (!data.data) throw new Error(data.message);
  return data.data;
}

export async function updateVehicle(id: number, payload: VehiclePayload) {
  const { data } = await apiClient.patch<ApiResponse<Vehicle>>(
    `/vehicles/${id}`,
    payload,
  );
  if (!data.data) throw new Error(data.message);
  return data.data;
}

export async function deleteVehicle(id: number) {
  await apiClient.delete<ApiResponse<null>>(`/vehicles/${id}`);
}
