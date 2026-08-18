import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/dal";
import { prisma } from "@/lib/db";
import { DemoBanner } from "@/components/demo-banner";
import { isDgtConfigured } from "@/lib/dgt/client";
import { estadoFinancieroBadge } from "@/lib/dgt/estados";
import type { DatosSimpleEITVDTO } from "@/lib/dgt/types";
import { ConsultarButton } from "./consultar-button";
import { AnotarForm } from "./anotar-form";
import { DetalleDgt } from "./detalle-dgt";
import { EstadoTallerSelect } from "./estado-taller-select";

export const dynamic = "force-dynamic";

export default async function VehiculoDetallePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const currentUser = await requireUser();
  const { id } = await params;

  const [vehiculo, settings] = await Promise.all([
    prisma.vehiculo.findFirst({
      where: { id, companyId: currentUser.companyId },
      include: {
        consultas: { orderBy: { consultadoAt: "desc" } },
        anotaciones: { orderBy: { realizadoAt: "desc" } },
      },
    }),
    prisma.dgtSettings.findUnique({ where: { companyId: currentUser.companyId } }),
  ]);

  if (!vehiculo) notFound();

  const demoMode = !isDgtConfigured(settings, "baseUrlConsultar") || !isDgtConfigured(settings, "baseUrlOperaciones");
  const ultimaConsulta = vehiculo.consultas[0];
  const badge = estadoFinancieroBadge(ultimaConsulta?.estadoFinanciero);
  const ultimaAnotacionOk = vehiculo.anotaciones.find((a) => a.respuesta);
  const detalleDgt = ultimaAnotacionOk?.respuesta as
    | { datossimplesrespuestafiltradoeitv?: DatosSimpleEITVDTO }
    | undefined;

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-8 w-full">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight">{vehiculo.bastidor}</h1>
          <p className="text-sm text-neutral-400">NIVE: {vehiculo.nive}</p>
        </div>
        <Link href="/vehiculos" className="text-sm text-neutral-400 hover:text-neutral-200">
          Volver
        </Link>
      </div>

      {demoMode && <DemoBanner />}

      <div className="border border-neutral-800 rounded-lg p-4 space-y-3">
        <dl className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-xs uppercase tracking-wide text-neutral-500">Matrícula</dt>
            <dd>{vehiculo.matricula || "—"}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-neutral-500">Cliente</dt>
            <dd>
              {vehiculo.clienteNombre || "—"}
              {vehiculo.clienteCif ? ` (${vehiculo.clienteCif})` : ""}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-neutral-500">Fecha entrada</dt>
            <dd>{vehiculo.fechaEntrada.toLocaleDateString("es-ES")}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-neutral-500">Estado en el taller</dt>
            <dd>
              <EstadoTallerSelect vehiculoId={vehiculo.id} estadoActual={vehiculo.estadoTaller} />
            </dd>
          </div>
        </dl>
        {vehiculo.notas && (
          <div>
            <dt className="text-xs uppercase tracking-wide text-neutral-500">Notas</dt>
            <dd className="text-sm text-neutral-300">{vehiculo.notas}</dd>
          </div>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-neutral-300">Estado financiero DGT</h2>
          <ConsultarButton vehiculoId={vehiculo.id} />
        </div>
        <div className="flex items-center gap-2">
          <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${badge.className}`}>
            {badge.label}
          </span>
          {ultimaConsulta && (
            <span className="text-xs text-neutral-500">
              {ultimaConsulta.demo && "(demo) "}
              {ultimaConsulta.consultadoAt.toLocaleString("es-ES")}
            </span>
          )}
        </div>
        {ultimaConsulta?.errorDescripcion && (
          <p className="text-sm text-red-400">{ultimaConsulta.errorDescripcion}</p>
        )}

        {vehiculo.consultas.length > 0 && (
          <details className="text-sm">
            <summary className="cursor-pointer text-neutral-400 hover:text-neutral-200">
              Histórico de consultas ({vehiculo.consultas.length})
            </summary>
            <ul className="mt-2 divide-y divide-neutral-800 border border-neutral-800 rounded-lg overflow-hidden">
              {vehiculo.consultas.map((consulta) => {
                const b = estadoFinancieroBadge(consulta.estadoFinanciero);
                return (
                  <li key={consulta.id} className="px-3 py-2 flex items-center justify-between">
                    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${b.className}`}>
                      {consulta.errorDescripcion ? "Error" : b.label}
                    </span>
                    <span className="text-xs text-neutral-500">
                      {consulta.demo && "(demo) "}
                      {consulta.consultadoAt.toLocaleString("es-ES")}
                    </span>
                  </li>
                );
              })}
            </ul>
          </details>
        )}
      </div>

      {detalleDgt?.datossimplesrespuestafiltradoeitv && (
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-neutral-300">Detalle completo de la tarjeta (DGT)</h2>
          <div className="border border-neutral-800 rounded-lg p-4">
            <DetalleDgt datos={detalleDgt.datossimplesrespuestafiltradoeitv} />
          </div>
        </div>
      )}

      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-neutral-300">Anotar factura / custodios</h2>
        <div className="border border-neutral-800 rounded-lg p-4">
          <AnotarForm vehiculoId={vehiculo.id} />
        </div>

        {vehiculo.anotaciones.length > 0 && (
          <details className="text-sm">
            <summary className="cursor-pointer text-neutral-400 hover:text-neutral-200">
              Histórico de anotaciones ({vehiculo.anotaciones.length})
            </summary>
            <ul className="mt-2 divide-y divide-neutral-800 border border-neutral-800 rounded-lg overflow-hidden">
              {vehiculo.anotaciones.map((anotacion) => (
                <li key={anotacion.id} className="px-3 py-2 flex items-center justify-between">
                  <span className={anotacion.errorDescripcion ? "text-red-400" : "text-emerald-400"}>
                    {anotacion.errorDescripcion ?? "Anotada correctamente"}
                  </span>
                  <span className="text-xs text-neutral-500">
                    {anotacion.demo && "(demo) "}
                    {anotacion.realizadoAt.toLocaleString("es-ES")}
                  </span>
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </div>
  );
}
