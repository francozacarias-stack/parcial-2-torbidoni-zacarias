import { ObjectId, MongoClient } from "mongodb"
import dotenv from "dotenv"

dotenv.config()

const client = new MongoClient(process.env.MONGO_URI)
const db = client.db(process.env.DB_NAME)

export async function getChefs(filtros = {}) {
    const filter = { eliminado: { $ne: true } }
    if (filtros.country) filter.country = filtros.country
    if (filtros.name) filter.name = { $regex: filtros.name, $options: "i" }

    return await db.collection("chefs").find(filter).toArray()
}

export async function getChefById(id) {
    return await db.collection("chefs").findOne({ _id: new ObjectId(id) })
}

export async function saveChef(chef) {
    await db.collection("chefs").insertOne(chef)
    return chef
}

export async function reemplazarChef(chef, id) {
    await db.collection("chefs").replaceOne(
        { _id: new ObjectId(id) },
        chef
    )
    return { _id: id, ...chef }
}

export async function actualizarChef(chef, id) {
    await db.collection("chefs").updateOne(
        { _id: new ObjectId(id) },
        { $set: chef }
    )
    return await getChefById(id)
}

export async function eliminarChef(id) {
    const chef = await getChefById(id)
    await db.collection("chefs").updateOne(
        { _id: new ObjectId(id) },
        { $set: { eliminado: true } }
    )
    return chef
}