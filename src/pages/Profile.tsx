import Layout from "../components/layout/Layout";
import { useForm } from "react-hook-form";
// import { updateProfile } from "../api/user.api";

export default function Profile() {
  const { register, handleSubmit } = useForm();

  const onSubmit = async (data: any) => {
    // await updateProfile(data);
    alert("Profile updated");
  };

  return (
    <Layout>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-6 shadow max-w-md"
      >
        <h2 className="text-xl mb-4">Update Profile</h2>
        <input {...register("name")} placeholder="Name" />
        <button>Update</button>
      </form>
    </Layout>
  );
}
