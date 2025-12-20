// src/pages/Register.tsx
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Eye, EyeOff, AlertCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import type { RegisterPayload } from "../api/auth.api";
import { toast } from "sonner"; // ✅ Import toast
import Button from "../components/ui/Button";

export default function Register() {
  const {
    register: registerField,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterPayload & { confirmPassword: string }>();
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const password = watch("password");

  const onSubmit = async (
    data: RegisterPayload & { confirmPassword: string }
  ) => {
    // Validate passwords match
    if (data.password !== data.confirmPassword) {
      toast.error("Passwords don't match", {
        description: "Please make sure both passwords are the same",
      });
      return;
    }

    try {
      setIsLoading(true);
      const { confirmPassword, ...registerData } = data;
      await registerUser(registerData);

      // ✅ Success toast
      toast.success("Account created successfully!", {
        description: "Welcome to TaskFlow. Redirecting to dashboard...",
        duration: 2000,
      });

      setTimeout(() => navigate("/dashboard"), 1000);
    } catch (err: any) {
      // ✅ Error toast
      toast.error("Registration failed", {
        description:
          err.response?.data?.message ||
          "Unable to create account. Please try again.",
        duration: 4000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="max-w-5xl w-full mx-4 bg-white shadow-xl rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left: Illustration / marketing copy */}
        <div className="relative hidden md:flex items-center justify-center bg-gradient-to-br from-indigo-600 via-blue-600 to-sky-500 p-8">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,_#ffffff_0,_transparent_60%),_radial-gradient(circle_at_bottom,_#0ea5e9_0,_transparent_55%)]" />
          <div className="relative z-10 text-white space-y-4">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 border border-white/20">
                <span className="h-6 w-6 rounded-md bg-white/80" />
              </span>
              <span className="text-xl font-semibold tracking-tight">
                TaskFlow
              </span>
            </div>
            <h1 className="text-3xl font-semibold leading-snug">
              Join your team,
              <br />
              own every task.
            </h1>
            <p className="text-sm text-blue-100 max-w-xs">
              Create your TaskFlow account and start organizing projects, due
              dates, and priorities in one focused dashboard.
            </p>
            <ul className="text-sm text-blue-100 space-y-1">
              <li>• Plan, assign, and track tasks.</li>
              <li>• Collaborate in real time.</li>
              <li>• View progress at a glance.</li>
            </ul>
          </div>
        </div>

        {/* Right: Register form */}
        <div className="flex items-center justify-center p-8 md:p-10">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="w-full max-w-sm space-y-6"
          >
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">
                Create your account
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Sign up to start managing your tasks in TaskFlow.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Full name
                </label>
                <input
                  id="name"
                  type="text"
                  {...registerField("name", { required: "Name is required" })}
                  placeholder="Jane Doe"
                  className={`block w-full rounded-lg border bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition ${
                    errors.name ? "border-red-300" : "border-slate-300"
                  }`}
                />
                {errors.name && (
                  <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  {...registerField("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                  placeholder="you@example.com"
                  className={`block w-full rounded-lg border bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition ${
                    errors.email ? "border-red-300" : "border-slate-300"
                  }`}
                />
                {errors.email && (
                  <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    {...registerField("password", {
                      required: "Password is required",
                      minLength: {
                        value: 6,
                        message: "Password must be at least 6 characters",
                      },
                    })}
                    placeholder="Create a strong password"
                    className={`block w-full rounded-lg border bg-slate-50 px-3 py-2 pr-10 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition ${
                      errors.password ? "border-red-300" : "border-slate-300"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-white"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Confirm password
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={showConfirm ? "text" : "password"}
                    {...registerField("confirmPassword", {
                      required: "Please confirm your password",
                    })}
                    placeholder="Re-enter your password"
                    className={`block w-full rounded-lg border bg-slate-50 px-3 py-2 pr-10 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition ${
                      errors.confirmPassword
                        ? "border-red-300"
                        : "border-slate-300"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((prev) => !prev)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-white"
                    aria-label={showConfirm ? "Hide password" : "Show password"}
                  >
                    {showConfirm ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>
            </div>

            <Button
              type="submit"
              isLoading={isLoading}
              loadingText="Creating account..."
              fullWidth
            >
              Create account
            </Button>

            <p className="text-center text-xs text-slate-500">
              Already have an account?{" "}
              <a
                href="/"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Log in
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
