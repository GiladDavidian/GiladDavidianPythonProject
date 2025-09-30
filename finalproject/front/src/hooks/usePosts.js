import { useState, useEffect, useCallback } from 'react';
import { postsAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const demoPosts = [
    {
        id: 1,
        title: 'Exploring the Alps: A Hiker\'s Journey',
        author: 'Alex Doe',
        content: 'This summer, I had the incredible opportunity to hike through the Swiss Alps. The scenery was breathtaking, with snow-capped peaks, lush green valleys, and crystal-clear lakes. We spent seven days on the trail, and every moment was a new adventure. The challenge of the climb was rewarded tenfold by the views from the summit.',
        created_at: '2025-09-29T10:00:00Z',
    },
    {
        id: 2,
        title: 'The Art of Minimalist Web Design',
        author: 'Jane Smith',
        content: 'In an age of information overload, minimalist design offers a breath of fresh air. The principle is simple: less is more. By focusing on essential elements, we can create user interfaces that are not only beautiful but also highly functional. This post explores the core concepts of minimalism, including whitespace, typography, and color theory.',
        created_at: '2025-08-15T14:30:00Z',
    },
    {
        id: 3,
        title: 'A Guide to Local Coffee Shops',
        author: 'Sam Wilson',
        content: 'As a coffee enthusiast, I\'m always on the hunt for the perfect cup. Zikhron Ya\'akov has some hidden gems. From the cozy corner cafe with artisanal pastries to the bustling spot with single-origin espressos, there\'s something for everyone. Join me as I review my top three favorite local coffee shops.',
        created_at: '2025-09-05T09:12:00Z',
    },
];

export const usePosts = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { user } = useAuth();

    const fetchPosts = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            // --- To use MOCK DATA, uncomment the line below ---
            setPosts(demoPosts);

            // --- And comment out the API call below ---
            // const data = await postsAPI.getAllPosts();
            // setPosts(data);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    const createPost = async (postData) => {
        try {
            setError(null);
            const newPost = await postsAPI.createPost(postData);
            setPosts(prev => [newPost, ...prev]);
            return newPost;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    const updatePost = async (id, postData) => {
        try {
            setError(null);
            const updatedPost = await postsAPI.updatePost(id, postData);
            setPosts(prev =>
                prev.map(post =>
                    post.id === id ? updatedPost : post
                )
            );
            return updatedPost;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    const deletePost = async (id) => {
        try {
            setError(null);
            await postsAPI.deletePost(id);
            setPosts(prev => prev.filter(post => post.id !== id));
            return { success: true };
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    const searchPosts = async (query) => {
        try {
            setLoading(true);
            setError(null);
            const data = await postsAPI.searchPosts(query);
            setPosts(data.results || data);
        } catch (err) {
            setError(err.message);
            console.error('Error searching posts:', err);
        } finally {
            setLoading(false);
        }
    };

    const refreshPosts = () => {
        fetchPosts();
    };

    // Check if current user can edit/delete a post (only superusers can)
    const canEditPost = (post) => {
        if (!user || !post) return false;
        // Only superusers can edit posts
        return user.is_superuser || user.isadmin;
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    return {
        posts,
        loading,
        error,
        createPost,
        updatePost,
        deletePost,
        searchPosts,
        refreshPosts,
        canEditPost
    };
};