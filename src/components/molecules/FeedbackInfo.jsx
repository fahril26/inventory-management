import { Info, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "../atoms/Button";

export const FeedbackInfo = ({
  title,
  message,
  type = "success",
  onConfirm,
}) => {
  const icons = {
    success: <CheckCircle2 size={48} className="text-emerald-500" />,
    error: <XCircle size={48} className="text-red-500" />,
    warning: <Info size={48} className="text-amber-500" />,
  };

  const bgColors = {
    success: "bg-emerald-50 dark:bg-emerald-900/20",
    error: "bg-red-50 dark:bg-red-900/20",
    warning: "bg-amber-50 dark:bg-amber-900/20",
  };

  return (
    <div className="text-center py-6 space-y-6">
      <div
        className={`mx-auto w-20 h-20 rounded-full flex items-center justify-center ${bgColors[type]}`}
      >
        {icons[type]}
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white font-['Outfit']">
          {title}
        </h3>
        <p className="text-slate-500 dark:text-slate-400">{message}</p>
      </div>
      <Button className="w-full border-none" onClick={onConfirm}>
        Continue
      </Button>
    </div>
  );
};
