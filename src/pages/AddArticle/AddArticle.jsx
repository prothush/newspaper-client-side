import React, { use } from 'react';
import { useForm, Controller } from 'react-hook-form';
import Select from 'react-select';
import Swal from 'sweetalert2';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import { AuthContext } from '../../Contexts/AuthContext/AuthProvider';
import axios from 'axios';


const tagOptions = [
  { value: 'Politics', label: 'Politics' },
  { value: 'Sports', label: 'Sports' },
  { value: 'Technology', label: 'Technology' },
  { value: 'Entertainment', label: 'Entertainment' },
  { value: 'Health', label: 'Health' }
];

const AddArticle = () => {
  const { axiosSecure } = useAxiosSecure();
  const { user } = use(AuthContext)
  const { register, handleSubmit, control, reset } = useForm({
    defaultValues: {
      tags: []
    }
  });

  // Fetch publishers using TanStack Query + axiosSecure
  const { data: publishers = [], isLoading, isError } = useQuery({
    queryKey: ['publishers'],
    queryFn: async () => {
      const res = await axiosSecure.get('/publishers');
      return res.data;
    }
  });

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append('image', data.image[0]);

      // Upload image using secure axios
      const imgRes = await axios.post(`https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_Image_Key}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const imageUrl = imgRes.data.data.url;
      const articleData = {
        author_name: user.displayName,
        author_email: user.email,
        author_photo: user.photoURL,
        title: data.title,
        image: imageUrl,
        publisher: data.publisher,
        tags: data.tags.map(tag => tag.value),
        description: data.description,
        status: 'pending',
        isPremium: false,
        views: 0,
        createdAt: new Date().toISOString()
      };


      // Submit article
      const res = await axiosSecure.post('/articles', articleData);
      if (res.status === 201) {
        Swal.fire('Success', 'Article submitted for review.', 'success');
        reset();
      }

      Swal.fire('Success', 'Article submitted for review.', 'success');
      reset();

    } catch (error) {
      if (error.response?.status === 403) {
        Swal.fire('Not Allowed', error.response.data?.error || 'You cannot post more than one article.', 'warning');
      } else {
        Swal.fire('Error', 'Something went wrong!', 'error');
      }
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-base-200 rounded-xl shadow-xl my-10">
      <h2 className="text-2xl font-bold mb-4">Add New Article</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        {/* Title */}
        <div>
          <label className="label">Title</label>
          <input {...register('title')} type="text" required className="input input-bordered w-full" />
        </div>

        {/* Image */}
        <div>
          <label className="label">Upload Image</label>
          <input {...register('image')} type="file" accept="image/*" required className="file-input file-input-bordered w-full" />
        </div>

        {/* Publisher */}
        <div>
          <label className="label">Publisher</label>
          {isLoading ? (
            <p className="text-sm">Loading publishers...</p>
          ) : isError ? (
            <p className="text-sm text-error">Failed to load publishers.</p>
          ) : (
            <select {...register('publisher')} className="select select-bordered w-full" required>
              <option value="">Select Publisher</option>
              {publishers.map(pub => (
                <option key={pub._id} value={pub.name}>{pub.name}</option>
              ))}
            </select>
          )}
        </div>

        {/* Tags Multi Select */}
        <div>
          <label className="label">Tags</label>
          <Controller
            name="tags"
            control={control}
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

        {/* Description */}
        <div>
          <label className="label">Description</label>
          <textarea {...register('description')} required className="textarea textarea-bordered w-full" rows="5"></textarea>
        </div>

        {/* Submit */}
        <div>
          <button type="submit" className="btn btn-primary w-full">Submit Article</button>
        </div>

      </form>
    </div>
  );
};

export default AddArticle;
