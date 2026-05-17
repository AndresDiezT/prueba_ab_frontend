export type Vehicle = {
  id: number;
  brand: string;
  arrival_location: string;
  applicant_name: string;
  created_at: string;
  updated_at: string;
};

export type VehiclePayload = {
  brand: string;
  arrival_location: string;
  applicant_name: string;
};
