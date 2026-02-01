import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { Input } from "../atoms/Input";
import { Button } from "../atoms/Button";

export const ProductForm = ({
  initialData,
  categories,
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
      categoryId: "",
      price: "",
      stock: 0,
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
        label="Product Name"
        placeholder="e.g. MacBook Pro M3"
        {...register("name", { required: "Product name is required" })}
        error={errors.name?.message}
      />

      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
          Category
        </label>
        <select
          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg py-2.5 px-3 text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all dark:text-slate-200"
          {...register("categoryId", { required: "Please select a category" })}
        >
          <option value="">Select Category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        {errors.categoryId && (
          <p className="text-xs text-red-500 mt-1">
            {errors.categoryId.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Price ($)"
          type="number"
          step="0.01"
          placeholder="0.00"
          {...register("price", {
            required: "Price is required",
            min: { value: 0, message: "Price cannot be negative" },
          })}
          error={errors.price?.message}
        />
        <Input
          label="Initial Stock"
          type="number"
          placeholder="0"
          disabled={!!initialData}
          {...register("stock", {
            required: "Initial stock is required",
            min: { value: 0, message: "Stock cannot be negative" },
          })}
          error={errors.stock?.message}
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
          {initialData ? "Update Product" : "Add Product"}
        </Button>
      </div>
    </form>
  );
};
