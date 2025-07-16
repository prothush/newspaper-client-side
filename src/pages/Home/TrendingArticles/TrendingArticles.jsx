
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
      <h2 className="text-3xl font-bold mb-4">🔥 Trending Articles</h2>
      <Slider {...settings}>
        {articles.map((article) => (
          <div key={article._id} className="p-4">
            <div className="card bg-base-100 shadow-xl image-full">
              <figure>
                <img src={article.image} alt={article.title} />
              </figure>
              <div className="card-body">
                <h2 className="card-title">{article.title}</h2>
                <p className="text-sm">{article.publisher}</p>
                <div className="card-actions justify-end">
                  <Link to={`/article/${article._id}`} className="btn btn-primary">
                    Details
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
