import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PostForm from '../components/posts/PostForm';
import Loading from '../components/common/Loading';
import { usePosts } from '../hooks/usePosts';
import { postsAPI } from '../services/api';

const EditPostPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { updatePost } = usePosts();

    const [post, setPost] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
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
                setError(err.message);
            } finally {
                setIsLoading(false);
            }
        };

        if (id) {
            fetchPost();
        }
    }, [id]);

    const handleSubmit = async (postData) => {
        setIsSubmitting(true);
        try {
            await updatePost(id, postData);
            console.log('Post updated successfully!');
            navigate('/', { replace: true });
        } catch (error) {
            console.error('Failed to update post:', error);
            alert('Failed to update post: ' + error.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleCancel = () => {
        if (window.confirm('Are you sure you want to cancel? Any unsaved changes will be lost.')) {
            navigate('/', { replace: true });
        }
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
                        <h3>Error Loading Post</h3>
                        <p>{error}</p>
                        <div className="error-actions">
                            <button
                                className="btn btn-primary"
                                onClick={() => navigate('/')}
                            >
                                Go Back Home
                            </button>
                            <button
                                className="btn btn-secondary"
                                onClick={() => window.location.reload()}
                            >
                                Try Again
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!post) {
        return (
            <div className="page">
                <div className="error-container">
                    <div className="error-message">
                        <h3>Post Not Found</h3>
                        <p>The post you're looking for doesn't exist or has been deleted.</p>
                        <button
                            className="btn btn-primary"
                            onClick={() => navigate('/')}
                        >
                            Go Back Home
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="page">
            <div className="page-header">
                <h1>Edit Post</h1>
                <p>Update your post content</p>
            </div>

            <PostForm
                post={post}
                onSubmit={handleSubmit}
                onCancel={handleCancel}
                isLoading={isSubmitting}
            />
        </div>
    );
};

export default EditPostPage;