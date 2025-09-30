import React from 'react';
import Posts from '../components/posts/Posts';

const HomePage = () => {
    return (
        <div className="page">
            <div className="page-header">
                <h1>Welcome to Blog App</h1>
                <p>Discover and share amazing stories</p>
            </div>
            <Posts />
        </div>
    );
};

export default HomePage;