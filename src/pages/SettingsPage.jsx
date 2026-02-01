import { useState } from "react";
import {
  Settings,
  Globe,
  Bell,
  Moon,
  Sun,
  Shield,
  Building,
  Save,
  Monitor,
} from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import useThemeStore from "../store/useThemeStore";
import { Button } from "../components/atoms/Button";
import { Input } from "../components/atoms/Input";

const SettingsPage = () => {
  const { isDarkMode, toggleDarkMode } = useThemeStore();
  const [activeTab, setActiveTab] = useState("general");

  const handleSave = () => {
    toast.success("Settings saved successfully!");
  };

  const tabs = [
    { id: "general", name: "General", icon: Settings },
    { id: "organization", name: "Organization", icon: Building },
    { id: "notifications", name: "Notifications", icon: Bell },
    { id: "security", name: "Security", icon: Shield },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white font-['Outfit']">
          System Settings
        </h1>
        <p className="text-slate-500 dark:text-slate-400">
          Configure global application preferences and organization profile
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Navigation Tabs */}
        <div className="md:w-64 space-y-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === tab.id
                    ? "bg-primary-600 text-white shadow-lg shadow-primary-500/30"
                    : "text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 hover:shadow-sm"
                }`}
              >
                <Icon size={20} />
                <span className="font-semibold text-sm">{tab.name}</span>
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-slate-800">
            <h3 className="font-bold text-xl dark:text-white capitalize">
              {activeTab} Configuration
            </h3>
          </div>

          <div className="p-8">
            {activeTab === "general" && (
              <div className="space-y-8">
                {/* Theme Setting */}
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="font-bold dark:text-white flex items-center gap-2">
                      {isDarkMode ? <Moon size={18} /> : <Sun size={18} />}
                      Appearance Mode
                    </p>
                    <p className="text-sm text-slate-500">
                      Choose between light and dark visual themes
                    </p>
                  </div>
                  <button
                    onClick={toggleDarkMode}
                    className="relative inline-flex h-6 w-11 items-center rounded-full bg-slate-200 dark:bg-primary-600 transition-colors focus:outline-none"
                  >
                    <span
                      className={`${isDarkMode ? "translate-x-6" : "translate-x-1"} inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
                    />
                  </button>
                </div>

                <hr className="border-slate-100 dark:border-slate-800" />

                {/* Language Setting */}
                <div className="space-y-4">
                  <div className="space-y-1">
                    <p className="font-bold dark:text-white flex items-center gap-2">
                      <Globe size={18} />
                      Language Preference
                    </p>
                    <p className="text-sm text-slate-500">
                      Set the default interface language for the application
                    </p>
                  </div>
                  <select className="w-full sm:w-64 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-2.5 px-3 text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all dark:text-slate-200">
                    <option value="en">English (US)</option>
                    <option value="id">Bahasa Indonesia</option>
                  </select>
                </div>
              </div>
            )}

            {activeTab === "organization" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Input
                    label="Company Name"
                    placeholder="e.g. Acme Corporation"
                    defaultValue="Mini ERP Inc."
                  />
                  <Input
                    label="Business Email"
                    placeholder="contact@acme.com"
                    defaultValue="admin@erp.com"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Office Address
                  </label>
                  <textarea
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg py-2.5 px-3 text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all dark:text-slate-200"
                    placeholder="Enter full address..."
                    rows={3}
                    defaultValue="Jl. Sudirman No. 123, Jakarta Selatan"
                  />
                </div>
              </div>
            )}

            {activeTab === "notifications" && (
              <div className="space-y-6">
                {[
                  {
                    label: "Inventory Alerts",
                    desc: "Notify when stock levels are low or out",
                  },
                  {
                    label: "Transaction Logs",
                    desc: "Receive summary of daily stock movements",
                  },
                  {
                    label: "Security Alerts",
                    desc: "Notify on suspicious login attempts",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl"
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-bold dark:text-white">
                        {item.label}
                      </p>
                      <p className="text-xs text-slate-500">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "security" && (
              <div className="text-center py-12 space-y-4">
                <div className="p-4 bg-slate-50 dark:bg-slate-800 w-fit mx-auto rounded-full text-slate-400">
                  <Monitor size={48} />
                </div>
                <div className="space-y-1">
                  <p className="font-bold dark:text-white">Security Controls</p>
                  <p className="text-sm text-slate-500">
                    Manage password policies and user access restrictions
                  </p>
                </div>
                <Button variant="outline" className="mt-4">
                  Update Security Policy
                </Button>
              </div>
            )}

            <div className="mt-12 pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <Button leftIcon={<Save size={18} />} onClick={handleSave}>
                Save All Changes
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
