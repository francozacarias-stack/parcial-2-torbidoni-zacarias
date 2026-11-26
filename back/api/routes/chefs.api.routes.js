import { Router } from "express"
import * as chefController from "../controllers/chefs.api.controller.js"
import { chefValidate } from "../../middlewares/validate.middleware.js"
import { validateToken, validateRol } from "../../middlewares/auth.middleware.js"

const router = Router()

router.get("/api/chefs", [validateToken], chefController.getChefs)
router.get("/api/chefs/:id", [validateToken], chefController.getChefById)
router.post("/api/chefs", [validateToken, validateRol(["admin", "superadmin"]), chefValidate], chefController.saveChef)
router.put("/api/chefs/:id", [validateToken, validateRol(["admin", "superadmin"]), chefValidate], chefController.replaceChef)
router.patch("/api/chefs/:id", [validateToken, validateRol(["admin", "superadmin"]), chefValidate], chefController.updateChef)
router.delete("/api/chefs/:id", [validateToken, validateRol(["admin", "superadmin"])], chefController.deleteChef)

export default router