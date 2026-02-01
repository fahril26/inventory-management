import { AlertTriangle } from "lucide-react";
import { Button } from "../atoms/Button";

export const ConfirmationDialog = ({
  title = "Confirm Action",
  message = "Are you sure you want to proceed? This action cannot be undone.",
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
  variant = "danger",
}) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 p-4 bg-red-50 dark:bg-red-900/20 rounded-2xl border border-red-100 dark:border-red-900/30">
        <div className="p-3 bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 rounded-xl">
          <AlertTriangle size={24} />
        </div>
        <div>
          <h4 className="font-bold text-slate-900 dark:text-white">{title}</h4>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {message}
          </p>
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="ghost" className="flex-1" onClick={onCancel}>
          {cancelLabel}
        </Button>
        <Button
          variant={variant}
          className="flex-1 border-none shadow-lg shadow-red-500/20"
          onClick={onConfirm}
        >
          {confirmLabel}
        </Button>
      </div>
    </div>
  );
};
