import { ProductsService } from "../services/products.service.js";

export const ProductsController = {
  getAll: async (req, res) => {
    try {
      const products = await ProductsService.getAllProducts();
      res.status(200).json(products);
    } catch (error) {
      res.status(500).json({ error: "Error en el servidor de datos externo", message: error.message });
    }
  },

  getById: async (req, res) => {
    try {
      const { id } = req.params;
      const product = await ProductsService.getProductById(id);
      res.status(200).json(product);
    } catch (error) {
      const statusCode = error.statusCode || 500;
      res.status(statusCode).json({ error: "Fallo al consultar producto", message: error.message });
    }
  },

  create: async (req, res) => {
    try {
      const { title, price, category } = req.body;
      const newProduct = await ProductsService.createNewProduct(title, price, category);
      res.status(201).json({ message: "Producto guardado con éxito", data: newProduct });
    } catch (error) {
      const statusCode = error.statusCode || 500;
      res.status(statusCode).json({ error: "Fallo al crear producto", message: error.message });
    }
  },

  remove: async (req, res) => {
    try {
      const { id } = req.params;
      await ProductsService.deleteProductById(id);
      res.status(200).json({ message: `Producto con ID ${id} eliminado correctamente` });
    } catch (error) {
      const statusCode = error.statusCode || 500;
      res.status(statusCode).json({ error: "Fallo al eliminar producto", message: error.message });
    }
  }
};