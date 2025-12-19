// src/api/auth.api.ts
import { api } from "../lib/axios";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
};

// Response types matching your backend
type AuthResponse = {
  success: boolean;
  message: string;
  data: AuthUser;
};

export const registerUser = (data: RegisterPayload) =>
  api.post<AuthResponse>("/auth/register", data);

export const loginUser = (data: LoginPayload) =>
  api.post<AuthResponse>("/auth/login", data);

export const logoutUser = () => api.post("/auth/logout");
