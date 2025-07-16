import React from 'react';
import TrendingArticles from '../TrendingArticles/TrendingArticles';
import AllPublishers from '../AllPublishers/AllPublishers';
import Statistics from '../Statistics/Statistics';
import Plans from '../Plans/Plans';
import Testimonials from '../Testimonials/Testimonials';

const Home = () => {
    return (
        <div>
            <TrendingArticles></TrendingArticles>
            <AllPublishers></AllPublishers>
            <Statistics></Statistics>
            <Plans></Plans>
            <Testimonials></Testimonials>
        </div>
    );
};

export default Home;