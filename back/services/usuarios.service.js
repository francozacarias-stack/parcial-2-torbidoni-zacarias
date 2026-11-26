import { ObjectId, MongoClient } from "mongodb"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"

dotenv.config()

const client = new MongoClient(process.env.MONGO_URI)
const db = client.db(process.env.DB_NAME)

export async function getUsers() {
    const usuarios = await db.collection("usuarios").find({}, { projection: { password: 0 } }).toArray()
    return usuarios
}

export async function saveUser(usuario) {
    const existe = await db.collection("usuarios").findOne({ email: usuario.email })
    if (existe) throw new Error("El email ya está registrado")

    usuario.password = await bcrypt.hash(usuario.password, 10)
    delete usuario.passwordConfirm
    if (!usuario.rol) usuario.rol = "user"

    await db.collection("usuarios").insertOne(usuario)
    const { password, ...usuarioSinPassword } = usuario
    return usuarioSinPassword
}

export async function login(usuario) {
    const usuarioDB = await db.collection("usuarios").findOne({ email: usuario.email })
    if (!usuarioDB) throw new Error("Usuario o contraseña incorrectos")

    const ok = await bcrypt.compare(usuario.password, usuarioDB.password)
    if (!ok) throw new Error("Usuario o contraseña incorrectos")

    const token = jwt.sign({
        _id: usuarioDB._id,
        email: usuarioDB.email,
        name: usuarioDB.name,
        username: usuarioDB.username,
        rol: usuarioDB.rol
    }, process.env.JWT_SECRET, { expiresIn: "2h" })

    return {
        _id: usuarioDB._id,
        email: usuarioDB.email,
        name: usuarioDB.name,
        username: usuarioDB.username,
        rol: usuarioDB.rol,
        token: token
    }
}

export async function asignarRol(datos) {
    const { email, rol } = datos
    await db.collection("usuarios").updateOne(
        { email },
        { $set: { rol } }
    )
    return { email, rol }
}

export async function reset(usuario) {
    const passwordHasheada = await bcrypt.hash("123456", 10)
    await db.collection("usuarios").updateOne(
        { email: usuario.email },
        { $set: { password: passwordHasheada } }
    )
    return usuario
}

export async function cambiarRolPorId(id, rol) {
    const result = await db.collection("usuarios").updateOne(
        { _id: new ObjectId(id) },
        { $set: { rol } }
    )
    if (result.matchedCount === 0) return null
    return await db.collection("usuarios").findOne(
        { _id: new ObjectId(id) },
        { projection: { password: 0 } }
    )
}