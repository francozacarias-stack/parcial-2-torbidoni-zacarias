import { z } from "zod"

export const chefSchema = z.object({
    name: z.string("El campo nombre es obligatorio").min(2, "Debe tener al menos 2 caracteres"),
    country: z.string("El campo país es obligatorio").min(2, "Debe tener al menos 2 caracteres"),
    specialty: z.string("El plato de especialidad es obligatorio").min(2, "Debe tener al menos 2 caracteres"),
    age: z.number("El campo edad es obligatorio").positive("Debe ser un número positivo"),
    stars: z.string("El campo estrellas Michelín es obligatorio"),
    image: z.string().optional().default(""),
    book: z.string().optional().default("")
}, "JSON invalido")