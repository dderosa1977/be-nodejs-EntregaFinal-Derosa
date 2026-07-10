# BB-NodeJS-entregaFinal-derosa
BB-NodeJS-entregaFinal Ruben Dario Derosa 1C202

Link de Vercel: https://be-nodejs-entrega-final-derosa.vercel.app
Por ejemplo: https://be-nodejs-entrega-final-derosa.vercel.app/api/products

Para pasar el primer endpoint (el Login) para conseguir el token:
El usuario admin@techlab.com
La contraseña: techlab2026

Guía de Pruebas API:

Link de Vercel: https://be-nodejs-entrega-final-derosa.vercel.app
Por ejemplo: https://be-nodejs-entrega-final-derosa.vercel.app/api/products

El proyecto ya incluye el archivo `.env` configurado con la base de datos de Firebase y la clave JWT listas para usar.

##  Pasos para ejecutar:
1. Abrir la terminal en la carpeta del proyecto y ejecutar: `npm install`
2. Iniciar el servidor con 'node index.js' (simil `npm run dev`)

##  Credenciales de Administrador para Login:
* **Username:** `admin@techlab.com`
* **Password:** `techlab2026`

##  Endpoints para probar (con Thunder Client / Postman):

Datos de Login para la prueba:
URL: POST http://localhost:3000/auth/login

Body (JSON):
{
  "username": "admin@techlab.com",
  "password": "techlab2026"
}
Importante: Al dar SEND, el servidor generará el Token usando la clave secreta (JWT_SECRET): TalentoTech2026


1. **Obtener productos (Público - GET):**
   `http://localhost:3000/api/products`

2. **Iniciar Sesión (Público - POST):**
   `http://localhost:3000/auth/login`
   * Body (JSON):
     { "username": "admin@techlab.com", "password": "techlab2026" }
   * Copiar el token devuelto para las rutas protegidas.

3. **Crear Producto (Protegido - POST):**
   `http://localhost:3000/api/products/create`
   * Header: `Authorization: Bearer <TOKEN_AQUI>`
   * Body (JSON):
     { "title": "Pantalón largo", "price": 450.00, "category": "indumentaria" }

4. **Prueba de Ruta Inexistente (GET):**
   `http://localhost:3000/api/ruta-cualquiera` (Devuelve JSON 404 estructurado).