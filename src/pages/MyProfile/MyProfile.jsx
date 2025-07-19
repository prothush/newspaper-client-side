import { useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { use, useEffect } from "react";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { AuthContext } from "../../Contexts/AuthContext/AuthProvider";
import Swal from "sweetalert2";
import Spinner from "../../components/Spinner";

const MyProfile = () => {
    const { user, updateUserProfile } = use(AuthContext);
    const { axiosSecure } = useAxiosSecure();
    const {
        register,
        handleSubmit,
        reset,
        setValue,
        formState: { errors }
    } = useForm();

    // Load current user data
    const { data: userData = {}, isLoading, refetch } = useQuery({
        queryKey: ["user", user?.email],
        enabled: !!user?.email,
        queryFn: async () => {
            const res = await axiosSecure.get(`/user/${user.email}`);
            return res.data;
        }
    });


    useEffect(() => {
        if (userData) {
            setValue("name", userData.name || "")
        }
    }, [userData, setValue]);

    const onSubmit = async (data) => {
        try {
            let photoUrl = data.photo;

            // If user uploaded new file
            if (data.imageFile?.[0]) {
                const formData = new FormData();
                formData.append("image", data.imageFile[0]);

                const res = await fetch(`https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_Image_Key}`, {
                    method: "POST",
                    body: formData
                });
                const imgData = await res.json();
                photoUrl = imgData.data.url;
            }

            const updatedUserData = {
                displayName: data.name,
                photoURL: photoUrl
            }

            updateUserProfile(updatedUserData)


            const updatedUser = {
                name: data.name,
                profile_pic: photoUrl
            };

            
            Swal.fire({
                title: "Do you want to save the changes?",
                showDenyButton: true,
                showCancelButton: true,
                confirmButtonText: "Save",
                denyButtonText: `Don't save`
            }).then(async(result) => {
                /* Read more about isConfirmed, isDenied below */
                if (result.isConfirmed) {
                    Swal.fire("Saved!", "", "success");
                    await axiosSecure.patch(`/users/${user.email}`, updatedUser);
                    refetch()
                } else if (result.isDenied) {
                    Swal.fire("Changes are not saved", "", "info");
                }
            });


        } catch (error) {
            toast.error("Update failed: " + error.message);
        }
    };

    if (isLoading) {
            return <div className="flex items-center justify-center h-screen">
                <Spinner type="spinner" size="lg" color="primary" />
            </div>
        }

    return (
        <div className="max-w-2xl mx-auto p-6 bg-base-200 rounded shadow-lg my-10">
            <h2 className="text-2xl font-bold mb-4">My Profile</h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Name */}
                <div>
                    <label className="label">Name</label>
                    <input
                        {...register("name", { required: true })}
                        className="input input-bordered w-full"
                        placeholder="Your Name"
                    />
                    {errors.name && <p className="text-red-500">Name is required</p>}
                </div>

                {/* Email (read-only) */}
                <div>
                    <label className="label">Email</label>
                    <input
                        value={user.email}
                        readOnly
                        className="input input-bordered w-full bg-gray-100"
                    />
                </div>

                {/* Profile Photo URL */}
                <div>
                    <label className="label">Current Photo</label>
                    {userData?.profile_pic && (
                        <img src={userData.profile_pic} alt="profile" className="w-20 h-20 rounded-full mb-2" />
                    )}
                </div>

                {/* Image File Upload */}
                <div>
                    <label className="label">Upload New Photo</label>
                    <input type="file" {...register("imageFile")} className="file-input file-input-bordered w-full" />
                </div>

                <button type="submit" className="btn btn-primary w-full">Update Profile</button>
            </form>
        </div>
    );
};

export default MyProfile;
