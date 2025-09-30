import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PostForm from '../components/posts/PostForm';
import { usePosts } from '../hooks/usePosts';

const CreatePostPage = () => {
    const [isLoading, setIsLoading] = useState(false);
    const { createPost } = usePosts();
    const navigate = useNavigate();

    const handleSubmit = async (postData) => {
        setIsLoading(true);
        try {
            await createPost(postData);
            // Show success message (you can add a toast notification here)
            console.log('Post created successfully!');
            // Navigate back to home page
            navigate('/', { replace: true });
        } catch (error) {
            console.error('Failed to create post:', error);
            alert('Failed to create post: ' + error.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancel = () => {
        if (window.confirm('Are you sure you want to cancel? Any unsaved changes will be lost.')) {
            navigate('/', { replace: true });
        }
    };

    return (
        <div className="page">
            <div className="page-header">
                <h1>Create New Post</h1>
                <p>Share your thoughts with the world</p>
            </div>

            <PostForm
                onSubmit={handleSubmit}
                onCancel={handleCancel}
                isLoading={isLoading}
            />
        </div>
    );
};

export default CreatePostPage;