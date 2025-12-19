// src/components/layout/Header.tsx
import { Bell, Menu } from "lucide-react";
import { useLocation } from "react-router-dom";

// Route configuration for dynamic titles
const routeConfig: Record<string, { title: string; subtitle: string }> = {
  "/dashboard": {
    title: "Dashboard",
    subtitle: "Overview of your tasks and projects",
  },
  "/profile": {
    title: "Profile",
    subtitle: "Manage your account settings and preferences",
  },
  "/tasks": {
    title: "Tasks",
    subtitle: "View and manage all your tasks",
  },
  "/projects": {
    title: "Projects",
    subtitle: "Browse and organize your projects",
  },
};

export default function Header() {
  const location = useLocation();

  // Get current route config or default
  const currentRoute = routeConfig[location.pathname] || {
    title: "TaskFlow",
    subtitle: "Task management made simple",
  };

  return (
    <header className="h-16 flex items-center justify-between border-b border-slate-200 bg-white px-5 md:px-6">
      <div className="flex items-center gap-3">
        {/* Mobile menu button - hidden on desktop (Sidebar handles it) */}
        <div className="md:hidden">
          {/* This space is for the Sidebar's mobile button */}
        </div>
        <div>
          <h1 className="text-lg font-semibold text-slate-900">
            {currentRoute.title}
          </h1>
          <p className="text-xs text-slate-500">{currentRoute.subtitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Notifications */}
        {/* <button className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-50 transition">
          <Bell className="h-4 w-4" />
        </button> */}
      </div>
    </header>
  );
}
