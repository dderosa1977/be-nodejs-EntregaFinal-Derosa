import { Router } from "express";
import { ProductsController } from "../controllers/products.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = Router();

// Rutas de consulta pública
router.get("/", ProductsController.getAll);
router.get("/:id", ProductsController.getById);

// Rutas protegidas por capa de seguridad JWT
router.post("/create", verifyToken, ProductsController.create);
router.delete("/:id", verifyToken, ProductsController.remove);

export default router;