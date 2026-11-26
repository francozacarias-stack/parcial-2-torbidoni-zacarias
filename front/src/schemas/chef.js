import { z } from "zod"

export const chefSchema = z.object({
  name: z.string().trim().min(2, "Debe tener al menos 2 caracteres"),
  country: z.string().trim().min(2, "Debe tener al menos 2 caracteres"),
  specialty: z.string().trim().min(2, "Debe tener al menos 2 caracteres"),
  age: z.number("Ingresá una edad válida").positive("Debe ser un número positivo"),
  stars: z.string().min(1, "Seleccioná las estrellas Michelín"),
  image: z.string().optional().default(""),
  book: z.string().optional().default(""),
})