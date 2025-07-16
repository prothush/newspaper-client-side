import React from 'react';
import TrendingArticles from '../TrendingArticles/TrendingArticles';
import AllPublishers from '../AllPublishers/AllPublishers';
import Statistics from '../Statistics/Statistics';
import Plans from '../Plans/Plans';

const Home = () => {
    return (
        <div>
            <TrendingArticles></TrendingArticles>
            <AllPublishers></AllPublishers>
            <Statistics></Statistics>
            <Plans></Plans>
        </div>
    );
};

export default Home;