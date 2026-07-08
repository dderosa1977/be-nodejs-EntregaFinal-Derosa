import { ProductModel } from "../models/product.model.js";

export const ProductsService = {
  getAllProducts: async () => {
    return await ProductModel.findAll();
  },

  getProductById: async (id) => {
    const product = await ProductModel.findById(id);
    if (!product) {
      const error = new Error("Producto no encontrado en el catálogo");
      error.statusCode = 404;
      throw error;
    }
    return product;
  },

  createNewProduct: async (title, price, category) => {
    if (!title || !price || !category) {
      const error = new Error("Los campos title, price y category son obligatorios");
      error.statusCode = 400;
      throw error;
    }
    const newProductData = {
      title,
      price: parseFloat(price),
      category,
      createdAt: new Date().toISOString()
    };
    return await ProductModel.create(newProductData);
  },

  deleteProductById: async (id) => {
    // Primero validamos si existe
    await ProductsService.getProductById(id);
    return await ProductModel.delete(id);
  }
};