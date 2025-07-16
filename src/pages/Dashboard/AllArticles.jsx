import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Spinner from "../../components/Spinner";

const AllArticles = () => {
    const { axiosSecure } = useAxiosSecure();
    const queryClient = useQueryClient();
    const [selectedArticle, setSelectedArticle] = useState(null);
    const [declineReason, setDeclineReason] = useState("");

    // ✅ Load all articles
    const { data: articles = [], isLoading } = useQuery({
        queryKey: ["admin-articles"],
        queryFn: async () => {
            const res = await axiosSecure.get("/admin/articles");
            return res.data;

        }
    });

    // ✅ Approve article
    const approveArticle = async (id) => {
        await axiosSecure.patch(`/articles/approve/${id}`);
        queryClient.invalidateQueries(["admin-articles"]);
    };

    // ✅ Make premium
    const makePremium = async (id) => {
        await axiosSecure.patch(`/articles/premium/${id}`);
        queryClient.invalidateQueries(["admin-articles"]);
    };

    // ✅ Delete article
    const deleteArticle = async (id) => {
        const confirm = await Swal.fire({
            title: "Are you sure?",
            text: "This article will be deleted permanently.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, delete it!",
        });

        if (confirm.isConfirmed) {
            await axiosSecure.delete(`/articles/${id}`);
            queryClient.invalidateQueries(["admin-articles"]);
            Swal.fire("Deleted!", "Article has been deleted.", "success");
        }
    };

    // ✅ Submit decline
    const handleDeclineSubmit = async () => {
        await axiosSecure.patch(`/articles/decline/${selectedArticle._id}`, {
            reason: declineReason
        });
        queryClient.invalidateQueries(["admin-articles"]);
        setSelectedArticle(null);
        setDeclineReason("");
    };

    if (isLoading) {
        return <div className="flex items-center justify-center h-screen">
            <Spinner type="spinner" size="lg" color="primary" />
        </div>
    }

        return (
            <div className="overflow-x-auto mt-6">
                <h2 className="text-2xl font-bold mb-4">All Articles</h2>
                <table className="table w-full">
                    <thead className="bg-base-200">
                        <tr>
                            <th>#</th>
                            <th>Title</th>
                            <th>Author</th>
                            <th>Posted</th>
                            <th>Status</th>
                            <th>Publisher</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {articles.map((article, i) => (
                            <tr key={article._id}>
                                <td>{i + 1}</td>
                                <td>{article.title}</td>
                                <td>
                                    <div className="flex items-center gap-2">
                                        <img src={article.author_photo} className="w-10 h-10 rounded-full" alt="Author" />
                                        <div>
                                            <p>{article.author_name}</p>
                                            <small>{article.author_email}</small>
                                        </div>
                                    </div>
                                </td>
                                <td>{new Date(article.createdAt).toLocaleDateString()}</td>
                                <td>
                                    {article.status === "approved" && (
                                        <span className="text-green-600 font-semibold">Approved</span>
                                    )}
                                    {article.status === "pending" && (
                                        <span className="text-yellow-600 font-semibold">Pending</span>
                                    )}
                                    {article.status === "declined" && (
                                        <span className="text-red-600 font-semibold">Declined</span>
                                    )}
                                </td>
                                <td>{article.publisher}</td>
                                <td className="space-x-1 space-y-2">
                                    {article.status === "pending" && (
                                        <>
                                            <button onClick={() => approveArticle(article._id)} className="btn btn-xs btn-success">Approve</button>
                                            <button onClick={() => setSelectedArticle(article)} className="btn btn-xs btn-warning">Decline</button>
                                        </>
                                    )}

                                    {article.status === "declined" && article.declineReason && (
                                        <div className="tooltip tooltip-left" data-tip={`Reason: ${article.declineReason}`}>
                                            <span className="badge badge-error">Declined</span>
                                        </div>
                                    )}

                                    <button onClick={() => deleteArticle(article._id)} className="btn btn-xs btn-error">Delete</button>

                                    {!article.isPremium && article.status === "approved" && (
                                        <button onClick={() => makePremium(article._id)} className="btn btn-xs btn-info">Make Premium</button>
                                    )}

                                    {article.isPremium && (
                                        <span className="badge badge-info">Premium</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* ✅ Decline Modal */}
                {selectedArticle && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                        <div className="bg-white p-6 rounded-lg w-96">
                            <h3 className="text-lg font-semibold mb-2">Decline Article</h3>
                            <textarea
                                className="textarea textarea-bordered w-full mb-4"
                                placeholder="Write reason for decline"
                                value={declineReason}
                                onChange={(e) => setDeclineReason(e.target.value)}
                            ></textarea>
                            <div className="flex justify-end gap-2">
                                <button className="btn btn-sm btn-outline" onClick={() => setSelectedArticle(null)}>Cancel</button>
                                <button className="btn btn-sm btn-warning" onClick={handleDeclineSubmit}>Submit</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        );
    };

    export default AllArticles;
