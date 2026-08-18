import { ESTADOS_FINANCIEROS } from "./estados";
import type {
  AnotarInput,
  ConsultarEstadoInput,
  DatosSimpleEITVDTO,
  OperacionEITVRespuestaDTO,
  RespuestaConsultaEstadoDTO,
} from "./types";

// Modo demo: se usa mientras DgtSettings no tenga baseUrl/usuario/password
// configurados, para poder probar el flujo completo de la app antes de que la DGT
// entregue las credenciales reales (integración prevista para noviembre).

function hashToIndex(input: string, mod: number): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash % mod;
}

export function mockConsultarEstado(input: ConsultarEstadoInput): RespuestaConsultaEstadoDTO {
  const idx = hashToIndex(`${input.bastidor}:${input.nive}`, ESTADOS_FINANCIEROS.length);
  return { estadoFinanciero: ESTADOS_FINANCIEROS[idx] };
}

export function mockAnotar(input: AnotarInput): OperacionEITVRespuestaDTO {
  const datos: DatosSimpleEITVDTO = {
    firCif: input.fir.cif,
    firMarca: input.fir.marca,
    denominacionEstadoFinanciero: "CUSTODIÁNDOSE (demo)",
    estadoBastidor: "FINANCIADA (demo)",
    custodioActual: `${input.fir.marca} - ${input.fir.cif}`,
    custodioSiguiente: input.datos.custodios?.financiera
      ? `Financiera demo - ${input.datos.custodios.financiera.cif ?? ""}`
      : input.datos.custodios?.concesionario
        ? `Concesionario demo - ${input.datos.custodios.concesionario.cif ?? ""}`
        : "",
    custodioAnterior: "",
    custodioFinal: "Cliente final demo",
    concesionarioClienteComercial: input.datos.custodios?.concesionario?.cif
      ? `Concesionario demo (${input.datos.custodios.concesionario.cif})`
      : undefined,
    entidadCredito: input.datos.custodios?.financiera?.cif
      ? `Financiera demo (${input.datos.custodios.financiera.cif})`
      : undefined,
    numeroFacturaMarca: input.datos.factura?.numeroFactura,
    importeFacturaMarca: input.datos.factura?.importe,
    fechaFacturaMarca: input.datos.factura?.fecha,
    baseeitvdto: { bastidor: input.tarjeta.bastidor, nive: input.tarjeta.nive },
    datosHistoricosITV: {
      pos: null,
      idCustodiaAnterior: null,
      idCustodiaActual: null,
      idCustodiaSiguiente: null,
      idCustodiaFinal: null,
      fecha: null,
      custodiaAnterior: null,
      custodiaActual: null,
      custodiaSiguiente: null,
      custodiaFinal: null,
      denominacionEstadoFinancieroAnterior: "",
      custodioAnteriorAnterior: "",
      custodioActualAnterior: "",
      custodioSiguienteAnterior: "",
      custodioFinalAnterior: "",
    },
    nombreApellidosClienteFinal: [null, null, null],
    direccionCliente: [null, null, null, null, null, null, null, null, null, null],
  };

  return {
    accionesEITV: ["2", "3", "5"],
    ficheroJustificanteRegistro: "Tk8gQVBMSUNB",
    datossimplesrespuestafiltradoeitv: datos,
  };
}
