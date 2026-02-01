import { useForm } from "react-hook-form";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, ArrowLeft, Send, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "../components/atoms/Button";
import { Input } from "../components/atoms/Input";

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const [isSent, setIsSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSent(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4 font-['Inter']">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full"
      >
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl overflow-hidden border border-slate-200 dark:border-slate-800 p-8">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-primary-600 transition-colors mb-6"
          >
            <ArrowLeft size={16} />
            Back to Login
          </Link>

          {!isSent ? (
            <>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white font-['Outfit'] mb-2">
                Reset Password
              </h1>
              <p className="text-slate-500 dark:text-slate-400 mb-8">
                Enter your email address and we'll send you instructions to
                reset your password.
              </p>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="name@example.com"
                  leftIcon={<Mail size={18} />}
                  error={errors.email?.message}
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                />

                <Button
                  type="submit"
                  className="w-full py-2.5 rounded-xl border-none"
                  isLoading={isSubmitting}
                  rightIcon={<Send size={18} />}
                >
                  Send Reset Link
                </Button>
              </form>
            </>
          ) : (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={32} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-['Outfit'] mb-2">
                Check your email
              </h2>
              <p className="text-slate-500 dark:text-slate-400 mb-8">
                We've sent a password reset link to your email address. Please
                follow the instructions to continue.
              </p>
              <Button
                variant="outline"
                className="w-full py-2.5 rounded-xl"
                onClick={() => navigate("/login")}
              >
                Return to Login
              </Button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPasswordPage;
