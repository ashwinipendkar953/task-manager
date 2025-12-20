// src/pages/Profile.tsx
import { useState, useEffect } from "react";
import Layout from "../components/layout/Layout";
import { useAuth } from "../context/AuthContext";
import { User as UserIcon, Mail, Calendar, Edit2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { useUsers } from "../hooks/useUsers";
import Loader from "../components/ui/Loader";
import ProfileUpdateModal from "../components/profile/ProfileUpdateModal";
import { toast } from "sonner";

export default function Profile() {
  const { user: authUser } = useAuth();
  const {
    user,
    isUserLoading,
    updateProfile,
    isUpdatingProfile,
    changePassword,
    isChangingPassword,
  } = useUsers(authUser?.id);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const form = useForm<ProfileFormData>();
  const { reset, setValue, watch } = form;
  const newPassword = watch("newPassword");

  // Populate form when user data is loaded/refetched
  useEffect(() => {
    if (user) {
      setValue("name", user.name || "");
      setValue("email", user.email || "");
    }
  }, [user, setValue]);

  const handleSubmitProfile = (data: ProfileFormData) => {
    updateProfile(
      {
        name: data.name,
        email: data.email,
      },
      {
        onSuccess: () => {
          // If user is changing password
          if (data.newPassword && data.currentPassword) {
            changePassword(
              {
                currentPassword: data.currentPassword,
                newPassword: data.newPassword,
              },
              {
                onSuccess: () => {
                  toast.success("Profile and password updated successfully");
                  setIsModalOpen(false);
                  reset({
                    name: data.name,
                    email: data.email,
                    currentPassword: "",
                    newPassword: "",
                    confirmPassword: "",
                  });
                },
                onError: (err) => {
                  console.error("Failed to change password:", err);
                  toast.error(
                    "Profile updated, but password change failed. Please try again."
                  );
                },
              }
            );
          } else {
            // Only profile updated
            toast.success("Profile updated successfully");
            setIsModalOpen(false);
            reset({
              name: data.name,
              email: data.email,
              currentPassword: "",
              newPassword: "",
              confirmPassword: "",
            });
          }
        },
        onError: (error) => {
          console.error("Failed to update profile:", error);
          toast.error("Failed to update profile. Please try again.");
        },
      }
    );
  };

  if (isUserLoading) {
    return (
      <Layout>
        <Loader />
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Profile Header */}
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
          {/* Cover Section */}
          <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600" />

          {/* Profile Info */}
          <div className="px-6 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between -mt-16 mb-4">
              {/* Avatar */}
              <div className="flex items-end gap-4">
                <div className="w-32 h-32 rounded-full bg-white border-4 border-white shadow-lg flex items-center justify-center text-4xl font-bold text-indigo-600">
                  {user?.name?.charAt(0).toUpperCase() || "U"}
                </div>
                <div className="pb-2">
                  <h1 className="text-2xl font-bold text-slate-900">
                    {user?.name || "User"}
                  </h1>
                  <p className="text-sm text-slate-500">{user?.email}</p>
                </div>
              </div>

              {/* Update Button */}
              <button
                onClick={() => setIsModalOpen(true)}
                className="mt-4 sm:mt-0 flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition"
              >
                <Edit2 className="h-4 w-4" />
                Update Profile
              </button>
            </div>

            {/* Profile Details Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              {/* Name Card */}
              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg border border-slate-200">
                <div className="flex-shrink-0 w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <UserIcon className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Name</p>
                  <p className="text-sm font-semibold text-slate-900">
                    {user?.name || "Not set"}
                  </p>
                </div>
              </div>

              {/* Email Card */}
              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg border border-slate-200">
                <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Mail className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Email</p>
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {user?.email || "Not set"}
                  </p>
                </div>
              </div>

              {/* Member Since Card */}
              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-lg border border-slate-200">
                <div className="flex-shrink-0 w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Calendar className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Member Since
                  </p>
                  <p className="text-sm font-semibold text-slate-900">
                    {user?.createdAt
                      ? new Date(user.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          year: "numeric",
                        })
                      : "N/A"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info Section */}
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Account Information
          </h2>
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-sm text-slate-600">Account Status</span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                Active
              </span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-sm text-slate-600">Role</span>
              <span className="text-sm font-medium text-slate-900 capitalize">
                {user?.role || "User"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Modal extracted to separate component */}
      <ProfileUpdateModal
        isOpen={isModalOpen}
        onClose={() => {
          if (!isUpdatingProfile && !isChangingPassword) {
            setIsModalOpen(false);
          }
        }}
        form={form}
        onSubmit={handleSubmitProfile}
        isSaving={isUpdatingProfile || isChangingPassword}
      />
    </Layout>
  );
}
