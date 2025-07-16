import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Spinner from "../../components/Spinner";


const PremiumArticles = () => {
  const {axiosSecure} = useAxiosSecure();

  const { data: articles = [], isLoading } = useQuery({
    queryKey: ["premium-articles"],
    queryFn: async () => {
      const res = await axiosSecure.get("/premium-articles");
      return res.data;
    }
  });

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen">
      <Spinner type="spinner" size="lg" color="primary" />
    </div>
  }

  return (
    <div className="p-4 min-h-screen">
      <h2 className="text-2xl font-bold mb-6">Premium Articles</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map(article => (
          <div key={article._id} className="card bg-gradient-to-br from-yellow-50 to-white shadow-lg border-yellow-300 border-2">
            <figure>
              <img src={article.image} alt={article.title} className="w-full h-48 object-cover" />
            </figure>
            <div className="card-body">
              <h2 className="card-title">{article.title}</h2>
              <p className="text-sm text-gray-500 mb-2">Publisher: {article.publisher}</p>
              <p className="text-gray-600 mb-4">{article.description.slice(0, 100)}...</p>
              <Link to={`/articles/${article._id}`} className="btn btn-warning btn-sm">Details</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PremiumArticles;
