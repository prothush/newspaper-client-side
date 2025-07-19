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
    speed: 700,
    autoplay: true,
    autoplaySpeed: 3500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 1 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <div className="px-4 my-10 max-w-7xl mx-auto min-h-[70vh]">
      <h2 className="text-3xl font-bold mb-6">Trending Articles</h2>
      {articles.length ? (
        <Slider {...settings}>
          {articles.map((article) => (
            <div key={article._id} className="p-2">
              <div className="rounded-2xl shadow-lg overflow-hidden transition-transform duration-300 hover:scale-[1.02] bg-white dark:bg-gray-900">
                <figure className="max-h-[300px] overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                </figure>
                <div className="p-4">
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-white line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1 mb-4">{article.publisher}</p>
                  <div className="text-right">
                    <Link
                      to={`/articles/${article._id}`}
                      className="btn btn-sm btn-primary"
                    >
                      Read More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      ) : (
        <div className="text-center py-20 text-gray-500">No trending articles found.</div>
      )}
    </div>
  );
};

export default TrendingArticles;
