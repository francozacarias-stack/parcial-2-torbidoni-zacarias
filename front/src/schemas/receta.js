import { z } from "zod"

export const recetaSchema = z.object({
  name: z.string().trim().min(2, "Debe tener al menos 2 caracteres"),
  country: z.string().trim().min(2, "Debe tener al menos 2 caracteres"),
  category: z.string().min(1, "Seleccioná un tipo de plato"),
  type: z.string().min(1, "Seleccioná un tipo"),
  difficulty: z.string().min(1, "Seleccioná una dificultad"),
  prepTime: z.number("Ingresá un número válido").min(0, "No puede ser negativo"),
  cookTime: z.number("Ingresá un número válido").min(0, "No puede ser negativo"),
  image: z.string().optional().default(""),
  recetaUrl: z.string().optional().default(""),
  description: z.string().trim().min(5, "Debe tener al menos 5 caracteres"),
  tags: z.any().optional(),
})