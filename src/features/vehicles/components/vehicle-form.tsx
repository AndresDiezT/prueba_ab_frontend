"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import type { Vehicle, VehiclePayload } from "@/features/vehicles/types";

type VehicleFormProps = {
  vehicle?: Vehicle | null;
  isAdmin: boolean;
  isSubmitting: boolean;
  mode: "idle" | "create" | "edit";
  onStartCreate: () => void;
  onSubmit: (payload: VehiclePayload) => Promise<void>;
  onCancel: () => void;
};

type FormErrors = Partial<Record<keyof VehiclePayload, string>>;
type FormSubmitHandler = NonNullable<ComponentProps<"form">["onSubmit"]>;

const initialValues: VehiclePayload = {
  brand: "",
  arrival_location: "",
  applicant_name: "",
};

const fieldMaxLength: Record<keyof VehiclePayload, number> = {
  brand: 80,
  arrival_location: 120,
  applicant_name: 120,
};

export function VehicleForm({
  vehicle,
  isAdmin,
  isSubmitting,
  mode,
  onStartCreate,
  onSubmit,
  onCancel,
}: VehicleFormProps) {
  const defaultValues = useMemo(
    () =>
      vehicle
        ? {
            brand: vehicle.brand,
            arrival_location: vehicle.arrival_location,
            applicant_name: vehicle.applicant_name,
          }
        : initialValues,
    [vehicle],
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const isEditing = mode === "create" || mode === "edit";
  const activeIconSuffix = isEditing ? "1" : "";

  function updateField(field: keyof VehiclePayload) {
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function handleCancel() {
    setErrors({});
    onCancel();
  }

  function validate(payload: VehiclePayload) {
    const nextErrors: FormErrors = {};
    if (!payload.brand.trim()) nextErrors.brand = "Marca obligatoria.";
    if (payload.brand.length > fieldMaxLength.brand) {
      nextErrors.brand = `Marca máximo ${fieldMaxLength.brand} caracteres.`;
    }
    if (!payload.arrival_location.trim()) nextErrors.arrival_location = "Sucursal obligatoria.";
    if (payload.arrival_location.length > fieldMaxLength.arrival_location) {
      nextErrors.arrival_location = `Sucursal máximo ${fieldMaxLength.arrival_location} caracteres.`;
    }
    if (!payload.applicant_name.trim()) nextErrors.applicant_name = "Aspirante obligatorio.";
    if (payload.applicant_name.length > fieldMaxLength.applicant_name) {
      nextErrors.applicant_name = `Aspirante máximo ${fieldMaxLength.applicant_name} caracteres.`;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  const handleSubmit: FormSubmitHandler = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = {
      brand: String(formData.get("brand") ?? "").trim(),
      arrival_location: String(formData.get("arrival_location") ?? "").trim(),
      applicant_name: String(formData.get("applicant_name") ?? "").trim(),
    };

    if (!isAdmin || !isEditing || !validate(payload)) return;

    await onSubmit(payload);
  };

  return (
    <motion.form
      className="relative z-[1] w-full rounded-[20px] bg-white px-4 py-4 shadow-[0_4px_10px_rgba(0,0,0,0.25)] min-[769px]:px-4 min-[769px]:py-4 xl:px-6 xl:py-6"
      onSubmit={handleSubmit}
    >
      <div className="space-y-4 xl:space-y-5">
        <button
          aria-label="Crear vehículo"
          className="-mb-1 ml-0 grid h-6 w-6 place-items-center text-[var(--motion-cyan)] transition hover:scale-110 disabled:cursor-not-allowed disabled:opacity-40 xl:-mb-2 xl:h-7 xl:w-7"
          type="button"
          disabled={!isAdmin || isSubmitting}
          onClick={() => {
            setErrors({});
            onStartCreate();
          }}
        >
          <Image
            src="/assets/Icon_crear.svg"
            alt=""
            width={34}
            height={34}
            className="h-5 w-5 cursor-pointer xl:h-6 xl:w-6"
          />
        </button>

        <div className="space-y-4 pl-5 xl:space-y-5 xl:pl-6">
          <CompactVehicleInput
            asset={`/assets/Icon_vehiculo${activeIconSuffix}.svg`}
            label="Marca"
            name="brand"
            defaultValue={defaultValues.brand}
            error={errors.brand}
            maxLength={fieldMaxLength.brand}
            disabled={!isEditing || isSubmitting}
            onChange={() => updateField("brand")}
            placeholder="Mazda"
          />
          <CompactVehicleInput
            asset={`/assets/Icon_puntoubicacion${activeIconSuffix}.svg`}
            label="Sucursal"
            name="arrival_location"
            defaultValue={defaultValues.arrival_location}
            error={errors.arrival_location}
            maxLength={fieldMaxLength.arrival_location}
            disabled={!isEditing || isSubmitting}
            onChange={() => updateField("arrival_location")}
            placeholder="Chapinero"
          />
          <CompactVehicleInput
            asset={`/assets/Icon_persona${activeIconSuffix}.svg`}
            label="Aspirante"
            name="applicant_name"
            defaultValue={defaultValues.applicant_name}
            error={errors.applicant_name}
            maxLength={fieldMaxLength.applicant_name}
            disabled={!isEditing || isSubmitting}
            onChange={() => updateField("applicant_name")}
            placeholder="David Sandoval"
          />
        </div>
      </div>

      <motion.div
        className="overflow-hidden"
        initial={false}
        animate={{
          maxHeight: isEditing ? 58 : 0,
          marginTop: isEditing ? 14 : 0,
          opacity: isEditing ? 1 : 0,
        }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isEditing ? (
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 2 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 0 }}
              transition={{
                duration: 0.2,
                delay: isEditing ? 0.12 : 0,
                ease: "easeOut",
              }}
            >
              {mode === "edit" ? (
                <div className="flex justify-end gap-2">
                  <IconAction
                    label="Cancelar edición"
                    tone="danger"
                    disabled={isSubmitting}
                    onClick={handleCancel}
                  >
                    <Image
                      src="/assets/Icon_cancelar.svg"
                      alt=""
                      width={38}
                      height={38}
                      className="h-6 w-6 xl:h-8 xl:w-8 cursor-pointer"
                    />
                  </IconAction>
                  <IconAction
                    label="Guardar cambios"
                    tone="brand"
                    disabled={isSubmitting}
                    type="submit"
                  >
                    {isSubmitting ? (
                      <Loader2 className="h-6 w-6 animate-spin xl:h-8 xl:w-8" />
                    ) : (
                      <Image
                        src="/assets/Icon_confirmar.svg"
                        alt=""
                        width={38}
                        height={38}
                        className="h-6 w-6 xl:h-8 xl:w-8 cursor-pointer"
                      />
                    )}
                  </IconAction>
                </div>
              ) : (
                <div className="flex justify-end gap-3">
                  <TextAction tone="danger" disabled={isSubmitting} onClick={handleCancel}>
                    Cancelar
                  </TextAction>
                  <TextAction tone="brand" disabled={isSubmitting} type="submit">
                    {isSubmitting ? "Creando..." : "Crear"}
                  </TextAction>
                </div>
              )}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </motion.form>
  );
}

function CompactVehicleInput({
  asset,
  label,
  name,
  defaultValue,
  error,
  maxLength,
  disabled,
  placeholder,
  onChange,
}: {
  asset: string;
  label: string;
  name: keyof VehiclePayload;
  defaultValue: string;
  error?: string;
  maxLength: number;
  disabled: boolean;
  placeholder: string;
  onChange: () => void;
}) {
  const [characterCount, setCharacterCount] = useState(defaultValue.length);

  return (
    <motion.div
      className="grid grid-cols-[34px_1fr] gap-x-5 xl:gap-x-6"
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
    >
      <div className="relative grid h-10 place-items-center xl:h-11" aria-hidden>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={asset}
            className="absolute grid place-items-center"
            initial={{ opacity: 0, scale: 0.86, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.86, rotate: 4 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
          >
            <Image
              className="h-[24px] w-[24px] xl:h-[30px] xl:w-[30px]"
              src={asset}
              alt=""
              width={47}
              height={49}
            />
          </motion.span>
        </AnimatePresence>
      </div>
      <label className="block">
        <span className="sr-only">{label}</span>
        <motion.input
          key={`${label}-${disabled ? "idle" : "active"}-${defaultValue}`}
          className="h-10 w-full rounded-[16px] border border-[#c5c5c5] bg-white px-5 text-sm font-medium text-slate-500 outline-none transition placeholder:text-[#c5c5c5] focus:border-[var(--motion-cyan)] focus:ring-2 focus:ring-cyan-100 disabled:bg-white disabled:text-[#c5c5c5] min-[769px]:h-10 min-[769px]:rounded-[18px] min-[769px]:text-sm xl:h-11 xl:rounded-[20px] xl:border-[1.5px] xl:text-base"
          name={name}
          defaultValue={defaultValue}
          maxLength={maxLength}
          disabled={disabled}
          placeholder={placeholder}
          onChange={(event) => {
            setCharacterCount(event.currentTarget.value.length);
            onChange();
          }}
          initial={{ opacity: 0.72 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
        />
        <span className="mt-1 flex items-center justify-between gap-2">
          {error ? (
            <span className="text-xs font-semibold text-[var(--motion-magenta)] xl:text-sm">{error}</span>
          ) : (
            <span aria-hidden />
          )}
          {!disabled ? (
            <span className="shrink-0 text-[10px] font-semibold text-[#a8a8a8] xl:text-xs">
              {characterCount}/{maxLength}
            </span>
          ) : null}
        </span>
      </label>
    </motion.div>
  );
}

function IconAction({
  children,
  label,
  tone,
  type = "button",
  disabled,
  onClick,
}: {
  children: ReactNode;
  label: string;
  tone: "brand" | "danger";
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
}) {
  return (
    <motion.button
      aria-label={label}
      className={tone === "brand" ? "text-[var(--motion-cyan)] transition hover:scale-110 disabled:opacity-50" : "text-[var(--motion-magenta)] transition hover:scale-110 disabled:opacity-50 cursor-pointer"}
      type={type}
      disabled={disabled}
      onClick={onClick}
      title={label}
      initial={{ opacity: 0, y: 4, scale: 0.84 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 0, scale: 0.98 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 0.92 }}
    >
      {children}
    </motion.button>
  );
}

function TextAction({
  children,
  tone,
  type = "button",
  disabled,
  onClick,
}: {
  children: ReactNode;
  tone: "brand" | "danger";
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
}) {
  return (
    <motion.button
      className={
        tone === "brand"
          ? "h-[24px] min-w-[83px] rounded-[7px] border border-[var(--motion-cyan)] bg-white px-3 text-xs font-medium text-[var(--motion-cyan)] transition hover:bg-cyan-50 disabled:opacity-50 xl:h-8 xl:min-w-[116px] xl:text-base cursor-pointer"
          : "h-[24px] min-w-[83px] rounded-[7px] border border-[var(--motion-magenta)] bg-white px-3 text-xs font-medium text-[var(--motion-magenta)] transition hover:bg-pink-50 disabled:opacity-50 xl:h-8 xl:min-w-[116px] xl:text-base cursor-pointer"
      }
      type={type}
      disabled={disabled}
      onClick={onClick}
      initial={{ opacity: 0, y: 4, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 0, scale: 0.98 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.button>
  );
}
