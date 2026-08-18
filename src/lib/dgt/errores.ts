// Códigos de error documentados en los manuales de la DGT (GUI-81037/81038/81039,
// tablas "Códigos de Error del Servicio"). No es exhaustivo para todos los errores de
// sistema (EEFF15xxx) que rara vez se ven en uso normal; para esos se usa el fallback
// con la descripcionError cruda que devuelve la DGT.
const MENSAJES: Record<string, string> = {
  EEFF02987: "El número de autorización es obligatorio.",
  EEFF02988: 'El campo "extranjero" solo puede tener los valores "Si" o "No".',
  EEFF02989: "Comprueba el formato del DNI del comprador o NIF del fabricante.",
  EEFF02990: "El CIF del fabricante es obligatorio.",
  EEFF02991: "El identificador es nulo o su formato es incorrecto.",
  EEFF02992: 'El estado es obligatorio: indica "Anulado" o "En vigor".',
  EEFF02993: "El registro a modificar no existe o el identificador es incorrecto.",
  EEFF02994: "El campo observaciones es obligatorio.",
  EEFF02995: "La fecha es obligatoria.",
  EEFF02996: "El número de placas a expedir es obligatorio.",
  EEFF02997: "El número de manipulador no existe o no está asociado a ese fabricante.",
  EEFF02998: "El número de homologación de placa es obligatorio.",
  EEFF02999: "El nombre del comprador es obligatorio.",
  EEFF03000: "El DNI es obligatorio.",
  EEFF03001: "El formato del NIVE no es el esperado.",
  EEFF03002: "El formato del bastidor no es el esperado.",
  EEFF03003: "La propiedad indicada debe contener algún valor.",
  EEFF03004: "La propiedad indicada debe ser un valor numérico.",
  EEFF03005: "La parte entera de la propiedad indicada excede el tamaño máximo.",
  EEFF03006: "La parte decimal de la propiedad indicada excede el tamaño máximo.",
  EEFF03007: "El campo indicado excede el número de caracteres permitido.",
  EEFF03009: "No se puede realizar la entrega sin anotar el siguiente custodio.",
  EEFF03010: "Formato incorrecto en número de documento.",
  EEFF03011: "El identificador indicado no es válido.",
  EEFF03012: "Solo se puede indicar un identificador por solicitud.",
  EEFF03013: "El número de homologación de placa adicional es obligatorio.",
  EEFF03014: "El DNI no puede tener más de 9 dígitos.",
  EEFF03015: "No se ha encontrado el NIVE para la matrícula/bastidor indicado.",
  EEFF03057: "La fecha indicada no tiene el formato YYYYMMDD.",
  EEFF05000: "El usuario no tiene los roles necesarios para realizar esta acción.",
  EEFF05001: "El usuario no tiene permisos sobre esta tarjeta eITV.",
  EEFF05007: "Falta la clave pública del certificado SSL.",
  EEFF05008: "La operación no está permitida para el estado actual de la tarjeta.",
  EEFF06042: "No se han enviado los datos del usuario en la petición.",
  EEFF07002: "No se ha encontrado la tarjeta eITV.",
  EEFF14004: "Ya existe en el sistema el número de manipulador para ese fabricante.",
  EEFF14005: "La fecha de compra no puede ser posterior a la actual.",
  EEFF14006: "La fecha de compra es obligatoria.",
};

export function friendlyDgtError(codigoError: string, fallback?: string): string {
  return MENSAJES[codigoError] ?? fallback ?? `Error de la DGT (${codigoError}).`;
}
