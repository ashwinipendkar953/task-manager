import { api } from "../lib/axios";

export type User = {
  _id: string;
  name: string;
  email: string;
  role?: string;
  createdAt?: string;
};

// List & single user
export const getAllUsers = () => api.get<{ data: User[] }>("/users");
export const getUserById = (id: string) =>
  api.get<{ data: User }>(`/users/${id}`);

// Update *current* logged-in user profile
export const updateMyProfile = (data: Partial<User>) =>
  api.put<{ data: User }>("/users/me", data);

// Change password for current user
export type ChangePasswordPayload = {
  currentPassword: string;
  newPassword: string;
};

export const changePassword = (payload: ChangePasswordPayload) =>
  api.post("/auth/change-password", payload);
