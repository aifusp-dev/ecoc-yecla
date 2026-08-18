import Link from "next/link";
import { requireUser } from "@/lib/dal";
import { prisma } from "@/lib/db";
import { Nav } from "@/components/nav";
import { DemoBanner } from "@/components/demo-banner";
import { estadoFinancieroBadge, estadoTallerBadge } from "@/lib/dgt/estados";
import { isDgtConfigured } from "@/lib/dgt/client";

export const dynamic = "force-dynamic";

export default async function VehiculosPage() {
  const currentUser = await requireUser();

  const [vehiculos, settings] = await Promise.all([
    prisma.vehiculo.findMany({
      where: { companyId: currentUser.companyId },
      orderBy: { fechaEntrada: "desc" },
      include: {
        consultas: { orderBy: { consultadoAt: "desc" }, take: 1 },
      },
    }),
    prisma.dgtSettings.findUnique({ where: { companyId: currentUser.companyId } }),
  ]);

  const demoMode = !isDgtConfigured(settings, "baseUrlConsultar");

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-8 w-full">
      <Nav userName={currentUser.name} />

      {demoMode && <DemoBanner />}

      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-neutral-300">Vehículos</h2>
        <Link
          href="/vehiculos/nuevo"
          className="text-sm bg-white text-black font-semibold rounded-lg px-3 py-1.5 hover:opacity-90 transition-opacity"
        >
          + Nuevo vehículo
        </Link>
      </div>

      <div className="border border-neutral-800 rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-neutral-900 text-left text-xs uppercase tracking-wide text-neutral-500">
              <th className="px-4 py-2.5 font-medium">Bastidor</th>
              <th className="px-4 py-2.5 font-medium">Matrícula</th>
              <th className="px-4 py-2.5 font-medium">Cliente</th>
              <th className="px-4 py-2.5 font-medium">Estado taller</th>
              <th className="px-4 py-2.5 font-medium">Estado financiero DGT</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-800">
            {vehiculos.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-neutral-500">
                  Todavía no hay vehículos. Da de alta el primero.
                </td>
              </tr>
            )}
            {vehiculos.map((vehiculo) => {
              const ultimaConsulta = vehiculo.consultas[0];
              const badge = estadoFinancieroBadge(ultimaConsulta?.estadoFinanciero);
              const tallerBadge = estadoTallerBadge(vehiculo.estadoTaller);
              return (
                <tr key={vehiculo.id} className="hover:bg-neutral-900/60 transition-colors">
                  <td className="px-4 py-3">
                    <Link href={`/vehiculos/${vehiculo.id}`} className="font-medium hover:underline">
                      {vehiculo.bastidor}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-neutral-300">{vehiculo.matricula || "—"}</td>
                  <td className="px-4 py-3 text-neutral-300">{vehiculo.clienteNombre || "—"}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${tallerBadge.className}`}>
                      {tallerBadge.label}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${badge.className}`}>
                      {badge.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
