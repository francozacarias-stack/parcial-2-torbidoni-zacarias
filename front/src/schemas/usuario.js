import { z } from "zod"

export const usuarioSchema = z.object({
  name: z.string().trim().min(3, "Debe tener al menos 3 caracteres"),
  username: z.string().trim().min(3, "Debe tener al menos 3 caracteres"),
  email: z.email("El campo email es obligatorio y tiene que ser un mail válido"),
  password: z.string()
    .min(8, "La contraseña debe tener al menos 8 caracteres")
    .regex(/[A-Z]/, "Debe tener una letra mayúscula")
    .regex(/[a-z]/, "Debe tener una letra minúscula")
    .regex(/[0-9]/, "Debe tener un número")
    .regex(/[@#!~%/()=]/, "Debe tener un símbolo @#!~%/()="),
  passwordConfirm: z.string().min(1, "Confirmá tu contraseña"),
}).refine((data) => data.password === data.passwordConfirm, {
  message: "Las contraseñas no coinciden",
  path: ["passwordConfirm"],
})

export const loginSchema = z.object({
  email: z.email("Ingresá un email válido"),
  password: z.string().min(1, "La contraseña es obligatoria"),
})