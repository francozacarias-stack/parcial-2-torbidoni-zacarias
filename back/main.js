import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import recetasApiRoute from "./api/routes/recetas.api.routes.js"
import chefApiRoute from "./api/routes/chefs.api.routes.js"
import usuariosApiRoute from "./api/routes/usuarios.api.routes.js"

dotenv.config()

const app = express()

app.use(cors())
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

app.use(recetasApiRoute)
app.use(chefApiRoute)
app.use(usuariosApiRoute)

const PORT = process.env.PORT || 3333
app.listen(PORT, () => console.log(`Funcionando... http://localhost:${PORT}`))