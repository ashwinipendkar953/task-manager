// src/api/user.api.ts
import { api } from "../lib/axios";

export type User = {
  _id: string;
  name: string;
  email: string;
};

export const getAllUsers = () => api.get<{ data: User[] }>("/users");

export const getUserById = (id: string) =>
  api.get<{ data: User }>(`/users/${id}`);

export const updateUser = (id: string, data: Partial<User>) =>
  api.put<{ data: User }>(`/users/me`, data);
