// src/pages/Login.tsx
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import type { LoginPayload } from "../api/auth.api";

export default function Login() {
  const { register, handleSubmit } = useForm<LoginPayload>();
  const { login } = useAuth(); // ✅ Use context
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data: LoginPayload) => {
    try {
      setIsLoading(true);
      setError("");
      await login(data); // ✅ Use context login
      navigate("/dashboard"); // ✅ Use navigate instead of window.location
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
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
              Organize your work,
              <br />
              hit every deadline.
            </h1>
            <p className="text-sm text-blue-100 max-w-xs">
              Centralize your tasks, collaborate with your team, and stay on top
              of priorities in a single, focused workspace.
            </p>
            <ul className="text-sm text-blue-100 space-y-1">
              <li>• Smart project and task tracking.</li>
              <li>• Real-time team collaboration.</li>
              <li>• Insightful productivity analytics.</li>
            </ul>
          </div>
        </div>

        {/* Right: Login form */}
        <div className="flex items-center justify-center p-8 md:p-10">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="w-full max-w-sm space-y-6"
          >
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">
                Welcome back
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Sign in to your TaskFlow account to manage your tasks.
              </p>
            </div>

            {/* ✅ Error message */}
            {error && (
              <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800">
                {error}
              </div>
            )}

            <div className="space-y-4">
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
                  {...register("email", { required: true })}
                  placeholder="you@example.com"
                  className="block w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                />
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
                    {...register("password", { required: true })}
                    placeholder="Enter your password"
                    className="block w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 pr-10 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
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
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Signing in..." : "Sign in"}
            </button>

            <p className="text-center text-xs text-slate-500">
              Don&apos;t have an account?{" "}
              <a
                href="/register"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Sign up
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
