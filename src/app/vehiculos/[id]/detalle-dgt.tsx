import type { DatosSimpleEITVDTO } from "@/lib/dgt/types";

function Campo({ label, value }: { label: string; value?: string | null }) {
  if (!value) return null;
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-neutral-500">{label}</dt>
      <dd className="text-sm text-neutral-200">{value}</dd>
    </div>
  );
}

export function DetalleDgt({ datos }: { datos: DatosSimpleEITVDTO }) {
  const nombreCliente = (datos.nombreApellidosClienteFinal ?? []).filter(Boolean).join(" ");
  const direccion = (datos.direccionCliente ?? []).filter(Boolean).join(", ");

  return (
    <div className="space-y-6">
      <dl className="grid grid-cols-2 gap-4">
        <Campo label="Estado financiero" value={datos.denominacionEstadoFinanciero} />
        <Campo label="Estado del bastidor" value={datos.estadoBastidor} />
        <Campo label="Custodio actual" value={datos.custodioActual} />
        <Campo label="Custodio siguiente" value={datos.custodioSiguiente} />
        <Campo label="Custodio anterior" value={datos.custodioAnterior} />
        <Campo label="Custodio final" value={datos.custodioFinal} />
        <Campo label="FIR / marca" value={datos.firMarca ?? datos.firmarca} />
        <Campo label="CIF FIR" value={datos.firCif} />
        <Campo label="Concesionario / cliente comercial" value={datos.concesionarioClienteComercial} />
        <Campo label="Entidad de crédito" value={datos.entidadCredito} />
        <Campo label="Nº factura marca" value={datos.numeroFacturaMarca} />
        <Campo label="Importe factura marca" value={datos.importeFacturaMarca} />
        <Campo label="Fecha factura marca" value={datos.fechaFacturaMarca} />
        <Campo label="Cliente final" value={nombreCliente || undefined} />
        <Campo label="Dirección cliente" value={direccion || undefined} />
        <Campo label="Motivo" value={datos.motivo} />
      </dl>

      {datos.datosHistoricosITV?.custodiaActual && (
        <div className="pt-2 border-t border-neutral-800">
          <p className="text-xs font-semibold text-neutral-300 mb-2">Histórico de custodia</p>
          <dl className="grid grid-cols-2 gap-4">
            <Campo label="Custodia anterior" value={datos.datosHistoricosITV.custodiaAnterior} />
            <Campo label="Custodia actual" value={datos.datosHistoricosITV.custodiaActual} />
            <Campo label="Custodia siguiente" value={datos.datosHistoricosITV.custodiaSiguiente} />
            <Campo label="Custodia final" value={datos.datosHistoricosITV.custodiaFinal} />
          </dl>
        </div>
      )}
    </div>
  );
}
