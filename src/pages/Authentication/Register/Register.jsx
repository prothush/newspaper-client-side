import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { use } from "react";
import { AuthContext } from "../../../Contexts/AuthContext/AuthProvider";
import { Link, useNavigate } from "react-router";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const Register = () => {
  const {createUser} = use(AuthContext)
  const {axiosSecure}= useAxiosSecure()
  const { register, handleSubmit, formState: {errors} } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
   await createUser(data.email, data.password)
    .then(result=>{
      
      const userInfo= {
        email: result.user.email,
        role: "user",
        created_at: new Date().toISOString(),
        last_login_at: new Date().toISOString()
      }
      const res= axiosSecure.post(`/users`, userInfo)
      console.log("After success send to db", res.data)
      toast.success("Registration successful!");
      navigate("/");
    })
    .catch(error=>{
      toast.error("Error: " + error.message);
    })
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-base-200 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Register</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input {...register("email", {required: true})} type="email" placeholder="Email" className="input input-bordered w-full"/>
        {errors.email?.type === 'required' && <p className="text-red-500">Email is required</p>}
         <input type="password" className="input input-bordered w-full"
        {...register('password', {
          required: 'Password is required',
          minLength: {
            value: 6,
            message: 'Password must be at least 6 characters'
          },
          pattern: {
            value: /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/,
            message:
              'Password must contain at least one uppercase letter, one number, and one special character'
          }
        })}
        placeholder="Enter your password"
      />
      {errors.password && <p className="text-red-500">{errors.password.message}</p>}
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
