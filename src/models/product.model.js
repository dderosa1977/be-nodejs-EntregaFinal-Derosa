import { db } from "../config/firebase.js";
import { collection, getDocs, doc, getDoc, addDoc, deleteDoc } from "firebase/firestore";

const productsCollection = collection(db, "products");

export const ProductModel = {
  // Traer todos los productos de Firestore
  findAll: async () => {
    const querySnapshot = await getDocs(productsCollection);
    const products = [];
    querySnapshot.forEach((doc) => {
      products.push({ id: doc.id, ...doc.data() });
    });
    return products;
  },

  // Traer un producto por su ID autogenerado de Firebase
  findById: async (id) => {
    const docRef = doc(db, "products", id);
    const docSnap = await getDoc(docRef);
    if (!docSnap.exists()) return null;
    return { id: docSnap.id, ...docSnap.data() };
  },

  // Guardar un producto nuevo en la nube
  create: async (productData) => {
    const docRef = await addDoc(productsCollection, productData);
    return { id: docRef.id, ...productData };
  },

  // Eliminar un producto de la nube por su ID
  delete: async (id) => {
    const docRef = doc(db, "products", id);
    await deleteDoc(docRef);
    return { id };
  }
};