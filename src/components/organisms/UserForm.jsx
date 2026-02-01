import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { Input } from "../atoms/Input";
import { Button } from "../atoms/Button";
import { Shield } from "lucide-react";

export const UserForm = ({ initialData, onSubmit, onCancel, isLoading }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: initialData || {
      name: "",
      email: "",
      role: "Staff",
      status: "Active",
    },
  });

  useEffect(() => {
    if (initialData) {
      reset(initialData);
    }
  }, [initialData, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Input
        label="Full Name"
        placeholder="Enter staff name"
        {...register("name", { required: "Full name is required" })}
        error={errors.name?.message}
      />

      <Input
        label="Email Address"
        type="email"
        placeholder="staff@example.com"
        {...register("email", {
          required: "Email is required",
          pattern: {
            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
            message: "Invalid email address",
          },
        })}
        error={errors.email?.message}
      />

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Access Level
          </label>
          <div className="relative group">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
              <Shield size={16} />
            </div>
            <select
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg py-2.5 pl-10 pr-3 text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all dark:text-slate-200 appearance-none"
              {...register("role")}
            >
              <option value="Staff">Staff Member</option>
              <option value="Admin">Administrator</option>
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Account Status
          </label>
          <select
            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg py-2.5 px-3 text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all dark:text-slate-200"
            {...register("status")}
          >
            <option value="Active">Operational</option>
            <option value="Inactive">Suspended</option>
          </select>
        </div>
      </div>

      <div className="pt-6 flex gap-3">
        <Button
          type="button"
          variant="ghost"
          className="flex-1"
          onClick={onCancel}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          className="flex-1 border-none"
          isLoading={isLoading}
        >
          {initialData ? "Update Permissions" : "Onboard User"}
        </Button>
      </div>
    </form>
  );
};
