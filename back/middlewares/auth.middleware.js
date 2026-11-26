import jwt from "jsonwebtoken"
import dotenv from "dotenv"

dotenv.config()

export function validateToken(req, res, next) {
    try {
        const auth = req.headers.authorization
        const [bearer, token] = auth.split(" ")
        if (bearer != "Bearer") throw new Error()
        const payload = jwt.verify(token, process.env.JWT_SECRET)
        req.usuario = payload
        next()
    } catch (error) {
        res.status(401).json({ message: "El token no es valido" })
    }
}

export function validateRol(roles) {
    return (req, res, next) => {
        if (roles.includes(req.usuario.rol)) {
            next()
        } else {
            res.status(401).json({ message: "No esta autorizado para ingresar" })
        }
    }
}