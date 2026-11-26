import { z } from "zod"

export const recetaSchema = z.object({
    name: z.string("El campo plato es obligatorio").min(2, "Debe tener al menos 2 caracteres"),
    country: z.string("El campo país es obligatorio").min(2, "Debe tener al menos 2 caracteres"),
    category: z.string("El campo categoría es obligatorio"),
    type: z.enum(["Vegetariano", "No Vegetariano"], "El tipo debe ser Vegetariano o No Vegetariano"),
    difficulty: z.enum(["Fácil", "Media", "Difícil"], "La dificultad debe ser Fácil, Media o Difícil"),
    prepTime: z.number("El tiempo de preparación es obligatorio").min(0, "No puede ser negativo"),
    cookTime: z.number("El tiempo de cocción es obligatorio").min(0, "No puede ser negativo"),
    image: z.string().optional().default(""),
    recetaUrl: z.string().optional().default(""),
    description: z.string("La descripción es obligatoria").min(5, "Debe tener al menos 5 caracteres"),
    tags: z.any().optional()
}, "JSON invalido")