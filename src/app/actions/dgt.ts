"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/dal";
import { anotar, consultarEstado } from "@/lib/dgt/client";
import { friendlyDgtError } from "@/lib/dgt/errores";
import { AnotarFormSchema, type AnotarFormState } from "@/lib/definitions";
import type { Prisma } from "@/generated/prisma/client";

async function loadVehiculo(vehiculoId: string, companyId: string) {
  const vehiculo = await prisma.vehiculo.findUnique({
    where: { id: vehiculoId, companyId },
  });
  if (!vehiculo) throw new Error("Vehículo no encontrado.");
  return vehiculo;
}

export async function consultarEstadoVehiculo(vehiculoId: string) {
  const currentUser = await requireUser();
  const vehiculo = await loadVehiculo(vehiculoId, currentUser.companyId);

  const settings = await prisma.dgtSettings.findUnique({
    where: { companyId: currentUser.companyId },
  });

  const result = await consultarEstado(settings, {
    datosUsuario: {
      nif: currentUser.email,
      cif: settings?.cifSolicitante ?? "",
    },
    bastidor: vehiculo.bastidor,
    nive: vehiculo.nive,
  });

  if (result.ok) {
    await prisma.consultaEstado.create({
      data: {
        vehiculoId,
        estadoFinanciero: result.data.estadoFinanciero,
        demo: result.demo,
        consultadoById: currentUser.id,
      },
    });
  } else {
    await prisma.consultaEstado.create({
      data: {
        vehiculoId,
        errorCodigo: result.codigoError,
        errorDescripcion: friendlyDgtError(result.codigoError, result.descripcionError),
        demo: result.demo,
        consultadoById: currentUser.id,
      },
    });
  }

  revalidatePath(`/vehiculos/${vehiculoId}`);
  revalidatePath("/vehiculos");
}

export async function anotarVehiculo(
  vehiculoId: string,
  _state: AnotarFormState,
  formData: FormData
): Promise<AnotarFormState> {
  const currentUser = await requireUser();
  const vehiculo = await loadVehiculo(vehiculoId, currentUser.companyId);

  const validatedFields = AnotarFormSchema.safeParse({
    firCif: formData.get("firCif"),
    firMarca: formData.get("firMarca"),
    facturaNumero: formData.get("facturaNumero"),
    facturaFecha: formData.get("facturaFecha"),
    facturaImporte: formData.get("facturaImporte"),
    concesionarioCif: formData.get("concesionarioCif"),
    concesionarioIdent: formData.get("concesionarioIdent"),
    financieraCif: formData.get("financieraCif"),
    financieraIdent: formData.get("financieraIdent"),
  });

  if (!validatedFields.success) {
    return { errors: validatedFields.error.flatten().fieldErrors };
  }

  const data = validatedFields.data;

  if (!data.concesionarioCif && !data.financieraCif) {
    return { message: "Indica al menos un custodio: concesionario o financiera." };
  }

  const settings = await prisma.dgtSettings.findUnique({
    where: { companyId: currentUser.companyId },
  });

  const result = await anotar(settings, {
    datosUsuario: {
      nif: currentUser.email,
      cif: settings?.cifSolicitante ?? "",
    },
    tarjeta: { bastidor: vehiculo.bastidor, nive: vehiculo.nive },
    fir: { cif: data.firCif, marca: data.firMarca },
    datos: {
      factura: {
        numeroFactura: data.facturaNumero || undefined,
        fecha: data.facturaFecha || undefined,
        importe: data.facturaImporte || undefined,
      },
      custodios: {
        concesionario: data.concesionarioCif
          ? { cif: data.concesionarioCif, ident: data.concesionarioIdent || undefined }
          : undefined,
        financiera: data.financieraCif
          ? { cif: data.financieraCif, ident: data.financieraIdent || undefined }
          : undefined,
      },
    },
  });

  if (result.ok) {
    await prisma.anotacion.create({
      data: {
        vehiculoId,
        facturaNumero: data.facturaNumero || null,
        facturaFecha: data.facturaFecha || null,
        facturaImporte: data.facturaImporte || null,
        concesionarioCif: data.concesionarioCif || null,
        concesionarioIdent: data.concesionarioIdent || null,
        financieraCif: data.financieraCif || null,
        financieraIdent: data.financieraIdent || null,
        respuesta: result.data as unknown as Prisma.InputJsonValue,
        demo: result.demo,
        realizadoById: currentUser.id,
      },
    });
  } else {
    await prisma.anotacion.create({
      data: {
        vehiculoId,
        facturaNumero: data.facturaNumero || null,
        facturaFecha: data.facturaFecha || null,
        facturaImporte: data.facturaImporte || null,
        concesionarioCif: data.concesionarioCif || null,
        concesionarioIdent: data.concesionarioIdent || null,
        financieraCif: data.financieraCif || null,
        financieraIdent: data.financieraIdent || null,
        errorCodigo: result.codigoError,
        errorDescripcion: friendlyDgtError(result.codigoError, result.descripcionError),
        demo: result.demo,
        realizadoById: currentUser.id,
      },
    });
    revalidatePath(`/vehiculos/${vehiculoId}`);
    return { message: friendlyDgtError(result.codigoError, result.descripcionError) };
  }

  revalidatePath(`/vehiculos/${vehiculoId}`);
  revalidatePath("/vehiculos");
  return { success: true };
}
