import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { use } from "react";
import { AuthContext } from "../../../Contexts/AuthContext/AuthProvider";
import { Link, useNavigate } from "react-router";

const Register = () => {
  const {  } = use(AuthContext)
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await createUser(data.email, data.password);
      toast.success("Registration successful!");
      navigate("/");
    } catch (err) {
      toast.error("Error: " + err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-base-200 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Register</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input {...register("email")} type="email" placeholder="Email" className="input input-bordered w-full" />
        <input {...register("password")} type="password" placeholder="Password" className="input input-bordered w-full" />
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
