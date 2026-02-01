import { motion } from "framer-motion";
import Sidebar from "../organisms/Sidebar";
import Topbar from "../organisms/Topbar";
import useUIStore from "../../store/useUIStore";
import { twMerge } from "tailwind-merge";

const MainLayout = ({ children }) => {
  const { isSidebarOpen } = useUIStore();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      <Sidebar />

      <div
        className={twMerge(
          "transition-all duration-300 min-h-screen pt-16 flex flex-col",
          isSidebarOpen ? "pl-[260px]" : "pl-[80px]",
        )}
      >
        <Topbar />

        <main className="flex-1 p-6 md:p-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {children}
          </motion.div>
        </main>

        <footer className="py-4 px-8 text-center text-slate-400 text-xs border-t border-slate-200 dark:border-slate-800">
          &copy; {new Date().getFullYear()} Mini ERP System. All rights
          reserved.
        </footer>
      </div>
    </div>
  );
};

export default MainLayout;
