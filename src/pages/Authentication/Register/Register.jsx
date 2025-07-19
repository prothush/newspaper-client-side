import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useContext } from "react";
import { AuthContext } from "../../../Contexts/AuthContext/AuthProvider";
import { Link, useNavigate } from "react-router";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import axios from "axios";
import useAxios from "../../../hooks/useAxios";

const Register = () => {
  const { createUser, updateUserProfile, logOut } = useContext(AuthContext);
  const { axiosInstance } = useAxios()
  const { axiosSecure } = useAxiosSecure();
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      // Handle image upload
      const image = data.image[0];
      const formData = new FormData();
      formData.append("image", image);

      const imageRes = await axios.post(
        `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_Image_Key}`,
        formData,
        { headers: { 'Content-Type': 'multipart/form-data' } }
      );

      const imageURL = imageRes.data.data.url;

      // Create the user
      createUser(data.email, data.password)
        .then(async(res) => {
          const userInfo = {
            name: data.name,
            profile_pic: imageURL,
            email: data.email,
            role: "user",
            created_at: new Date().toISOString(),
            last_login_at: new Date().toISOString(),
          };

          // Call the backend to save the user
          await axiosInstance.post(`/users`, userInfo);

          toast.success("Registration successful!");

          // Update user profile with Firebase
          const userData = {
            displayName: data.name,
            photoURL: imageURL,
          };
          await updateUserProfile(userData);


          // Log out the user and navigate to login page
          await logOut()
          .then(()=>{
            reset()
            localStorage.removeItem("token");
            navigate("/register")
          })
          

        })
        .catch(error => {

        })

      // Prepare user data to send to backend


    } catch (error) {
      toast.error("Error: " + error.message);
    }
    
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-base-200 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Register</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input
          {...register("name", { required: true })}
          type="text"
          placeholder="Name"
          className="input input-bordered w-full"
        />
        {errors.name?.type === 'required' && <p className="text-red-500">Name is required</p>}

        <input
          {...register("email", { required: true })}
          type="email"
          placeholder="Email"
          className="input input-bordered w-full"
        />
        {errors.email?.type === 'required' && <p className="text-red-500">Email is required</p>}

        <input
          type="password"
          className="input input-bordered w-full"
          {...register('password', {
            required: 'Password is required',
            minLength: {
              value: 6,
              message: 'Password must be at least 6 characters'
            },
            pattern: {
              value: /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/,
              message: 'Password must contain at least one uppercase letter, one number, and one special character'
            }
          })}
          placeholder="Enter your password"
        />
        {errors.password && <p className="text-red-500">{errors.password.message}</p>}

        <input
          type="file"
          {...register("image", { required: "Image is required" })}
          className="file-input file-input-bordered w-full"
        />
        {errors.image && <p className="text-red-500">{errors.image.message}</p>}

        <button type="submit" className="btn btn-primary w-full">Register</button>
      </form>

      <p className="mt-4 text-center text-sm">
        Already have an account?{" "}
        <Link to="/login" className="text-blue-500 hover:underline">Login</Link>
      </p>
    </div>
  );
};

export default Register;
