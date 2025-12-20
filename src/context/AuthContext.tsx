// src/context/AuthContext.tsx
import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import {
  loginUser,
  logoutUser,
  registerUser,
  type AuthUser,
  type LoginPayload,
  type RegisterPayload,
} from "../api/auth.api";
import { api } from "../lib/axios";

type AuthContextValue = {
  user: AuthUser | null;
  loading: boolean;
  isLoggedIn: boolean;
  login: (data: LoginPayload) => Promise<void>;
  register: (data: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const USER_STORAGE_KEY = "taskflow_user";

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const res = await api.get("/auth/me"); // cookie-based check
        const userData = res.data.data;

        setUser(userData);
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData));
      } catch {
        setUser(null);
        localStorage.removeItem(USER_STORAGE_KEY);
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  const login = async (data: LoginPayload) => {
    const res = await loginUser(data);
    // Backend returns user in response and sets cookie
    if (res.data?.data) {
      const userData = res.data.data;
      setUser(userData);
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData));
    }
  };

  const register = async (data: RegisterPayload) => {
    const res = await registerUser(data);
    // Backend returns user in response and sets cookie
    if (res.data?.data) {
      const userData = res.data.data;
      setUser(userData);
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData));
    }
  };

  const logout = async () => {
    try {
      await logoutUser();
    } finally {
      setUser(null);
      localStorage.removeItem(USER_STORAGE_KEY);
      window.location.href = "/";
    }
  };

  const value: AuthContextValue = {
    user,
    loading,
    isLoggedIn: !!user,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
