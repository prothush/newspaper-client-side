import React from 'react';
import TrendingArticles from '../TrendingArticles/TrendingArticles';
import AllPublishers from '../AllPublishers/AllPublishers';
import Statistics from '../Statistics/Statistics';

const Home = () => {
    return (
        <div>
            <TrendingArticles></TrendingArticles>
            <AllPublishers></AllPublishers>
            <Statistics></Statistics>
        </div>
    );
};

export default Home;