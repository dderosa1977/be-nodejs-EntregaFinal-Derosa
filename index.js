import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";

// Importación de las capas de rutas
import productRoutes from "./src/routes/products.routes.js";
import authRoutes from "./src/routes/auth.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Configuración de Middlewares globales requeridos
app.use(cors());
app.use(bodyParser.json());

// Enlace de Endpoints de enrutamiento
app.use("/auth", authRoutes);
app.use("/api/products", productRoutes);

// Middleware para atrapar rutas desconocidas y responder con Estado 404
app.use((req, res) => {
  res.status(404).json({
    error: "Ruta no encontrada",
    message: `La dirección ${req.originalUrl} con el método ${req.method} no está definida en este servidor.`
  });
});

// Lanzamiento del servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor de TechLab en producción escuchando en http://localhost:${PORT}`);
});