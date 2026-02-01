import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  DUMMY_PRODUCTS,
  DUMMY_CATEGORIES,
  DUMMY_STOCK_MOVEMENTS,
  DUMMY_USERS,
} from "../data/dummyData";

const useInventoryStore = create(
  persist(
    (set, get) => ({
      products: DUMMY_PRODUCTS,
      categories: DUMMY_CATEGORIES,
      stockMovements: DUMMY_STOCK_MOVEMENTS,
      users: DUMMY_USERS,

      // Products
      addProduct: (product) =>
        set((state) => ({
          products: [
            ...state.products,
            { ...product, id: state.products.length + 1 },
          ],
        })),
      updateProduct: (id, updatedProduct) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, ...updatedProduct } : p,
          ),
        })),
      deleteProduct: (id) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        })),

      // Categories
      addCategory: (category) =>
        set((state) => ({
          categories: [
            ...state.categories,
            {
              ...category,
              id: state.categories.length + 1,
              createdAt: new Date().toISOString().split("T")[0],
            },
          ],
        })),
      updateCategory: (id, updatedCategory) =>
        set((state) => ({
          categories: state.categories.map((c) =>
            c.id === id ? { ...c, ...updatedCategory } : c,
          ),
        })),
      deleteCategory: (id) =>
        set((state) => ({
          categories: state.categories.filter((c) => c.id !== id),
        })),

      // Stock
      addStockMovement: (movement) => {
        const newMovement = {
          ...movement,
          id: get().stockMovements.length + 1,
          date: new Date().toISOString(),
        };
        set((state) => ({
          stockMovements: [newMovement, ...state.stockMovements],
          products: state.products.map((p) => {
            if (p.id === movement.productId) {
              const newStock =
                movement.type === "Stock In"
                  ? p.stock + movement.quantity
                  : p.stock - movement.quantity;
              return {
                ...p,
                stock: Math.max(0, newStock),
                status:
                  newStock <= 0
                    ? "Out of Stock"
                    : newStock <= 15
                      ? "Low Stock"
                      : "In Stock",
              };
            }
            return p;
          }),
        }));
      },

      // Users
      addUser: (user) =>
        set((state) => ({
          users: [
            ...state.users,
            { ...user, id: state.users.length + 1, status: "Active" },
          ],
        })),
      updateUser: (id, updatedUser) =>
        set((state) => ({
          users: state.users.map((u) =>
            u.id === id ? { ...u, ...updatedUser } : u,
          ),
        })),
    }),
    {
      name: "inventory-storage",
    },
  ),
);

export default useInventoryStore;
