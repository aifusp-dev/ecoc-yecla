// Los 11 valores posibles de estadoFinanciero documentados en el manual
// "GUI-81038 Consulta estado tarjetas ECOC" (apartado 3.1.1).
export const ESTADOS_FINANCIEROS = [
  "INICIAL",
  "CUSTODIANDOSE",
  "LIBERADA",
  "TRAMITANDOSE",
  "ERROR",
  "DEVOLVIENDOSE",
  "RETROCEDIENDOSE",
  "ACEPTADA",
  "BLOQUEADA",
  "FINANCIANDOSE",
  "RETROCEDIENDOSE_FIR",
] as const;

export type EstadoFinanciero = (typeof ESTADOS_FINANCIEROS)[number];

type Badge = { label: string; className: string };

const BADGES: Record<string, Badge> = {
  INICIAL: { label: "Inicial", className: "bg-neutral-800 text-neutral-300" },
  CUSTODIANDOSE: { label: "Custodiándose", className: "bg-blue-500/15 text-blue-300" },
  LIBERADA: { label: "Liberada", className: "bg-emerald-500/15 text-emerald-300" },
  TRAMITANDOSE: { label: "Tramitándose", className: "bg-amber-500/15 text-amber-300" },
  ERROR: { label: "Error", className: "bg-red-500/15 text-red-300" },
  DEVOLVIENDOSE: { label: "Devolviéndose", className: "bg-orange-500/15 text-orange-300" },
  RETROCEDIENDOSE: { label: "Retrocediéndose", className: "bg-orange-500/15 text-orange-300" },
  ACEPTADA: { label: "Aceptada", className: "bg-emerald-500/15 text-emerald-300" },
  BLOQUEADA: { label: "Bloqueada", className: "bg-red-500/15 text-red-300" },
  FINANCIANDOSE: { label: "Financiándose", className: "bg-blue-500/15 text-blue-300" },
  RETROCEDIENDOSE_FIR: { label: "Retrocediéndose (FIR)", className: "bg-orange-500/15 text-orange-300" },
};

export function estadoFinancieroBadge(estado: string | null | undefined): Badge {
  if (!estado) return { label: "Sin consultar", className: "bg-neutral-800 text-neutral-400" };
  return BADGES[estado] ?? { label: estado, className: "bg-neutral-800 text-neutral-300" };
}

const ESTADO_TALLER_BADGES: Record<string, Badge> = {
  PENDIENTE: { label: "Pendiente", className: "bg-neutral-800 text-neutral-300" },
  EN_PROCESO: { label: "En proceso", className: "bg-amber-500/15 text-amber-300" },
  TERMINADO: { label: "Terminado", className: "bg-blue-500/15 text-blue-300" },
  ENTREGADO: { label: "Entregado", className: "bg-emerald-500/15 text-emerald-300" },
};

export function estadoTallerBadge(estado: string): Badge {
  return ESTADO_TALLER_BADGES[estado] ?? { label: estado, className: "bg-neutral-800 text-neutral-300" };
}
