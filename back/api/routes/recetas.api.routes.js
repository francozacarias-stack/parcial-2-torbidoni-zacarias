import { Router } from "express"
import * as recetaController from "../controllers/recetas.api.controller.js"
import { recetaValidate } from "../../middlewares/validate.middleware.js"
import { validateToken, validateRol } from "../../middlewares/auth.middleware.js"

const router = Router()

router.get("/api/recetas", [validateToken], recetaController.getRecetas)
router.get("/api/recetas/:id", [validateToken], recetaController.getRecetaById)
router.post("/api/recetas", [validateToken, validateRol(["admin", "superadmin"]), recetaValidate], recetaController.saveReceta)
router.put("/api/recetas/:id", [validateToken, validateRol(["admin", "superadmin"]), recetaValidate], recetaController.replaceReceta)
router.patch("/api/recetas/:id", [validateToken, validateRol(["admin", "superadmin"]), recetaValidate], recetaController.updateReceta)
router.delete("/api/recetas/:id", [validateToken, validateRol(["admin", "superadmin"])], recetaController.deleteReceta)

export default router