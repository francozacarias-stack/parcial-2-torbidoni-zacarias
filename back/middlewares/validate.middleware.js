import { chefSchema } from "../schemas/chef.js"
import { recetaSchema } from "../schemas/receta.js"
import { usuarioSchema } from "../schemas/usuario.js"

export async function chefValidate(req, res, next) {
    try {
        const chef = await chefSchema.parseAsync({
            ...req.body,
            age: parseInt(req.body.age)
        })
        req.body = chef
        next()
    } catch (errors) {
        const messages = errors.issues.map(error => `${error.path.length > 0 ? error.path : "JSON"}: ${error.message}`)
        res.status(400).json(messages)
    }
}

export async function recetaValidate(req, res, next) {
    try {
        const receta = await recetaSchema.parseAsync({
            ...req.body,
            prepTime: parseInt(req.body.prepTime),
            cookTime: parseInt(req.body.cookTime)
        })
        req.body = receta
        next()
    } catch (errors) {
        const messages = errors.issues.map(error => `${error.path.length > 0 ? error.path : "JSON"}: ${error.message}`)
        res.status(400).json(messages)
    }
}

export async function usuarioValidate(req, res, next) {
    try {
        const usuario = await usuarioSchema.parseAsync(req.body)
        req.body = usuario
        next()
    } catch (errors) {
        const messages = errors.issues.map(error => `${error.path.length > 0 ? error.path : "JSON"}: ${error.message}`)
        res.status(400).json(messages)
    }
}