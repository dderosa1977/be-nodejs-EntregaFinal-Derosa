import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const AuthService = {
  login: async (username, password) => {
    // Definimos un usuario de prueba para la corrección técnica de los tutores
    const USUARIO_VALIDO = "admin@techlab.com";
    const PASSWORD_VALIDA = "techlab2026";

    if (!username || !password) {
      const error = new Error("Usuario y contraseña requeridos");
      error.statusCode = 400;
      throw error;
    }

    if (username !== USUARIO_VALIDO || password !== PASSWORD_VALIDA) {
      const error = new Error("Credenciales inválidas, acceso denegado");
      error.statusCode = 401;
      throw error;
    }

    // Si las credenciales son correctas, firmamos el Bearer Token con validez de 2 horas
    const token = jwt.sign(
      { user: username, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    return token;
  }
};