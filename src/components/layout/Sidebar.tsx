// src/components/layout/Sidebar.tsx
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  User as UserIcon,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function Sidebar() {
  const location = useLocation();
  const { user, isLoggedIn, logout } = useAuth(); // ✅ Use AuthContext
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const isActive = (path: string) =>
    location.pathname === path
      ? "bg-slate-800 text-white"
      : "text-slate-200 hover:bg-slate-800 hover:text-white";

  const initials =
    user?.name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "U";

  const userName = user?.name || "User";
  const userEmail = user?.email || "user@example.com";

  const handleLogout = async () => {
    await logout();
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 shadow-lg hover:bg-slate-50"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex h-screen w-64 flex-col border-r border-slate-800 bg-slate-900 text-slate-100">
        {/* Logo / brand */}
        <div className="flex h-16 items-center gap-2 px-5 border-b border-slate-800">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/20 border border-indigo-400/40">
            <span className="h-5 w-5 rounded-md bg-indigo-400" />
          </span>
          <div>
            <p className="text-sm font-semibold tracking-tight">TaskFlow</p>
            <p className="text-[11px] text-slate-400">Task manager dashboard</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          <Link
            to="/dashboard"
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${isActive(
              "/dashboard"
            )}`}
          >
            <LayoutDashboard className="h-4 w-4" />
            <span>Dashboard</span>
          </Link>

          <Link
            to="/profile"
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${isActive(
              "/profile"
            )}`}
          >
            <UserIcon className="h-4 w-4" />
            <span>Profile</span>
          </Link>
        </nav>

        {/* User section at bottom - only show if logged in */}
        {isLoggedIn && (
          <div className="border-t border-slate-800 px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-xs font-semibold">
                {initials}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-slate-50">
                  {userName}
                </p>
                <p className="truncate text-xs text-slate-400">{userEmail}</p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="mt-3 inline-flex w-full items-center justify-between rounded-md bg-slate-800/70 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700/80 transition"
            >
              <span>Logout</span>
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </aside>

      {/* Mobile Full-screen Overlay */}
      {isMobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          onClick={() => setIsMobileOpen(false)}
        >
          <div
            className="fixed inset-y-0 left-0 w-80 max-w-[90vw] h-full bg-slate-900 border-r border-slate-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
          >
            {/* Mobile Header with close button */}
            <div className="flex items-center justify-between h-16 px-5 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/20 border border-indigo-400/40">
                  <span className="h-5 w-5 rounded-md bg-indigo-400" />
                </span>
                <div>
                  <p className="text-sm font-semibold tracking-tight text-white">
                    TaskFlow
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsMobileOpen(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Mobile Navigation */}
            <nav className="flex-1 px-3 py-6 space-y-2">
              <Link
                to="/dashboard"
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium transition w-full ${isActive(
                  "/dashboard"
                )}`}
                onClick={() => setIsMobileOpen(false)}
              >
                <LayoutDashboard className="h-5 w-5 shrink-0" />
                <span>Dashboard</span>
              </Link>

              <Link
                to="/profile"
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium transition w-full ${isActive(
                  "/profile"
                )}`}
                onClick={() => setIsMobileOpen(false)}
              >
                <UserIcon className="h-5 w-5 shrink-0" />
                <span>Profile</span>
              </Link>
            </nav>

            {/* Mobile User section - only show if logged in */}
            {isLoggedIn && (
              <div className="border-t border-slate-800 px-4 py-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-800 text-sm font-semibold">
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-base font-semibold text-slate-50 truncate">
                      {userName}
                    </p>
                    <p className="text-sm text-slate-400 truncate">
                      {userEmail}
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 rounded-xl bg-slate-800/70 px-4 py-3 text-sm font-medium text-slate-200 hover:bg-slate-700/80 transition"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
