import { use, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { AuthContext } from "../../Contexts/AuthContext/AuthProvider";
import useUserRole from "../../hooks/useUserRole";
import Spinner from "../../components/Spinner";


const Articles = () => {
  const {axiosSecure} = useAxiosSecure();
  const { user, subscription } = use(AuthContext); // Assume this gives you subscription status
  const [search, setSearch] = useState("");
  const [publisher, setPublisher] = useState("");
  const [tag, setTag] = useState("");
  const {isPremium}= useUserRole()

  // Load publishers and tags for filters
  const { data: publishers = [] } = useQuery({
    queryKey: ["publishers"],
    queryFn: async () => {
      const res = await axiosSecure.get("/publishers");
      return res.data;
    }
  });

  const { data: articles = [], isLoading } = useQuery({
    queryKey: ["approved-articles", search, publisher, tag],
    queryFn: async () => {
      const res = await axiosSecure.get("/articles/approved", {
        params: { search, publisher, tag }
      });
      return res.data;
    }
  });

  return (
    <div className="my-10 p-4 min-h-screen max-w-7xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">All Approved Articles</h2>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        <input
          type="text"
          placeholder="Search by title"
          className="input input-bordered w-64"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="select select-bordered"
          value={publisher}
          onChange={(e) => setPublisher(e.target.value)}
        >
          <option value="">All Publishers</option>
          {publishers.map(pub => (
            <option key={pub._id} value={pub.name}>{pub.name}</option>
          ))}
        </select>
        <select
          className="select select-bordered"
          value={tag}
          onChange={(e) => setTag(e.target.value)}
        >
          <option value="">All Tags</option>
          <option value="Politics">Politics</option>
          <option value="Sports">Sports</option>
          <option value="Technology">Technology</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Health">Health</option>
        </select>
      </div>

      {/* Articles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map(article => (
          <div
            key={article._id}
            className={`card shadow-md ${article.isPremium ? "bg-gradient-to-br from-yellow-100 to-white border-2 border-yellow-400" : "bg-base-100"}`}
          >
            <figure>
              <img src={article.image} alt={article.title} className="w-full h-48 object-cover" />
            </figure>
            <div className="card-body">
              <h3 className="text-lg font-bold">{article.title}</h3>
              <p className="text-sm text-gray-600 mb-2">{article.description.slice(0, 100)}...</p>
              <div className="text-sm text-gray-500 mb-2">Publisher: {article.publisher}</div>

              <div className="mt-2">
                {article.isPremium ? (
                  isPremium ? (
                    <Link to={`/articles/${article._id}`} className="btn btn-sm btn-warning">Details (Premium)</Link>
                  ) : (
                    <button className="btn btn-sm btn-disabled">Details</button>
                  )
                ) : (
                  <Link to={`/articles/${article._id}`} className="btn btn-sm btn-outline">Details</Link>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {isLoading && <div className="flex items-center justify-center h-screen">
              <Spinner type="spinner" size="lg" color="primary" />
            </div>}
    </div>
  );
};

export default Articles;
