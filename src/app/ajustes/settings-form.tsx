"use client";

import { useActionState } from "react";
import { guardarAjustesDgt } from "@/app/actions/settings";

const inputClass =
  "w-full bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-neutral-500 transition-colors";
const labelClass = "text-xs font-medium text-neutral-400 uppercase tracking-wide";

type Initial = {
  nifSolicitante: string;
  cifSolicitante: string;
  entorno: string;
  baseUrlConsultar: string;
  baseUrlOperaciones: string;
  dgtUsuario: string;
  tienePassword: boolean;
};

export function SettingsForm({ initial }: { initial: Initial }) {
  const [state, action, pending] = useActionState(guardarAjustesDgt, undefined);

  return (
    <form action={action} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="nifSolicitante" className={labelClass}>
            NIF del solicitante (usuario EEFF)
          </label>
          <input
            id="nifSolicitante"
            name="nifSolicitante"
            type="text"
            required
            defaultValue={initial.nifSolicitante}
            className={inputClass}
          />
          {state?.errors?.nifSolicitante && (
            <p className="text-xs text-red-400">{state.errors.nifSolicitante[0]}</p>
          )}
        </div>
        <div className="space-y-1.5">
          <label htmlFor="cifSolicitante" className={labelClass}>
            CIF de la entidad (taller)
          </label>
          <input
            id="cifSolicitante"
            name="cifSolicitante"
            type="text"
            required
            defaultValue={initial.cifSolicitante}
            className={inputClass}
          />
          {state?.errors?.cifSolicitante && (
            <p className="text-xs text-red-400">{state.errors.cifSolicitante[0]}</p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="entorno" className={labelClass}>
          Entorno
        </label>
        <select id="entorno" name="entorno" defaultValue={initial.entorno} className={inputClass}>
          <option value="INTEGRACION">Integración / preproducción</option>
          <option value="PRODUCCION">Producción</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="baseUrlConsultar" className={labelClass}>
          URL base servicio &quot;consultar estado&quot;
        </label>
        <input
          id="baseUrlConsultar"
          name="baseUrlConsultar"
          type="text"
          placeholder="https://.../REST_EEFF4_INTR/api-eeff/v1.0.0/ecoc/consultas/consultar"
          defaultValue={initial.baseUrlConsultar}
          className={inputClass}
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="baseUrlOperaciones" className={labelClass}>
          URL base servicio &quot;anotar&quot;
        </label>
        <input
          id="baseUrlOperaciones"
          name="baseUrlOperaciones"
          type="text"
          placeholder="https://.../REST_EEFF4_INTR/api-eeff/v1.0.0/ecoc/solicitudes"
          defaultValue={initial.baseUrlOperaciones}
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="dgtUsuario" className={labelClass}>
            Usuario DGT (HTTP Basic)
          </label>
          <input
            id="dgtUsuario"
            name="dgtUsuario"
            type="text"
            defaultValue={initial.dgtUsuario}
            className={inputClass}
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="dgtPassword" className={labelClass}>
            Contraseña DGT {initial.tienePassword && "(ya configurada, deja en blanco para no cambiarla)"}
          </label>
          <input id="dgtPassword" name="dgtPassword" type="password" className={inputClass} />
        </div>
      </div>

      {state?.message && (
        <p className={`text-sm ${state.success ? "text-emerald-400" : "text-red-400"}`}>{state.message}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="bg-white text-black font-semibold rounded-lg px-4 py-2.5 text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {pending ? "Guardando..." : "Guardar ajustes"}
      </button>
    </form>
  );
}
