"use client";

import { useActionState } from "react";
import { anotarVehiculo } from "@/app/actions/dgt";
import type { AnotarFormState } from "@/lib/definitions";

const inputClass =
  "w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-sm outline-none focus:border-neutral-500 transition-colors";
const labelClass = "text-xs font-medium text-neutral-400 uppercase tracking-wide";

export function AnotarForm({ vehiculoId }: { vehiculoId: string }) {
  const anotarConVehiculo = async (state: AnotarFormState, formData: FormData) =>
    anotarVehiculo(vehiculoId, state, formData);
  const [state, action, pending] = useActionState(anotarConVehiculo, undefined);

  return (
    <form action={action} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="firCif" className={labelClass}>
            CIF del FIR (fabricante)
          </label>
          <input id="firCif" name="firCif" type="text" required className={inputClass} />
          {state?.errors?.firCif && <p className="text-xs text-red-400">{state.errors.firCif[0]}</p>}
        </div>
        <div className="space-y-1.5">
          <label htmlFor="firMarca" className={labelClass}>
            Marca del FIR
          </label>
          <input id="firMarca" name="firMarca" type="text" required className={inputClass} />
          {state?.errors?.firMarca && <p className="text-xs text-red-400">{state.errors.firMarca[0]}</p>}
        </div>
      </div>

      <p className="text-xs font-semibold text-neutral-300 pt-2">Factura (opcional)</p>
      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="facturaNumero" className={labelClass}>
            Nº factura
          </label>
          <input id="facturaNumero" name="facturaNumero" type="text" className={inputClass} />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="facturaFecha" className={labelClass}>
            Fecha (AAAAMMDD)
          </label>
          <input id="facturaFecha" name="facturaFecha" type="text" placeholder="20260818" className={inputClass} />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="facturaImporte" className={labelClass}>
            Importe
          </label>
          <input id="facturaImporte" name="facturaImporte" type="text" className={inputClass} />
        </div>
      </div>

      <p className="text-xs font-semibold text-neutral-300 pt-2">
        Custodio siguiente (indica concesionario y/o financiera)
      </p>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="concesionarioCif" className={labelClass}>
            CIF concesionario
          </label>
          <input id="concesionarioCif" name="concesionarioCif" type="text" className={inputClass} />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="concesionarioIdent" className={labelClass}>
            Identificador concesionario
          </label>
          <input id="concesionarioIdent" name="concesionarioIdent" type="text" className={inputClass} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="financieraCif" className={labelClass}>
            CIF financiera
          </label>
          <input id="financieraCif" name="financieraCif" type="text" className={inputClass} />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="financieraIdent" className={labelClass}>
            Identificador financiera
          </label>
          <input id="financieraIdent" name="financieraIdent" type="text" className={inputClass} />
        </div>
      </div>

      {state?.message && <p className="text-sm text-red-400">{state.message}</p>}
      {state?.success && <p className="text-sm text-emerald-400">Anotación registrada correctamente.</p>}

      <button
        type="submit"
        disabled={pending}
        className="bg-white text-black font-semibold rounded-lg px-4 py-2.5 text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {pending ? "Anotando..." : "Anotar en la DGT"}
      </button>
    </form>
  );
}
