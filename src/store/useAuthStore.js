import { create } from "zustand";
import { persist } from "zustand/middleware";

const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isLoading: false,
      login: async (email, password) => {
        set({ isLoading: true });
        // Simulate API call
        return new Promise((resolve, reject) => {
          setTimeout(() => {
            // Dummy authentication logic
            if (email === "admin@erp.com" && password === "admin123") {
              const userData = {
                id: 1,
                name: "Admin User",
                email: "admin@erp.com",
                role: "Admin",
              };
              set({ user: userData, isLoading: false });
              resolve(userData);
            } else if (email === "staff@erp.com" && password === "staff123") {
              const userData = {
                id: 2,
                name: "Staff User",
                email: "staff@erp.com",
                role: "Staff",
              };
              set({ user: userData, isLoading: false });
              resolve(userData);
            } else {
              set({ isLoading: false });
              reject(new Error("Invalid email or password"));
            }
          }, 1000);
        });
      },
      logout: () => {
        set({ user: null });
        localStorage.removeItem("auth-storage");
      },
      updateProfile: async (data) => {
        set({ isLoading: true });
        return new Promise((resolve) => {
          setTimeout(() => {
            set((state) => ({
              user: { ...state.user, ...data },
              isLoading: false,
            }));
            resolve();
          }, 1000);
        });
      },
    }),
    {
      name: "auth-storage",
    },
  ),
);

export default useAuthStore;
