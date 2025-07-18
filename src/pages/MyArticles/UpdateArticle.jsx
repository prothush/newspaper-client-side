import { useParams, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { useForm, Controller } from "react-hook-form";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Select from "react-select";
import Spinner from "../../components/Spinner";
import Swal from "sweetalert2";

const tagOptions = [
  { value: 'Politics', label: 'Politics' },
  { value: 'Sports', label: 'Sports' },
  { value: 'Technology', label: 'Technology' },
  { value: 'Entertainment', label: 'Entertainment' },
  { value: 'Health', label: 'Health' }
];

const UpdateArticle = () => {
  const { id } = useParams();
  const { axiosSecure } = useAxiosSecure();
  const navigate = useNavigate();

  const { data: article, isLoading } = useQuery({
    queryKey: ["article-update", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/articles/${id}`);
      return res.data;
    },
  });

  const { register, handleSubmit, control } = useForm();

  const onSubmit = async (data) => {
    const updateData = {
      title: data.title,
      description: data.description,
      tags: data.tags.map(tag => tag.value), // Extract string values
    };

    const res = await axiosSecure.patch(`/articles/${id}`, updateData);
    console.log(res.data)
    if (res.data.modifiedCount > 0) {
      Swal.fire({
        title: "Article updated!",
        icon: "success",
        draggable: true
      });
      navigate("/my-articles");
    }
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen">
      <Spinner type="spinner" size="lg" color="primary" />
    </div>
  };

  return (
    <div className="min-h-[70vh] flex items-center">
      <div className="max-w-xl mx-auto p-6 bg-base-200 rounded shadow flex-1">
        <h2 className="text-xl font-bold mb-4">Update Article</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          {/* Title */}
          <input
            defaultValue={article.title}
            {...register("title", { required: true })}
            className="input input-bordered w-full"
            placeholder="Article Title"
          />

          {/* Description */}
          <textarea
            defaultValue={article.description}
            {...register("description", { required: true })}
            className="textarea textarea-bordered w-full"
            placeholder="Description"
          ></textarea>

          {/* Tags Multi Select */}
          <div>
            <label className="label">Tags</label>
            <Controller
              name="tags"
              control={control}
              defaultValue={article.tags?.map(tag => ({ label: tag, value: tag })) || []}
              rules={{ required: true }}
              render={({ field }) => (
                <Select
                  {...field}
                  options={tagOptions}
                  isMulti
                  className="react-select-container"
                  classNamePrefix="react-select"
                />
              )}
            />
          </div>

          {/* Submit */}
          <button type="submit" className="btn btn-primary w-full">Update Article</button>
        </form>
      </div>
    </div>
  );
};

export default UpdateArticle;
