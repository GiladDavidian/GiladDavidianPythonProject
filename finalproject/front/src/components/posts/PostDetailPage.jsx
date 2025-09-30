import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Loading from '../common/Loading';
import Comments from './Comments'
import { postsAPI } from '../../services/api';
import './PostDetailPage.css';

const PostDetailPage = () => {
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                setIsLoading(true);
                setError(null);
                const postData = await postsAPI.getPostById(id);
                setPost(postData);
            } catch (err) {
                console.error('Failed to fetch post:', err);
                setError('The post could not be loaded. It may have been deleted or the link is incorrect.');
            } finally {
                setIsLoading(false);
            }
        };

        if (id) {
            fetchPost();
        }
    }, [id]);

    const formatDate = (dateString) => {
        if (!dateString) return 'No date';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    if (isLoading) {
        return (
            <div className="page">
                <Loading message="Loading post..." />
            </div>
        );
    }

    if (error) {
        return (
            <div className="page">
                <div className="error-container">
                    <div className="error-message">
                        <h3>Error</h3>
                        <p>{error}</p>
                        <div className="error-actions">
                            <Link to="/" className="btn btn-primary">Go Back Home</Link>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!post) return null;

    return (
        <div className="page">
            <div className="post-detail-container">
                <header className="post-detail-header">
                    <h1>{post.title}</h1>
                    <div className="post-detail-meta">
                        <span>By: {post.author || 'Unknown'}</span>
                        <span>Published on: {formatDate(post.created_at || post.date_created)}</span>
                    </div>
                </header>
                <div className="post-detail-content">
                    <p>{post.content || post.text}</p>
                </div>

                {/* Comments Section will go here */}
                <Comments postId={id} />
            </div>
        </div>
    );
};

export default PostDetailPage;