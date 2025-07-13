// src/pages/Login.jsx
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../../Contexts/AuthContext/AuthProvider";
import { use } from "react";
import { toast } from "react-toastify";

const Login = () => {
    const { signIn } = use(AuthContext);
    const { register, handleSubmit } = useForm();
    const navigate = useNavigate();
    const location= useLocation()
    const from= location.state?.pathname || "/"

    const onSubmit = async (data) => {

        await signIn(data.email, data.password)
            .then(res => {
                toast.success("Login successful!");
                navigate(from);
            })
            .catch(error=>{
                toast.error(error.message);
            })

    };

    const handleGoogle = async () => {
        try {
            await googleLogin();
            navigate("/");
        } catch (err) {
            alert("Google login failed: " + err.message);
        }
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
