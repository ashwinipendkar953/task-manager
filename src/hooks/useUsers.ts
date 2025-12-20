import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAllUsers,
  getUserById,
  updateMyProfile,
  changePassword,
  type ChangePasswordPayload,
} from "../api/user.api";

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

  // Update current user's profile
  const updateProfileMutation = useMutation({
    mutationFn: updateMyProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      if (userId) {
        queryClient.invalidateQueries({ queryKey: ["user", userId] });
      }
    },
  });

  // Change password
  const changePasswordMutation = useMutation({
    mutationFn: (payload: ChangePasswordPayload) => changePassword(payload),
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
    updateProfile: updateProfileMutation.mutate,
    isUpdatingProfile: updateProfileMutation.isPending,

    changePassword: changePasswordMutation.mutate,
    isChangingPassword: changePasswordMutation.isPending,

    // Refetch helpers
    refetchUsers: usersQuery.refetch,
    refetchUser: userQuery.refetch,
  };
};
