import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";

import { AuthContext } from "../../Contexts/AuthContext/AuthProvider";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const AllArticles = () => {
  const {axiosSecure} = useAxiosSecure();
  const { user } = AuthContext(); 
  const [search, setSearch] = useState("");
  const [publisher, setPublisher] = useState("");
  const [tag, setTag] = useState("");

  // Load all approved articles with filters
  const { data: articles = [], refetch } = useQuery({
    queryKey: ['allArticles', search, publisher, tag],
    queryFn: async () => {
      const res = await axiosSecure.get('/api/articles', {
        params: {
          search,
          publisher,
          tags: tag
        }
      });
      return res.data;
    }
  });

  // Load publishers and tags
  const { data: publishers = [] } = useQuery({
    queryKey: ['publishers'],
    queryFn: async () => {
      const res = await axiosSecure.get('/publishers');
      return res.data;
    }
  });

  // Extract tags from articles
  const allTags = [...new Set(articles.flatMap(a => a.tags || []))];

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h2 className="text-3xl font-bold mb-4">All Articles</h2>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        {/* Search */}
        <input
          type="text"
          placeholder="Search by title"
          className="input input-bordered"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Publisher Dropdown */}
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

        {/* Tag Dropdown */}
        <select
          className="select select-bordered"
          value={tag}
          onChange={(e) => setTag(e.target.value)}
        >
          <option value="">All Tags</option>
          {allTags.map((t, idx) => (
            <option key={idx} value={t}>{t}</option>
          ))}
        </select>

        <button className="btn btn-primary" onClick={() => refetch()}>Search</button>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map(article => {
          const isPremium = article.premium === true;
          const hasAccess = user?.subscription === 'active';

          return (
            <div
              key={article._id}
              className={`card shadow-xl ${isPremium ? 'bg-yellow-100 border-2 border-yellow-400' : 'bg-base-200'}`}
            >
              <figure><img src={article.image} alt={article.title} className="h-48 w-full object-cover" /></figure>
              <div className="card-body">
                <h2 className="card-title">{article.title}</h2>
                <p className="text-sm text-gray-600">Publisher: {article.publisher}</p>
                <p className="text-sm">{article.description.slice(0, 80)}...</p>
                <div className="card-actions justify-end mt-4">
                  <Link to={`/articles/${article._id}`}>
                    <button
                      className="btn btn-outline btn-primary"
                      disabled={isPremium && !hasAccess}
                    >
                      Details
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AllArticles;
