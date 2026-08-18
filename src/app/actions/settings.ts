"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/dal";
import { encryptSecret } from "@/lib/crypto";
import { SettingsFormSchema, type SettingsFormState } from "@/lib/definitions";

export async function guardarAjustesDgt(
  _state: SettingsFormState,
  formData: FormData
): Promise<SettingsFormState> {
  const currentUser = await requireUser();

  const validatedFields = SettingsFormSchema.safeParse({
    nifSolicitante: formData.get("nifSolicitante"),
    cifSolicitante: formData.get("cifSolicitante"),
    entorno: formData.get("entorno"),
    baseUrlConsultar: formData.get("baseUrlConsultar"),
    baseUrlOperaciones: formData.get("baseUrlOperaciones"),
    dgtUsuario: formData.get("dgtUsuario"),
    dgtPassword: formData.get("dgtPassword"),
  });

  if (!validatedFields.success) {
    return { errors: validatedFields.error.flatten().fieldErrors };
  }

  const { nifSolicitante, cifSolicitante, entorno, baseUrlConsultar, baseUrlOperaciones, dgtUsuario, dgtPassword } =
    validatedFields.data;

  const existing = await prisma.dgtSettings.findUnique({
    where: { companyId: currentUser.companyId },
  });

  await prisma.dgtSettings.upsert({
    where: { companyId: currentUser.companyId },
    create: {
      companyId: currentUser.companyId,
      nifSolicitante,
      cifSolicitante,
      entorno,
      baseUrlConsultar: baseUrlConsultar || null,
      baseUrlOperaciones: baseUrlOperaciones || null,
      dgtUsuario: dgtUsuario || null,
      dgtPasswordEnc: dgtPassword ? encryptSecret(dgtPassword) : null,
    },
    update: {
      nifSolicitante,
      cifSolicitante,
      entorno,
      baseUrlConsultar: baseUrlConsultar || null,
      baseUrlOperaciones: baseUrlOperaciones || null,
      dgtUsuario: dgtUsuario || null,
      // Si el campo de contraseña se deja en blanco al editar, se conserva la
      // contraseña cifrada ya guardada (para no pedirla de nuevo en cada edición).
      dgtPasswordEnc: dgtPassword ? encryptSecret(dgtPassword) : existing?.dgtPasswordEnc ?? null,
    },
  });

  revalidatePath("/ajustes");
  return { success: true, message: "Ajustes guardados correctamente." };
}
