import React from 'react';
import TrendingArticles from '../TrendingArticles/TrendingArticles';
import AllPublishers from '../AllPublishers/AllPublishers';

const Home = () => {
    return (
        <div>
            <TrendingArticles></TrendingArticles>
            <AllPublishers></AllPublishers>
        </div>
    );
};

export default Home;