"use client";

import { useTransition } from "react";
import { consultarEstadoVehiculo } from "@/app/actions/dgt";

export function ConsultarButton({ vehiculoId }: { vehiculoId: string }) {
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => startTransition(() => consultarEstadoVehiculo(vehiculoId))}
      className="text-sm bg-white text-black font-semibold rounded-lg px-3 py-1.5 hover:opacity-90 transition-opacity disabled:opacity-50"
    >
      {pending ? "Consultando..." : "Consultar estado"}
    </button>
  );
}
