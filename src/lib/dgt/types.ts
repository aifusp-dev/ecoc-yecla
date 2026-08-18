// Tipos basados en los swagger de la DGT (api-eeff-v1.0.0_consultar.yaml y
// api-eeff-v1.0.0_operaciones.yaml, ver /root/CONSULTA).

export type DatosUsuarioECOC = {
  nif: string;
  cif: string;
};

export type InfoErrorDTO = {
  codigoError: string;
  descripcionError?: string;
  descError?: string;
};

export type RespuestaErrorRestDTO = {
  infoErrores: InfoErrorDTO[];
};

export type ConsultarEstadoInput = {
  datosUsuario: DatosUsuarioECOC;
  bastidor: string;
  nive: string;
};

export type RespuestaConsultaEstadoDTO = {
  estadoFinanciero: string;
};

export type AnotarInput = {
  datosUsuario: DatosUsuarioECOC;
  tarjeta: { bastidor: string; nive: string };
  fir: { cif: string; marca: string };
  datos: {
    factura?: { numeroFactura?: string; fecha?: string; importe?: string };
    custodios?: {
      concesionario?: { cif?: string; ident?: string };
      financiera?: { cif?: string; ident?: string };
    };
  };
};

export type DatosHistoricoEITVDTO = {
  pos?: string | null;
  idCustodiaAnterior?: string | null;
  idCustodiaActual?: string | null;
  idCustodiaSiguiente?: string | null;
  idCustodiaFinal?: string | null;
  fecha?: string | null;
  custodiaAnterior?: string | null;
  custodiaActual?: string | null;
  custodiaSiguiente?: string | null;
  custodiaFinal?: string | null;
  denominacionEstadoFinancieroAnterior?: string | null;
  custodioAnteriorAnterior?: string | null;
  custodioActualAnterior?: string | null;
  custodioSiguienteAnterior?: string | null;
  custodioFinalAnterior?: string | null;
};

export type DatosSimpleEITVDTO = {
  carroceroCif?: string;
  carroceroAEntregarCif?: string;
  carroceroAEntregarRazonSocial?: string;
  carroceroEntregadoCif?: string;
  carroceroEntregadoRazonSocial?: string;
  denominacionEstadoFinanciero?: string;
  firMarca?: string;
  firmarca?: string;
  concesionarioClienteComercial?: string;
  entidadCredito?: string;
  custodioActual?: string;
  custodioSiguiente?: string;
  custodioAnterior?: string;
  custodioFinal?: string;
  estadoBastidor?: string;
  numeroFacturaMarca?: string;
  importeFacturaMarca?: string;
  fechaFacturaMarca?: string;
  numeroFacturaFinal?: string;
  importeFacturaFinal?: string;
  fechaFacturaFinal?: string;
  dninifNieClienteFinal?: string;
  motivo?: string;
  firCif?: string;
  idDatosTecnicos?: string;
  inscripcionFIR?: boolean;
  datosHistoricosITV?: DatosHistoricoEITVDTO;
  nombreApellidosClienteFinal?: (string | null)[];
  direccionCliente?: (string | null)[];
  baseeitvdto?: { bastidor?: string; nive?: string };
};

export type OperacionEITVRespuestaDTO = {
  accionesEITV?: string[];
  ficheroJustificanteRegistro?: string;
  datossimplesrespuestafiltradoeitv?: DatosSimpleEITVDTO;
};

export class DgtApiError extends Error {
  constructor(
    public readonly infoErrores: InfoErrorDTO[],
    public readonly httpStatus?: number
  ) {
    super(infoErrores.map((e) => e.descripcionError ?? e.descError ?? e.codigoError).join("; "));
    this.name = "DgtApiError";
  }
}

export class DgtNotConfiguredError extends Error {
  constructor() {
    super("La conexión con la DGT no está configurada (modo demo activo).");
    this.name = "DgtNotConfiguredError";
  }
}
