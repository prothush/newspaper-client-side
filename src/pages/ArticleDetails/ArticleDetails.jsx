import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Spinner from "../../components/Spinner";
import { useEffect, useRef } from "react";


const ArticleDetails = () => {
    const { id } = useParams();
    const { axiosSecure } = useAxiosSecure();

    const hasViewed= useRef(false)

    const { data: article, isLoading } = useQuery({
        queryKey: ["article", id],
        queryFn: async () => {
            const res = await axiosSecure.get(`/articles/${id}`);
            return res.data;
        },
    });

    useEffect(()=>{
        if(id && !hasViewed.current){
            axiosSecure.patch(`/articles/views/${id}`)
            hasViewed.current= true
            
        }
    },[axiosSecure, id])

    if (isLoading) {
        return <div className="flex items-center justify-center h-screen">
            <Spinner type="spinner" size="lg" color="primary" />
        </div>
    }

    return (
        <div className="max-w-3xl mx-auto p-10 min-h-screen ">
            <img src={article.image} alt={article.title} className="w-full rounded mb-4" />
            <h1 className="text-3xl font-bold mb-2">{article.title}</h1>
            <p className="text-gray-500 mb-2">Publisher: {article.publisher}</p>
            <p className="mb-4">{article.description}</p>
            <p className="text-sm text-gray-400">Author: {article.author_name} ({article.author_email})</p>
            <p className="text-sm text-gray-400">Posted: {new Date(article.createdAt).toLocaleString()}</p>
        </div>
    );
};

export default ArticleDetails;
