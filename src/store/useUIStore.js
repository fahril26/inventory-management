import { create } from "zustand";
import { persist } from "zustand/middleware";

const useUIStore = create(
  persist(
    (set) => ({
      isSidebarOpen: true,
      toggleSidebar: () =>
        set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      setSidebarOpen: (value) => set({ isSidebarOpen: value }),
    }),
    {
      name: "ui-storage",
    },
  ),
);

export default useUIStore;
