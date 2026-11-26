import * as chefService from "../../services/chefs.service.js"

export async function getChefs(req, res) {
    try {
        const chefs = await chefService.getChefs(req.query)
        res.status(200).json(chefs)
    } catch (error) {
        res.status(500).json({ message: "Error al traer los chefs" })
    }
}

export async function getChefById(req, res) {
    try {
        const id = req.params.id
        const chef = await chefService.getChefById(id)
        if (chef) res.status(200).json(chef)
        else res.status(404).json({ message: "Chef no encontrado" })
    } catch (error) {
        res.status(500).json({ message: "Error al obtener el chef" })
    }
}

export async function saveChef(req, res) {
    try {
        const chef = await chefService.saveChef(req.body)
        res.status(201).json(chef)
    } catch (error) {
        res.status(500).json({ message: "Error al agregar el chef" })
    }
}

export async function deleteChef(req, res) {
    try {
        const id = req.params.id
        const chef = await chefService.eliminarChef(id)
        if (chef) res.status(202).json(chef)
        else res.status(404).json({ message: "Chef no encontrado" })
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar el chef" })
    }
}

export async function replaceChef(req, res) {
    try {
        const id = req.params.id
        const chef = await chefService.reemplazarChef(req.body, id)
        if (chef) res.status(202).json(chef)
        else res.status(404).json({ message: "Chef no encontrado" })
    } catch (error) {
        res.status(500).json({ message: "Error al reemplazar el chef" })
    }
}

export async function updateChef(req, res) {
    try {
        const id = req.params.id
        const chef = await chefService.actualizarChef(req.body, id)
        if (chef) res.status(202).json(chef)
        else res.status(404).json({ message: "Chef no encontrado" })
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar el chef" })
    }
}