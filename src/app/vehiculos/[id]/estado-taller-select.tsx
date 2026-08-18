"use client";

import { useTransition } from "react";
import { actualizarEstadoTaller } from "@/app/actions/vehiculos";

const OPCIONES = [
  { value: "PENDIENTE", label: "Pendiente" },
  { value: "EN_PROCESO", label: "En proceso" },
  { value: "TERMINADO", label: "Terminado" },
  { value: "ENTREGADO", label: "Entregado" },
];

export function EstadoTallerSelect({
  vehiculoId,
  estadoActual,
}: {
  vehiculoId: string;
  estadoActual: string;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <select
      defaultValue={estadoActual}
      disabled={pending}
      onChange={(e) => startTransition(() => actualizarEstadoTaller(vehiculoId, e.target.value))}
      className="bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-1.5 text-sm outline-none focus:border-neutral-500 transition-colors disabled:opacity-50"
    >
      {OPCIONES.map((opcion) => (
        <option key={opcion.value} value={opcion.value}>
          {opcion.label}
        </option>
      ))}
    </select>
  );
}
