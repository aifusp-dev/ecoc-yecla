import "server-only";
import { decryptSecret } from "@/lib/crypto";
import { mockAnotar, mockConsultarEstado } from "./mock";
import {
  DgtApiError,
  DgtNotConfiguredError,
  type AnotarInput,
  type ConsultarEstadoInput,
  type OperacionEITVRespuestaDTO,
  type RespuestaConsultaEstadoDTO,
  type RespuestaErrorRestDTO,
} from "./types";

export type DgtSettingsLike = {
  baseUrlConsultar: string | null;
  baseUrlOperaciones: string | null;
  dgtUsuario: string | null;
  dgtPasswordEnc: string | null;
};

export type DgtCallResult<T> =
  | { ok: true; demo: boolean; data: T }
  | { ok: false; demo: boolean; codigoError: string; descripcionError?: string };

function isConfigured(
  settings: DgtSettingsLike | null,
  urlField: "baseUrlConsultar" | "baseUrlOperaciones"
): settings is DgtSettingsLike & { dgtUsuario: string; dgtPasswordEnc: string } {
  if (!settings) return false;
  return Boolean(settings[urlField] && settings.dgtUsuario && settings.dgtPasswordEnc);
}

async function postJson<TResponse>(
  baseUrl: string,
  path: string,
  usuario: string,
  passwordEnc: string,
  body: unknown
): Promise<TResponse> {
  const password = decryptSecret(passwordEnc);
  const auth = Buffer.from(`${usuario}:${password}`).toString("base64");

  let response: Response;
  try {
    response = await fetch(`${baseUrl.replace(/\/$/, "")}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json;charset=UTF-8",
        Authorization: `Basic ${auth}`,
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15000),
    });
  } catch (cause) {
    throw new DgtApiError([
      { codigoError: "CONEXION", descripcionError: "No se ha podido conectar con la DGT." },
    ]);
  }

  if (!response.ok) {
    let parsed: RespuestaErrorRestDTO | null = null;
    try {
      parsed = (await response.json()) as RespuestaErrorRestDTO;
    } catch {
      // respuesta no-JSON, se cae al mensaje genérico de abajo
    }
    if (parsed?.infoErrores?.length) {
      throw new DgtApiError(parsed.infoErrores, response.status);
    }
    throw new DgtApiError(
      [{ codigoError: `HTTP_${response.status}`, descripcionError: response.statusText }],
      response.status
    );
  }

  return (await response.json()) as TResponse;
}

export async function consultarEstado(
  settings: DgtSettingsLike | null,
  input: ConsultarEstadoInput
): Promise<DgtCallResult<RespuestaConsultaEstadoDTO>> {
  if (!isConfigured(settings, "baseUrlConsultar")) {
    return { ok: true, demo: true, data: mockConsultarEstado(input) };
  }

  try {
    const data = await postJson<RespuestaConsultaEstadoDTO>(
      settings.baseUrlConsultar!,
      "/estado",
      settings.dgtUsuario!,
      settings.dgtPasswordEnc!,
      input
    );
    return { ok: true, demo: false, data };
  } catch (error) {
    if (error instanceof DgtApiError) {
      const first = error.infoErrores[0];
      return {
        ok: false,
        demo: false,
        codigoError: first?.codigoError ?? "DESCONOCIDO",
        descripcionError: first?.descripcionError ?? first?.descError,
      };
    }
    throw error;
  }
}

export async function anotar(
  settings: DgtSettingsLike | null,
  input: AnotarInput
): Promise<DgtCallResult<OperacionEITVRespuestaDTO>> {
  if (!isConfigured(settings, "baseUrlOperaciones")) {
    return { ok: true, demo: true, data: mockAnotar(input) };
  }

  try {
    const data = await postJson<OperacionEITVRespuestaDTO>(
      settings.baseUrlOperaciones!,
      "/operaciones/anotar",
      settings.dgtUsuario!,
      settings.dgtPasswordEnc!,
      { ...input, codigoOperacion: "EEFF_ANOTACION" }
    );
    return { ok: true, demo: false, data };
  } catch (error) {
    if (error instanceof DgtApiError) {
      const first = error.infoErrores[0];
      return {
        ok: false,
        demo: false,
        codigoError: first?.codigoError ?? "DESCONOCIDO",
        descripcionError: first?.descripcionError ?? first?.descError,
      };
    }
    throw error;
  }
}

export function isDgtConfigured(
  settings: DgtSettingsLike | null,
  urlField: "baseUrlConsultar" | "baseUrlOperaciones"
): boolean {
  return isConfigured(settings, urlField);
}

export { DgtNotConfiguredError };
