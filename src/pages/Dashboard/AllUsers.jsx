import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Spinner from "../../components/Spinner";

const AllUsers = () => {
  const {axiosSecure} = useAxiosSecure();
  const queryClient = useQueryClient();

  // ✅ Load all users
  const { data: users = [], isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await axiosSecure.get("/users");
      return res.data;
    }
  });



  // ✅ Mutation: Make Admin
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
    }
  });

  if (isLoading){
    return <div className="flex items-center justify-center h-screen">
                <Spinner type="spinner" size="lg" color="primary" />
            </div>
}

  return (
    <div className="overflow-x-auto mt-6">
      <h2 className="text-2xl font-bold mb-4">All Users</h2>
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
              <td>{idx + 1}</td>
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
  );
};

export default AllUsers;
