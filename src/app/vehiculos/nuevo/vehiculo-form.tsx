"use client";

import { useActionState } from "react";
import { crearVehiculo } from "@/app/actions/vehiculos";

const inputClass =
  "w-full bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-neutral-500 transition-colors";
const labelClass = "text-xs font-medium text-neutral-400 uppercase tracking-wide";

export function VehiculoForm() {
  const [state, action, pending] = useActionState(crearVehiculo, undefined);
  const today = new Date().toISOString().slice(0, 10);

  return (
    <form action={action} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="bastidor" className={labelClass}>
            Bastidor
          </label>
          <input id="bastidor" name="bastidor" type="text" required className={inputClass} />
          {state?.errors?.bastidor && <p className="text-xs text-red-400">{state.errors.bastidor[0]}</p>}
        </div>
        <div className="space-y-1.5">
          <label htmlFor="nive" className={labelClass}>
            NIVE (tarjeta eITV)
          </label>
          <input id="nive" name="nive" type="text" required className={inputClass} />
          {state?.errors?.nive && <p className="text-xs text-red-400">{state.errors.nive[0]}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="matricula" className={labelClass}>
            Matrícula (si tiene)
          </label>
          <input id="matricula" name="matricula" type="text" className={inputClass} />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="fechaEntrada" className={labelClass}>
            Fecha de entrada al taller
          </label>
          <input
            id="fechaEntrada"
            name="fechaEntrada"
            type="date"
            required
            defaultValue={today}
            className={inputClass}
          />
          {state?.errors?.fechaEntrada && (
            <p className="text-xs text-red-400">{state.errors.fechaEntrada[0]}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="clienteNombre" className={labelClass}>
            Cliente
          </label>
          <input id="clienteNombre" name="clienteNombre" type="text" className={inputClass} />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="clienteCif" className={labelClass}>
            CIF/NIF cliente
          </label>
          <input id="clienteCif" name="clienteCif" type="text" className={inputClass} />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="estadoTaller" className={labelClass}>
          Estado en el taller
        </label>
        <select id="estadoTaller" name="estadoTaller" defaultValue="PENDIENTE" className={inputClass}>
          <option value="PENDIENTE">Pendiente</option>
          <option value="EN_PROCESO">En proceso</option>
          <option value="TERMINADO">Terminado</option>
          <option value="ENTREGADO">Entregado</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="notas" className={labelClass}>
          Notas
        </label>
        <textarea id="notas" name="notas" rows={3} className={inputClass} />
      </div>

      {state?.message && <p className="text-sm text-red-400">{state.message}</p>}

      <button
        type="submit"
        disabled={pending}
        className="w-full bg-white text-black font-semibold rounded-lg px-4 py-2.5 text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {pending ? "Guardando..." : "Dar de alta"}
      </button>
    </form>
  );
}
