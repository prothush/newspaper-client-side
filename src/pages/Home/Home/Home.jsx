import React, { useEffect, useState } from 'react';
import TrendingArticles from '../TrendingArticles/TrendingArticles';
import AllPublishers from '../AllPublishers/AllPublishers';
import Statistics from '../Statistics/Statistics';
import Plans from '../Plans/Plans';
import Testimonials from '../Testimonials/Testimonials';
import WhyChooseUs from '../WhyChooseUs/WhyChooseUs';

import { useNavigate } from 'react-router';

const Home = () => {

    const [showModal, setShowModal] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const timeout = setTimeout(() => setShowModal(true), 10000); // 10s
        return () => clearTimeout(timeout);
    }, []);

    const handleSubscribe = () => {
        setShowModal(false);
        navigate("/subscription");
    };

    const handleClose = () => setShowModal(false);

    return (
        <div>
            <TrendingArticles></TrendingArticles>
            <AllPublishers></AllPublishers>
            <Statistics></Statistics>
            <Plans></Plans>
            <WhyChooseUs></WhyChooseUs>
            <Testimonials></Testimonials>

            <div>
                {/* Your homepage content */}
                <h1 className="text-3xl font-bold text-center mt-10">Welcome to News Portal</h1>

                {showModal && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center"
                        style={{ background: "rgba(0,0,0,0.7)" }} // 🔧 darker rgb black shadow overlay
                    >
                        <div
                            className="relative bg-white p-6 rounded-xl w-[90%] max-w-md text-center shadow-2xl"
                            style={{ boxShadow: "0 10px 40px rgba(0,0,0,0.9)" }} // 🔧 strong black modal shadow
                        >
                            {/* Close */}
                            <button
                                onClick={handleClose}
                                className="absolute top-2 right-2 text-gray-500 hover:text-black text-lg"
                                aria-label="Close subscription modal"
                            >
                                ✕
                            </button>

                            {/* Content */}
                            <h2 className="text-2xl font-bold mb-2">Upgrade to Premium!</h2>
                            <p className="mb-5 text-sm text-gray-700">
                                Subscribe now to enjoy unlimited article publishing and exclusive premium content.
                            </p>

                            <button onClick={handleSubscribe} className="btn btn-primary w-full">
                                Go to Subscription
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;