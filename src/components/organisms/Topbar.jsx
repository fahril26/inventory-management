import { useNavigate, Link } from "react-router-dom";
import {
  Sun,
  Moon,
  Bell,
  Search,
  User,
  ChevronDown,
  LogOut,
  Settings,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import useThemeStore from "../../store/useThemeStore";
import useAuthStore from "../../store/useAuthStore";
import useUIStore from "../../store/useUIStore";
import useInventoryStore from "../../store/useInventoryStore";
import { twMerge } from "tailwind-merge";

const Topbar = () => {
  const { isDarkMode, toggleDarkMode } = useThemeStore();
  const { user, logout } = useAuthStore();
  const { isSidebarOpen } = useUIStore();
  const { products } = useInventoryStore();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotifyOpen, setIsNotifyOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header
      className={twMerge(
        "fixed top-0 right-0 h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 z-40 transition-all duration-300",
        isSidebarOpen ? "left-[260px]" : "left-[80px]",
      )}
    >
      <div className="h-full flex items-center justify-between px-6">
        {/* Left: Search Placeholder */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-full border border-slate-200 dark:border-slate-700 w-64 text-slate-400">
          <Search size={16} />
          <span className="text-sm">Search anything...</span>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400"
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setIsNotifyOpen(!isNotifyOpen)}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400 relative"
            >
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
            </button>
            <AnimatePresence>
              {isNotifyOpen && (
                <>
                  <div
                    className="fixed inset-0 z-0"
                    onClick={() => setIsNotifyOpen(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl z-50 overflow-hidden"
                  >
                    <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
                      <span className="font-bold dark:text-white">
                        Notifications
                      </span>
                      {products.filter((p) => p.stock <= 15).length > 0 && (
                        <span className="px-2 py-0.5 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-[10px] font-bold rounded-full">
                          {products.filter((p) => p.stock <= 15).length} New
                        </span>
                      )}
                    </div>
                    <div className="max-h-72 overflow-y-auto">
                      {products
                        .filter((p) => p.stock <= 15)
                        .map((p) => (
                          <div
                            key={p.id}
                            className="p-4 border-b border-slate-50 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
                          >
                            <p className="text-sm font-bold dark:text-white">
                              Low Stock Alert
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {p.name} has only {p.stock} units left.
                            </p>
                          </div>
                        ))}
                      {products.filter((p) => p.stock <= 15).length === 0 && (
                        <div className="p-8 text-center text-sm text-slate-500">
                          All systems normal. No new alerts.
                        </div>
                      )}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          <div className="w-px h-6 bg-slate-200 dark:bg-slate-800 mx-1"></div>

          {/* User Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-2 p-1 pl-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold dark:text-white leading-tight">
                  {user?.name}
                </p>
                <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">
                  {user?.role}
                </p>
              </div>
              <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center text-primary-700 dark:text-primary-400 font-bold border border-primary-200 dark:border-primary-800 overflow-hidden">
                {user?.name?.charAt(0)}
              </div>
              <ChevronDown
                size={16}
                className={twMerge(
                  "transition-transform",
                  isProfileOpen && "rotate-180",
                )}
              />
            </button>

            <AnimatePresence>
              {isProfileOpen && (
                <>
                  <div
                    className="fixed inset-0 z-0"
                    onClick={() => setIsProfileOpen(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl py-1 z-10 overflow-hidden"
                  >
                    <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-700 sm:hidden">
                      <p className="text-sm font-semibold dark:text-white">
                        {user?.name}
                      </p>
                      <p className="text-xs text-slate-500">{user?.role}</p>
                    </div>
                    <button
                      onClick={() => {
                        setIsProfileOpen(false);
                        navigate("/profile");
                      }}
                      className="flex items-center gap-2 w-full px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                    >
                      <User size={16} />
                      Profile Settings
                    </button>
                    <button
                      onClick={() => {
                        setIsProfileOpen(false);
                        navigate("/settings");
                      }}
                      className="flex items-center gap-2 w-full px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                    >
                      <Settings size={16} />
                      System Settings
                    </button>
                    <div className="h-px bg-slate-100 dark:bg-slate-700 my-1" />
                    <button
                      onClick={() => {
                        logout();
                        navigate("/login");
                      }}
                      className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
