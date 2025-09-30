import { useNavigate } from 'react-router-dom';
import PostCard from './PostCard';
import Loading from '../common/Loading';
import { usePosts } from '../../hooks/usePosts';
import { useAuth } from '../../contexts/AuthContext';
import { useMemo, useState } from 'react';
import './Posts.css';

const Posts = () => {
    const { posts, loading, error, deletePost, canEditPost } = usePosts();
    const { isAuthenticated, user } = useAuth();
    const navigate = useNavigate();

    // ADDED: State for search and archive filters
    const [searchTerm, setSearchTerm] = useState('');
    const [archiveFilter, setArchiveFilter] = useState('');

    // ADDED: Dynamically generate archive months from posts
    const archiveMonths = useMemo(() => {
        if (!posts) return [];
        const months = new Set();
        posts.forEach(post => {
            const date = new Date(post.created_at || post.date_created);
            if (!isNaN(date)) {
                // Format as "YYYY-MM" for value, "Month Year" for display
                const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
                months.add(monthKey);
            }
        });
        // Convert Set to a sorted array of objects for rendering
        return Array.from(months).map(monthKey => {
            const [year, month] = monthKey.split('-');
            const date = new Date(year, month - 1);
            const display = date.toLocaleString('en-US', { month: 'long', year: 'numeric' });
            return { value: monthKey, label: display };
        }).sort((a, b) => b.value.localeCompare(a.value)); // Sort descending
    }, [posts]);


    // ADDED: Memoized filtering logic
    const filteredPosts = useMemo(() => {
        let processedPosts = posts || [];

        // 1. Filter by search term
        if (searchTerm) {
            processedPosts = processedPosts.filter(post =>
                post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (post.content || post.text).toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // 2. Filter by archive month
        if (archiveFilter) {
            processedPosts = processedPosts.filter(post => {
                const postDate = new Date(post.created_at || post.date_created);
                if (isNaN(postDate)) return false;
                const postMonthKey = `${postDate.getFullYear()}-${String(postDate.getMonth() + 1).padStart(2, '0')}`;
                return postMonthKey === archiveFilter;
            });
        }

        return processedPosts;
    }, [posts, searchTerm, archiveFilter]);

    const handleEdit = (post) => {
        navigate(`/edit/${post.id}`);
    };

    const handleDelete = async (postId) => {
        try {
            await deletePost(postId);
            // Success feedback could be added here (toast notification, etc.)
        } catch (error) {
            alert('Failed to delete post: ' + error.message);
        }
    };

    const handleCreatePost = () => {
        if (isAuthenticated) {
            navigate('/create');
        } else {
            navigate('/login');
        }
    };

    // Check if current user is superuser
    const canCreatePosts = user && (user.is_superuser || user.isadmin);

    if (loading) {
        return <Loading message="Loading posts..." />;
    }

    if (error) {
        return (
            <div className="error-container">
                <div className="error-message">
                    <h3>Error Loading Posts</h3>
                    <p>{error}</p>
                    <button
                        className="btn btn-retry"
                        onClick={() => window.location.reload()}
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    if (!posts || posts.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-content">
                    <h3>No Posts Found</h3>
                    <p>There are no blog posts to display yet.</p>
                    {canCreatePosts && (
                        <button className="btn btn-primary" onClick={handleCreatePost}>
                            Create Your First Post
                        </button>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className="posts-container">
            <div className="posts-header">
                <h2>Latest Blog Posts</h2>

                {/* ADDED: Search and Filter UI */}
                <div className="posts-filters">
                    <div className="filter-group">
                        <label htmlFor="search-posts" className="sr-only">Search Posts</label>
                        <input
                            type="search"
                            id="search-posts"
                            className="search-input"
                            placeholder="Search by title or content..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="filter-group">
                        <label htmlFor="archive-select" className="sr-only">Filter by month</label>
                        <select
                            id="archive-select"
                            className="archive-select"
                            value={archiveFilter}
                            onChange={(e) => setArchiveFilter(e.target.value)}
                        >
                            <option value="">All Months</option>
                            {archiveMonths.map(month => (
                                <option key={month.value} value={month.value}>
                                    {month.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <p className="posts-count">
                    {filteredPosts.length} {filteredPosts.length === 1 ? 'post' : 'posts'} found
                </p>

                {canCreatePosts && (
                    <button
                        className="btn btn-primary create-post-btn"
                        onClick={handleCreatePost}
                    >
                        Create New Post
                    </button>
                )}
            </div>

            {/* MODIFIED: Check filtered posts length */}
            {filteredPosts.length > 0 ? (
                <div className="posts-grid">
                    {filteredPosts.map((post) => ( // MODIFIED: Map over filteredPosts
                        <PostCard
                            key={post.id}
                            post={post}
                            onEdit={canEditPost(post) ? handleEdit : null}
                            onDelete={canEditPost(post) ? handleDelete : null}
                            showActions={canCreatePosts}
                        />
                    ))}
                </div>
            ) : (
                <div className="empty-state">
                    <div className="empty-content">
                        <h3>No Posts Found</h3>
                        <p>No posts matched your search criteria. Try removing some filters.</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Posts;