import Link from "next/link";
import { requireUser } from "@/lib/dal";
import { prisma } from "@/lib/db";
import { SettingsForm } from "./settings-form";

export const dynamic = "force-dynamic";

export default async function AjustesPage() {
  const currentUser = await requireUser();

  const settings = await prisma.dgtSettings.findUnique({
    where: { companyId: currentUser.companyId },
  });

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 space-y-8 w-full">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight">Ajustes DGT</h1>
          <p className="text-sm text-neutral-400">
            Credenciales y URLs de conexión con la API de la DGT (eCOC/eITV)
          </p>
        </div>
        <Link href="/vehiculos" className="text-sm text-neutral-400 hover:text-neutral-200">
          Volver
        </Link>
      </div>

      <div className="rounded-lg border border-neutral-800 bg-neutral-900/40 px-4 py-3 text-sm text-neutral-400">
        Mientras no rellenes usuario, contraseña y URLs, la app funciona en{" "}
        <strong className="text-neutral-200">modo demo</strong> con datos simulados. Los datos que
        recibas de la DGT (grupos LDAP <code>EITV_CONSULTA</code> / <code>EEFF_DGT</code>) van aquí.
      </div>

      <SettingsForm
        initial={{
          nifSolicitante: settings?.nifSolicitante ?? "",
          cifSolicitante: settings?.cifSolicitante ?? "",
          entorno: settings?.entorno ?? "INTEGRACION",
          baseUrlConsultar: settings?.baseUrlConsultar ?? "",
          baseUrlOperaciones: settings?.baseUrlOperaciones ?? "",
          dgtUsuario: settings?.dgtUsuario ?? "",
          tienePassword: Boolean(settings?.dgtPasswordEnc),
        }}
      />
    </div>
  );
}
