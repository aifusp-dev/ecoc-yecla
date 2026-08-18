import Link from "next/link";

export function DemoBanner() {
  return (
    <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200 flex items-center justify-between gap-4">
      <span>
        <strong>Modo demo:</strong> las credenciales de la DGT aún no están configuradas.
        Las consultas y anotaciones se simulan con datos de ejemplo.
      </span>
      <Link href="/ajustes" className="shrink-0 underline hover:text-amber-100">
        Configurar ahora
      </Link>
    </div>
  );
}
