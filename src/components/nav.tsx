import Link from "next/link";
import { logout } from "@/app/actions/auth";

export function Nav({ userName }: { userName: string }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-xl font-bold tracking-tight">eCOC Carrocerias Yecla</h1>
        <p className="text-sm text-neutral-400">Hola, {userName}</p>
      </div>
      <div className="flex items-center gap-4 text-sm">
        <Link href="/vehiculos" className="text-neutral-300 hover:text-white">
          Vehículos
        </Link>
        <Link href="/ajustes" className="text-neutral-300 hover:text-white">
          Ajustes DGT
        </Link>
        <Link href="/usuarios" className="text-neutral-300 hover:text-white">
          Usuarios
        </Link>
        <form action={logout}>
          <button type="submit" className="text-neutral-400 hover:text-white">
            Cerrar sesión
          </button>
        </form>
      </div>
    </div>
  );
}
