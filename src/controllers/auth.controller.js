import { AuthService } from "../services/auth.service.js";

export const AuthController = {
  login: async (req, res) => {
    try {
      const { username, password } = req.body;
      const token = await AuthService.login(username, password);
      res.status(200).json({ auth: true, token: `Bearer ${token}` });
    } catch (error) {
      const statusCode = error.statusCode || 500;
      res.status(statusCode).json({ auth: false, error: "Error de autenticación", message: error.message });
    }
  }
};