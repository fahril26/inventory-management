import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { Input } from "../atoms/Input";
import { Button } from "../atoms/Button";

export const CategoryForm = ({
  initialData,
  onSubmit,
  onCancel,
  isLoading,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: initialData || {
      name: "",
      description: "",
    },
  });

  useEffect(() => {
    if (initialData) {
      reset(initialData);
    }
  }, [initialData, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Category Name"
        placeholder="e.g. Electronics, Furniture"
        {...register("name", { required: "Category name is required" })}
        error={errors.name?.message}
      />

      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
          Description (Optional)
        </label>
        <textarea
          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg py-2.5 px-3 text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all dark:text-slate-200"
          placeholder="Briefly describe what this category includes..."
          rows={3}
          {...register("description")}
        />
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
          {initialData ? "Update Category" : "Create Category"}
        </Button>
      </div>
    </form>
  );
};
