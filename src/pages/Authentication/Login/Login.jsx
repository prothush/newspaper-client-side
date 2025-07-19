// src/pages/Login.jsx
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../../Contexts/AuthContext/AuthProvider";
import { use } from "react";
import { toast } from "react-toastify";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import axios from "axios";

const Login = () => {
    const { signIn, signInGoogle } = use(AuthContext);
    const { register, handleSubmit } = useForm();
    const navigate = useNavigate();
    const location = useLocation()
    const { axiosSecure } = useAxiosSecure()
    const from = location.state?.from || "/"

    const onSubmit = async (data) => {

        await signIn(data.email, data.password)
            .then(res => {
                axios.post("https://newspaper-server-side-neon.vercel.app/jwt", { email: data.email })
                    .then(res => {
                        
                        localStorage.setItem("token", res.data)
                    })
                toast.success("Login successful!");
                navigate(from);
            })
            .catch(error => {
                toast.error(error.message);
            })

    };

    const handleGoogle = async () => {

        signInGoogle()
            .then(async (result) => {
                const user = result.user
                const userInfo = {
                    name: user.displayName,
                    profile_pic: user.photoURL,
                    email: user.email,
                    role: "user",
                    created_at: new Date().toISOString(),
                    last_log_in: new Date().toISOString()
                }

                const res = await axiosSecure.post("/users", userInfo)
                axios.post("https://newspaper-server-side-neon.vercel.app/jwt", { email: userInfo.email })
                    .then(res => {
                        
                        localStorage.setItem("token", res.data)
                    })


                toast.success("Login successful with google sign!")
                navigate(from);

            })
            .catch(error => {

            })


    };

    return (
        <div className="max-w-md mx-auto my-10 p-6 bg-base-200 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-4">Login</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <input {...register("email")} type="email" placeholder="Email" className="input input-bordered w-full" />
                <input {...register("password")} type="password" placeholder="Password" className="input input-bordered w-full" />
                <button type="submit" className="btn btn-primary w-full">Login</button>
            </form>
            <div className="divider">OR</div>
            <button onClick={handleGoogle} className="btn btn-outline w-full">Sign in with Google</button>
            <p className="mt-4 text-center text-sm">
                Don't have an account?{" "}
                <Link to="/register" className="text-blue-500 hover:underline">Register</Link>
            </p>
        </div>
    );
};

export default Login;
