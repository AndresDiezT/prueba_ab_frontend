import axios from "axios";

type ApiErrorBody = {
  message?: string;
  errors?: string[];
};

const fieldLabels: Record<string, string> = {
  brand: "Marca",
  arrival_location: "Sucursal",
  applicant_name: "Aspirante",
};

function normalizeApiErrorMessage(message: string) {
  const maxLengthMatch = message.match(
    /^body\.(\w+): String should have at most (\d+) characters\.?$/,
  );

  if (maxLengthMatch) {
    const [, field, maxLength] = maxLengthMatch;
    return `${fieldLabels[field] ?? field} debe tener máximo ${maxLength} caracteres.`;
  }

  return message;
}

export function getErrorMessage(error: unknown) {
  if (axios.isAxiosError<ApiErrorBody>(error)) {
    const data = error.response?.data;
    if (data?.errors?.length) {
      return data.errors.map(normalizeApiErrorMessage).join(" ");
    }
    if (data?.message) return normalizeApiErrorMessage(data.message);
    if (error.message) return error.message;
  }

  if (error instanceof Error) return error.message;
  return "Ocurrió un error inesperado.";
}
