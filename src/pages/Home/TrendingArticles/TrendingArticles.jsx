
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const TrendingArticles = () => {
  const { axiosSecure } = useAxiosSecure();

  const { data: articles = [] } = useQuery({
    queryKey: ["trendingArticles"],
    queryFn: async () => {
      const res = await axiosSecure.get("/articles/trending");
      return res.data;
    },
  });


  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,       
    autoplaySpeed: 3000,  
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div className="my-10 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">Trending Articles</h2>
      <Slider {...settings}>
  {articles.map((article) => (
    <div key={article._id} className="p-4">
      <div className="card bg-white shadow-lg rounded overflow-hidden">
        <figure className="h-48 overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </figure>
        <div className="card-body p-4">
          <h2 className="card-title text-lg font-semibold text-gray-800 line-clamp-2">
            {article.title}
          </h2>
          <p className="text-sm text-gray-500 mt-1">{article.publisher}</p>
          <div className="card-actions justify-end mt-4">
            <Link
              to={`/articles/${article._id}`}
              className="btn btn-primary text-sm"
            >
              Read More
            </Link>
          </div>
        </div>
      </div>
    </div>
  ))}
</Slider>
    </div>
  );
};

export default TrendingArticles;
