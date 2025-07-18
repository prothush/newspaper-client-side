import { use, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Spinner from "../../components/Spinner";
import { AuthContext } from "../../Contexts/AuthContext/AuthProvider";

const AllUsers = () => {
  const {loading, user}= use(AuthContext)
  const { axiosSecure } = useAxiosSecure();
  const queryClient = useQueryClient();

  const [page, setPage] = useState(1);
  const limit = 5;

  const { data, isLoading } = useQuery({
    queryKey: ["users", page],
    enabled: !loading && !!user,
    queryFn: async () => {
      const res = await axiosSecure.get(`/users?page=${page}&limit=${limit}`);
      return res.data;
    },
  });

  const users = data?.users || [];
  const totalUsers = data?.total || 0;
  const totalPages = Math.ceil(totalUsers / limit);

  const { mutate: makeAdmin, isPending } = useMutation({
    mutationFn: async (userId) => {
      const res = await axiosSecure.patch(`/users/admin/${userId}`);
      return res.data;
    },
    onSuccess: () => {
      toast.success("User promoted to admin");
      queryClient.invalidateQueries(["users"]);
    },
    onError: () => {
      toast.error("Failed to make admin");
    },
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Spinner type="spinner" size="lg" color="primary" />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen p-6">
      <h2 className="text-2xl font-bold mb-4">All Users</h2>
      
      <div className="flex-grow overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead className="bg-base-200">
            <tr>
              <th>#</th>
              <th>Picture</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, idx) => (
              <tr key={user._id}>
                <td>{(page - 1) * limit + idx + 1}</td>
                <td>
                  <div className="avatar">
                    <div className="w-12 rounded-full">
                      <img src={user.profile_pic || "/default-avatar.png"} alt="User" />
                    </div>
                  </div>
                </td>
                <td>{user.name || "N/A"}</td>
                <td>{user.email}</td>
                <td>
                  {user.role === "admin" ? (
                    <span className="text-success font-semibold">Admin</span>
                  ) : (
                    <button
                      onClick={() => makeAdmin(user._id)}
                      className="btn btn-xs btn-primary"
                      disabled={isPending}
                    >
                      Make Admin
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 📌 Pagination Fixed to Bottom */}
      <div className="flex justify-center mt-6">
        <div className="join space-x-2">
          {Array.from({ length: totalPages }, (_, idx) => (
            <button
              key={idx}
              onClick={() => setPage(idx + 1)}
              className={`join-item btn btn-sm ${page === idx + 1 ? "btn-primary" : "btn-outline"}`}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllUsers;
