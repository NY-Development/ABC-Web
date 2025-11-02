import { create } from 'zustand';
import { toast } from 'react-hot-toast';
import { getOwnerProducts, addProduct, updateProduct, deleteProduct } from '../services/owner';

export const useProductStore = create((set, get) => ({
  // --- State ---
  products: [],
  loading: false,
  error: null,

  // --- Actions ---

  /**
   * Fetches all products belonging to the logged-in owner.
   */
  fetchOwnerProducts: async (id) => {
    set({ loading: true, error: null });
    try {
      const fetchedProducts = await getOwnerProducts(id);
      set({ products: fetchedProducts.products, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false, products: [] });
      toast.error(error.message);
    }
  },

  /**
   * Adds a new product.
   * @param {FormData} productData - The new product data including the image.
   */
  addNewProduct: async (productData) => {
    set({ loading: true, error: null });
    try {
      const newProduct = await addProduct(productData);
      set((state) => ({ 
        products: [...state.products, newProduct], 
        loading: false 
      }));
      toast.success("Product posted successfully!");
      return true;
    } catch (error) {
      set({ error: error.message, loading: false });
      toast.error(error.message);
      return false;
    }
  },

  /**
   * Updates an existing product.
   * @param {string} productId - The ID of the product to update.
   * @param {FormData} updates - The updated product data (including image if changed).
   */
  updateExistingProduct: async (productId, updates) => {
    set({ loading: true, error: null });
    try {
      const updatedProduct = await updateProduct(productId, updates);
      set((state) => ({
        products: state.products.map((p) =>
          p._id === productId ? updatedProduct : p
        ),
        loading: false,
      }));
      toast.success("Product updated successfully!");
      return true;
    } catch (error) {
      set({ error: error.message, loading: false });
      toast.error(error.message);
      return false;
    }
  },

  /**
   * Deletes a product.
   * @param {string} productId - The ID of the product to delete.
   */
  removeProduct: async (productId) => {
    if (!window.confirm("Are you sure you want to delete this product? This action cannot be undone.")) {
        return false;
    }
    set({ loading: true, error: null });
    try {
      await deleteProduct(productId);
      set((state) => ({
        products: state.products.filter((p) => p._id !== productId),
        loading: false,
      }));
      toast.success("Product deleted!");
      return true;
    } catch (error) {
      set({ error: error.message, loading: false });
      toast.error(error.message);
      return false;
    }
  },
}));