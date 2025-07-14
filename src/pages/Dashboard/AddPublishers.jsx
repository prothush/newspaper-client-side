import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import axios from "axios";
import useAxiosSecure from "../../hooks/useAxiosSecure";


const AddPublishers = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const {axiosSecure} = useAxiosSecure();

  const onSubmit = async (data) => {
    const imageFile = data.logo[0];
    const formData = new FormData();
    formData.append("image", imageFile);

    try {
      // ✅ Upload image using axios
      const imgRes = await axios.post(`https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_Image_Key}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      const imageUrl = imgRes.data.data.url;

      // ✅ Send to your backend
      const publisher = {
        name: data.name,
        logo: imageUrl,
        createdAt: new Date().toISOString()
      };

      const res = await axiosSecure.post("/dashboard/publishers", publisher);

      if (res.data.insertedId || res.data.acknowledged) {
        toast.success("Publisher added successfully!");
        reset();
      }
    } catch (error) {
      toast.error("Error: " + error.message);
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-8 p-6 bg-base-200 rounded-lg shadow-lg">
      <h2 className="text-xl font-bold mb-4">Add Publisher</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Name */}
        <div>
          <label className="label font-semibold">Publisher Name</label>
          <input
            type="text"
            placeholder="Enter publisher name"
            {...register("name", { required: "Name is required" })}
            className="input input-bordered w-full"
          />
          {errors.name && <p className="text-red-500">{errors.name.message}</p>}
        </div>

        {/* Logo */}
        <div>
          <label className="label font-semibold">Publisher Logo</label>
          <input
            type="file"
            accept="image/*"
            {...register("logo", { required: "Logo is required" })}
            className="file-input file-input-bordered w-full"
          />
          {errors.logo && <p className="text-red-500">{errors.logo.message}</p>}
        </div>

        <button type="submit" className="btn btn-primary w-full">Add Publisher</button>
      </form>
    </div>
  );
};

export default AddPublishers;
