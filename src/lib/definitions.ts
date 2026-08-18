import * as z from "zod";

export const BootstrapFormSchema = z.object({
  companyName: z
    .string()
    .trim()
    .min(2, { error: "El nombre de la empresa debe tener al menos 2 caracteres." }),
  name: z.string().trim().min(2, { error: "El nombre debe tener al menos 2 caracteres." }),
  email: z.email({ error: "Introduce un email válido." }).trim(),
  password: z.string().min(8, { error: "La contraseña debe tener al menos 8 caracteres." }),
});

export const LoginFormSchema = z.object({
  email: z.email({ error: "Introduce un email válido." }).trim(),
  password: z.string().min(1, { error: "Introduce tu contraseña." }),
});

export const TeammateFormSchema = z.object({
  name: z.string().trim().min(2, { error: "El nombre debe tener al menos 2 caracteres." }),
  email: z.email({ error: "Introduce un email válido." }).trim(),
  password: z.string().min(8, { error: "La contraseña debe tener al menos 8 caracteres." }),
});

export type AuthFormState =
  | {
      errors?: {
        companyName?: string[];
        name?: string[];
        email?: string[];
        password?: string[];
      };
      message?: string;
    }
  | undefined;

export const EstadoTallerSchema = z.enum(["PENDIENTE", "EN_PROCESO", "TERMINADO", "ENTREGADO"]);
export type EstadoTallerValue = z.infer<typeof EstadoTallerSchema>;

const bastidorRegex = /^[A-HJ-NPR-Z0-9]{5,17}$/i;

export const VehiculoFormSchema = z.object({
  bastidor: z
    .string()
    .trim()
    .toUpperCase()
    .min(5, { error: "El bastidor no es válido." })
    .max(17, { error: "El bastidor no puede superar los 17 caracteres." })
    .regex(bastidorRegex, { error: "El bastidor solo puede contener letras y números." }),
  nive: z
    .string()
    .trim()
    .min(4, { error: "El NIVE no es válido." })
    .max(64, { error: "El NIVE no puede superar los 64 caracteres." }),
  matricula: z.string().trim().max(20).optional().or(z.literal("")),
  clienteNombre: z.string().trim().max(200).optional().or(z.literal("")),
  clienteCif: z.string().trim().max(20).optional().or(z.literal("")),
  fechaEntrada: z.string().trim().min(1, { error: "La fecha de entrada es obligatoria." }),
  notas: z.string().trim().max(2000).optional().or(z.literal("")),
  estadoTaller: EstadoTallerSchema,
});

export type VehiculoFormState =
  | {
      errors?: Partial<Record<keyof z.infer<typeof VehiculoFormSchema>, string[]>>;
      message?: string;
    }
  | undefined;

export const AnotarFormSchema = z.object({
  firCif: z.string().trim().min(1, { error: "El CIF del FIR es obligatorio." }),
  firMarca: z.string().trim().min(1, { error: "La marca del FIR es obligatoria." }),
  facturaNumero: z.string().trim().max(60).optional().or(z.literal("")),
  facturaFecha: z.string().trim().max(20).optional().or(z.literal("")),
  facturaImporte: z.string().trim().max(30).optional().or(z.literal("")),
  concesionarioCif: z.string().trim().max(20).optional().or(z.literal("")),
  concesionarioIdent: z.string().trim().max(60).optional().or(z.literal("")),
  financieraCif: z.string().trim().max(20).optional().or(z.literal("")),
  financieraIdent: z.string().trim().max(60).optional().or(z.literal("")),
});

export type AnotarFormState =
  | {
      errors?: Partial<Record<keyof z.infer<typeof AnotarFormSchema>, string[]>>;
      message?: string;
      success?: boolean;
    }
  | undefined;

export const SettingsFormSchema = z.object({
  nifSolicitante: z.string().trim().min(1, { error: "El NIF es obligatorio." }),
  cifSolicitante: z.string().trim().min(1, { error: "El CIF es obligatorio." }),
  entorno: z.enum(["INTEGRACION", "PRODUCCION"]),
  baseUrlConsultar: z.string().trim().max(300).optional().or(z.literal("")),
  baseUrlOperaciones: z.string().trim().max(300).optional().or(z.literal("")),
  dgtUsuario: z.string().trim().max(200).optional().or(z.literal("")),
  dgtPassword: z.string().trim().max(200).optional().or(z.literal("")),
});

export type SettingsFormState =
  | {
      errors?: Partial<Record<keyof z.infer<typeof SettingsFormSchema>, string[]>>;
      message?: string;
      success?: boolean;
    }
  | undefined;
