import { useForm } from "react-hook-form";
import { Input } from "../atoms/Input";
import { Button } from "../atoms/Button";

export const StockAdjustmentForm = ({ product, type, onSubmit, onCancel }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      quantity: 1,
      note: "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700 mb-2">
        <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
          Current Stock for {product?.name}
        </p>
        <p className="text-2xl font-bold dark:text-white">
          {product?.stock}{" "}
          <span className="text-sm font-normal text-slate-400">units</span>
        </p>
      </div>

      <Input
        label={`Quantity to ${type === "Stock In" ? "Add" : "Remove"}`}
        type="number"
        placeholder="Enter amount"
        {...register("quantity", {
          required: "Quantity is required",
          min: { value: 1, message: "Minimum 1 unit" },
        })}
        error={errors.quantity?.message}
      />

      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
          Adjustment Note (Optional)
        </label>
        <textarea
          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg py-2.5 px-3 text-sm focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all dark:text-slate-200"
          placeholder="e.g. Received new shipment, Damaged goods..."
          rows={3}
          {...register("note")}
        />
      </div>

      <div className="pt-4 flex gap-3">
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
          variant={type === "Stock In" ? "primary" : "danger"}
          className="flex-1 border-none"
        >
          Confirm {type}
        </Button>
      </div>
    </form>
  );
};
