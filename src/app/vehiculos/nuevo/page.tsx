import Link from "next/link";
import { requireUser } from "@/lib/dal";
import { VehiculoForm } from "./vehiculo-form";

export const dynamic = "force-dynamic";

export default async function NuevoVehiculoPage() {
  const currentUser = await requireUser();

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 space-y-8 w-full">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight">Nuevo vehículo</h1>
          <p className="text-sm text-neutral-400">Hola, {currentUser.name}</p>
        </div>
        <Link href="/vehiculos" className="text-sm text-neutral-400 hover:text-neutral-200">
          Volver
        </Link>
      </div>

      <VehiculoForm />
    </div>
  );
}
