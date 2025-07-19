import { use, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { AuthContext } from "../../Contexts/AuthContext/AuthProvider";
import { Link } from "react-router";

const MyArticles = () => {
  const {axiosSecure} = useAxiosSecure();
  const { user } = use(AuthContext)
  const [selectedReason, setSelectedReason] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const { data: articles = [], refetch } = useQuery({
    queryKey: ["my-articles", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/articles/user/${user?.email}`);
      return res.data;
    }
  });

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this article?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it"
    }).then(async (result) => {
      if (result.isConfirmed) {
        const res = await axiosSecure.delete(`/articles/${id}`);
        if (res.data.deletedCount > 0) {
          Swal.fire("Deleted!", "Your article has been deleted.", "success");
          refetch();
        }
      }
    });
  };

  const openReasonModal = (reason) => {
    setSelectedReason(reason);
    setModalOpen(true);
  };

  return (
    <div className="p-4 min-h-screen max-w-7xl mx-auto">
      <h2 className="text-xl font-bold mb-4">My Articles</h2>

      <div className="overflow-x-auto">
        <table className="table table-zebra">
          <thead>
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Status</th>
              <th>Premium</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {articles.map((article, index) => (
              <tr key={article._id}>
                <td>{index + 1}</td>
                <td>{article.title}</td>

                <td>
                  {article.status === "declined" ? (
                    <div className="flex gap-2 items-center">
                      <span className="text-red-500">Declined</span>
                      <button onClick={() => openReasonModal(article.reason)} className="btn btn-xs btn-outline">Reason</button>
                    </div>
                  ) : (
                    <span className={
                      article.status === "approved"
                        ? "text-green-500"
                        : "text-yellow-500"
                    }>
                      {article.status}
                    </span>
                  )}
                </td>

                <td>{article.isPremium ? "Yes" : "No"}</td>

                <td className="flex gap-2 flex-wrap">
                  <Link to={`/articles/${article._id}`} className="btn btn-sm btn-info">Details</Link>
                  <Link to={`/update-article/${article._id}`} className="btn btn-sm btn-warning">Update</Link>
                  <button onClick={() => handleDelete(article._id)} className="btn btn-sm btn-error">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Decline Reason Modal */}
      {modalOpen && (
        <dialog open className="modal">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Decline Reason</h3>
            <p className="py-4 text-gray-700">{selectedReason || "No reason provided."}</p>
            <div className="modal-action">
              <form method="dialog">
                <button onClick={() => setModalOpen(false)} className="btn">Close</button>
              </form>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
};

export default MyArticles;
