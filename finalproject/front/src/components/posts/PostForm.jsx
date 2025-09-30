import React, { useState, useEffect } from 'react';
import './PostForm.css';

const PostForm = ({ post = null, onSubmit, onCancel, isLoading = false }) => {
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        author: ''
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Populate form when editing
    useEffect(() => {
        if (post) {
            setFormData({
                title: post.title || '',
                content: post.content || '',
                author: post.author || ''
            });
        }
    }, [post]);

    const validateForm = () => {
        const newErrors = {};

        if (!formData.title.trim()) {
            newErrors.title = 'Title is required';
        } else if (formData.title.trim().length < 3) {
            newErrors.title = 'Title must be at least 3 characters long';
        }

        if (!formData.content.trim()) {
            newErrors.content = 'Content is required';
        } else if (formData.content.trim().length < 10) {
            newErrors.content = 'Content must be at least 10 characters long';
        }

        if (!formData.author.trim()) {
            newErrors.author = 'Author is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);

        try {
            // Prepare clean data
            const cleanData = {
                title: formData.title.trim(),
                content: formData.content.trim(),
                author: formData.author.trim()
            };

            await onSubmit(cleanData);

            // Reset form if creating new post
            if (!post) {
                setFormData({
                    title: '',
                    content: '',
                    author: ''
                });
            }
        } catch (error) {
            console.error('Form submission error:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const isDisabled = isLoading || isSubmitting;

    return (
        <div className="post-form-container">
            <form onSubmit={handleSubmit} className="post-form">
                <div className="form-header">
                    <h2>{post ? 'Edit Post' : 'Create New Post'}</h2>
                </div>

                <div className="form-group">
                    <label htmlFor="title" className="form-label">
                        Title *
                    </label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleInputChange}
                        className={`form-input ${errors.title ? 'error' : ''}`}
                        placeholder="Enter post title..."
                        disabled={isDisabled}
                        maxLength={200}
                    />
                    {errors.title && <span className="error-text">{errors.title}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="author" className="form-label">
                        Author *
                    </label>
                    <input
                        type="text"
                        id="author"
                        name="author"
                        value={formData.author}
                        onChange={handleInputChange}
                        className={`form-input ${errors.author ? 'error' : ''}`}
                        placeholder="Enter author name..."
                        disabled={isDisabled}
                        maxLength={100}
                    />
                    {errors.author && <span className="error-text">{errors.author}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="content" className="form-label">
                        Content *
                    </label>
                    <textarea
                        id="content"
                        name="content"
                        value={formData.content}
                        onChange={handleInputChange}
                        className={`form-textarea ${errors.content ? 'error' : ''}`}
                        placeholder="Write your post content here..."
                        disabled={isDisabled}
                        rows={10}
                        maxLength={5000}
                    />
                    {errors.content && <span className="error-text">{errors.content}</span>}
                    <div className="character-count">
                        {formData.content.length}/5000 characters
                    </div>
                </div>

                <div className="form-actions">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="btn btn-secondary"
                        disabled={isDisabled}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={isDisabled}
                    >
                        {isSubmitting ? (
                            <>
                                <span className="spinner-small"></span>
                                {post ? 'Updating...' : 'Creating...'}
                            </>
                        ) : (
                            post ? 'Update Post' : 'Create Post'
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default PostForm;