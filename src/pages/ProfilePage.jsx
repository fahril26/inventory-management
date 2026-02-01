import { useForm } from "react-hook-form";
import { useState } from "react";
import { User, Mail, Shield, Camera, Save, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import useAuthStore from "../store/useAuthStore";
import { Button } from "../components/atoms/Button";
import { Input } from "../components/atoms/Input";
import { useNavigate } from "react-router-dom";

const ProfilePage = () => {
  const { user, updateProfile, isLoading } = useAuthStore();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
    },
  });

  const onSubmit = async (data) => {
    try {
      await updateProfile(data);
      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error("Failed to update profile");
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white font-['Outfit']">
            User Profile
          </h1>
          <p className="text-slate-500 dark:text-slate-400">
            View and manage your account information
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 text-center">
            <div className="relative inline-block mb-4">
              <div className="w-24 h-24 rounded-full bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center text-primary-700 dark:text-primary-400 text-3xl font-bold border-4 border-white dark:border-slate-900 shadow-lg">
                {user?.name?.charAt(0)}
              </div>
              <button className="absolute bottom-0 right-0 p-1.5 bg-primary-600 text-white rounded-full border-2 border-white dark:border-slate-900 hover:bg-primary-700 transition-colors">
                <Camera size={14} />
              </button>
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-['Outfit']">
              {user?.name}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
              {user?.email}
            </p>
            <div className="flex items-center justify-center gap-2 px-3 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-lg text-xs font-semibold uppercase tracking-wider">
              <Shield size={14} />
              {user?.role}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
              Account Security
            </h3>
            <div className="space-y-4">
              <button className="w-full py-2 px-4 text-left text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700">
                Change Password
              </button>
              <button className="w-full py-2 px-4 text-left text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700">
                Two-Factor Auth
              </button>
            </div>
          </div>
        </div>

        {/* Settings Form */}
        <div className="md:col-span-2">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-bold text-lg dark:text-white">
                Profile Information
              </h3>
              <p className="text-sm text-slate-500">
                Update your name and email address
              </p>
            </div>
            <div className="p-6">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Input
                    label="Full Name"
                    placeholder="Enter full name"
                    leftIcon={<User size={18} />}
                    {...register("name", { required: "Name is required" })}
                    error={errors.name?.message}
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    placeholder="Enter email"
                    leftIcon={<Mail size={18} />}
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email",
                      },
                    })}
                    error={errors.email?.message}
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Account Access
                  </label>
                  <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-700 text-sm text-slate-500 flex items-center gap-3">
                    <Shield size={18} className="text-primary-500" />
                    Your account role is set to <strong>{user?.role}</strong>.
                    Only administrators can change roles.
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                  <Button
                    type="submit"
                    isLoading={isLoading}
                    leftIcon={<Save size={18} />}
                  >
                    Save Changes
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
