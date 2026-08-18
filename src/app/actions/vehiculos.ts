"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/dal";
import { EstadoTallerSchema, VehiculoFormSchema, type VehiculoFormState } from "@/lib/definitions";

export async function crearVehiculo(
  _state: VehiculoFormState,
  formData: FormData
): Promise<VehiculoFormState> {
  const currentUser = await requireUser();

  const validatedFields = VehiculoFormSchema.safeParse({
    bastidor: formData.get("bastidor"),
    nive: formData.get("nive"),
    matricula: formData.get("matricula"),
    clienteNombre: formData.get("clienteNombre"),
    clienteCif: formData.get("clienteCif"),
    fechaEntrada: formData.get("fechaEntrada"),
    notas: formData.get("notas"),
    estadoTaller: formData.get("estadoTaller"),
  });

  if (!validatedFields.success) {
    return { errors: validatedFields.error.flatten().fieldErrors };
  }

  const { bastidor, nive, matricula, clienteNombre, clienteCif, fechaEntrada, notas, estadoTaller } =
    validatedFields.data;

  const existing = await prisma.vehiculo.findUnique({
    where: { companyId_nive: { companyId: currentUser.companyId, nive } },
    select: { id: true },
  });
  if (existing) {
    return { message: "Ya existe un vehículo dado de alta con ese NIVE." };
  }

  const vehiculo = await prisma.vehiculo.create({
    data: {
      companyId: currentUser.companyId,
      bastidor,
      nive,
      matricula: matricula || null,
      clienteNombre: clienteNombre || null,
      clienteCif: clienteCif || null,
      fechaEntrada: new Date(fechaEntrada),
      notas: notas || null,
      estadoTaller,
      createdById: currentUser.id,
    },
    select: { id: true },
  });

  revalidatePath("/vehiculos");
  redirect(`/vehiculos/${vehiculo.id}`);
}

export async function actualizarEstadoTaller(vehiculoId: string, estadoTallerInput: string) {
  const currentUser = await requireUser();
  const estadoTaller = EstadoTallerSchema.parse(estadoTallerInput);

  await prisma.vehiculo.update({
    where: { id: vehiculoId, companyId: currentUser.companyId },
    data: { estadoTaller },
  });

  revalidatePath("/vehiculos");
  revalidatePath(`/vehiculos/${vehiculoId}`);
}
