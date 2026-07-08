import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const verifyToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return res.status(401).json({ error: "Acceso denegado", message: "Falta el token de autenticación (Código 401)" });
  }

  // El token viene formateado como: "Bearer TOKEN_AQUÍ". Separamos el string para obtener el token puro.
  const tokenParts = authHeader.split(" ");
  if (tokenParts[0] !== "Bearer" || !tokenParts[1]) {
    return res.status(400).json({ error: "Formato de token inválido", message: "Debe ser del tipo Bearer Token" });
  }

  const token = tokenParts[1];

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified; // Añadimos el contenido verificado al objeto request
    next(); // Permite que la petición continúe al controlador correspondiente
  } catch (error) {
    res.status(403).json({ error: "Token inválido o expirado", message: "No tienes permisos de acceso (Código 403)" });
  }
};