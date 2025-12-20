// src/hooks/useUsers.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAllUsers, updateUser, getUserById } from "../api/user.api";

export const useUsers = (userId?: string) => {
  const queryClient = useQueryClient();

  // Fetch all users
  const usersQuery = useQuery({
    queryKey: ["users"],
    queryFn: getAllUsers,
  });

  // Fetch single user (only when userId exists)
  const userQuery = useQuery({
    queryKey: ["user", userId],
    queryFn: () => getUserById(userId!),
    enabled: !!userId,
  });

  // Update user mutation
  const updateUserMutation = useMutation({
    mutationFn: updateUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      if (userId) {
        queryClient.invalidateQueries({ queryKey: ["user", userId] });
      }
    },
  });

  return {
    // All users
    users: usersQuery.data?.data?.data || [],
    isUsersLoading: usersQuery.isLoading,
    isUsersError: usersQuery.isError,
    usersError: usersQuery.error,

    // Single user
    user: userQuery.data?.data?.data || null,
    isUserLoading: userQuery.isLoading,
    isUserError: userQuery.isError,

    // Mutations
    updateUser: updateUserMutation.mutate,
    isUpdating: updateUserMutation.isPending,

    // Refetch helpers
    refetchUsers: usersQuery.refetch,
    refetchUser: userQuery.refetch,
  };
};
