import { Link } from 'react-router-dom';
import './PostCard.css';

const PostCard = ({ post, onEdit, onDelete, showActions = true }) => {
    const formatDate = (dateString) => {
        if (!dateString) return 'No date';

        try {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        } catch (error) {
            return 'Invalid date';
        }
    };

    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this post?')) {
            onDelete(post.id);
        }
    };

    const truncateContent = (content) => {
        if (!content) return 'No content available';
        const words = content.split(' ');
        if (words.length <= 30) return content;
        return words.slice(0, 30).join(' ') + '...';
    };

    return (
        <article className="post-card">
            <div className="post-header">
                <h3 className="post-title">
                    <Link to={`/post/${post.id}`}>{post.title || 'Untitled Post'}</Link>
                </h3>
                {showActions && (
                    <div className="post-actions">
                        {onEdit && (
                            <button className="btn btn-edit" onClick={() => onEdit(post)}>Edit</button>
                        )}
                        {onDelete && (
                            <button className="btn btn-delete" onClick={handleDelete}>Delete</button>
                        )}
                    </div>
                )}
            </div>

            <div className="post-content">
                <p className="post-text">
                    {/* MODIFIED: Show truncated content */}
                    {truncateContent(post.text || post.content)}
                </p>
            </div>

            <div className="post-footer">
                <div className="post-meta">
                    <span className="post-author">By: {post.author || 'Unknown'}</span>
                    <span className="post-date">{formatDate(post.created_at || post.date_created)}</span>
                </div>
                {/* ADDED: "Read More" link */}
                <Link to={`/post/${post.id}`} className="read-more-link">Read More &rarr;</Link>
            </div>
        </article>
    );
};

export default PostCard;