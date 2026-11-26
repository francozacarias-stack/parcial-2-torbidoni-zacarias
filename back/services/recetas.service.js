import { ObjectId, MongoClient } from "mongodb"
import dotenv from "dotenv"

dotenv.config()

const client = new MongoClient(process.env.MONGO_URI)
const db = client.db(process.env.DB_NAME)

export async function getRecetas(filtros = {}) {
    const filter = { eliminado: { $ne: true } }
    const page = parseInt(filtros?.page || 1)
    const limit = parseInt(filtros?.limit || 12)
    const skip = (page - 1) * limit

    if (filtros.country) filter.country = filtros.country
    if (filtros.type) filter.type = filtros.type
    if (filtros.difficulty) filter.difficulty = filtros.difficulty

    const sortBy = filtros.sort_by || "name"
    const sortOrder = filtros.sort_order == "asc" ? -1 : 1
    const sortOptions = { [sortBy]: sortOrder }

    if (filtros.plato) filter.name = { $regex: filtros.plato, $options: 'i' }

    const collection = db.collection("platos")
    const total = await collection.countDocuments(filter)

    const platos = await collection
        .find(filter)
        .sort(sortOptions)
        .skip(skip)
        .limit(limit)
        .toArray()

    return {
        platos,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
    }
}

export async function getRecetasById(id) {
    const plato = await db.collection("platos").findOne({ _id: new ObjectId(id) })
    return plato
}

export async function guardarReceta(receta) {
    if (typeof receta.tags === "string") {
        receta.tags = receta.tags.split(",").map(tag => tag.trim()).filter(Boolean)
    }
    await db.collection("platos").insertOne(receta)
    return receta
}

export async function reemplazarReceta(receta, id) {
    if (typeof receta.tags === "string") {
        receta.tags = receta.tags.split(",").map(tag => tag.trim()).filter(Boolean)
    }
    await db.collection("platos").updateOne(
        { _id: new ObjectId(id) },
        { $set: receta }
    )
    return await getRecetasById(id)
}

export async function actualizarReceta(receta, id) {
    if (typeof receta.tags === "string") {
        receta.tags = receta.tags.split(",").map(tag => tag.trim()).filter(Boolean)
    }
    await db.collection("platos").updateOne(
        { _id: new ObjectId(id) },
        { $set: receta }
    )
    return await getRecetasById(id)
}

export async function eliminarReceta(id) {
    const plato = await getRecetasById(id)
    if (!plato) return null
    await db.collection("platos").deleteOne({ _id: new ObjectId(id) })
    return plato
}