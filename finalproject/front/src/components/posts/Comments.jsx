import { useState, useEffect } from 'react';
// import { commentsAPI } from '../services/api'; // You would have an API service for comments

// Mock data for immediate use. Replace with API call.
const mockComments = [
    { id: 101, author: 'Jane Doe', date: '2025-09-28T11:00:00Z', body: 'This is a fantastic article! Really enjoyed the perspective.' },
    { id: 102, author: 'John Smith', date: '2025-09-29T15:20:00Z', body: 'Great read. I shared this with my colleagues.' },
];

const Comments = ({ postId }) => {
    const [comments, setComments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchComments = async () => {
            try {
                setIsLoading(true);
                setError(null);
                // --- REAL API CALL (replace mock data with this) ---
                // const commentsData = await commentsAPI.getCommentsByPostId(postId);
                // setComments(commentsData);

                // --- USING MOCK DATA (remove this when your API is ready) ---
                setTimeout(() => { // Simulate network delay
                    setComments(mockComments);
                    setIsLoading(false);
                }, 500);

            } catch (err) {
                setError('Could not load comments.');
                setIsLoading(false);
            }
        };

        fetchComments();
    }, [postId]);

    const formatDate = (dateString) => {
        if (!dateString) return 'No date';
        return new Date(dateString).toLocaleString('en-US', {
            month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit'
        });
    };

    return (
        <section className="comments-section">
            <h2>Comments ({comments.length})</h2>
            {isLoading && <p>Loading comments...</p>}
            {error && <p className="error-text">{error}</p>}

            {!isLoading && !error && (
                <div className="comments-list">
                    {comments.length > 0 ? (
                        comments.map(comment => (
                            <div key={comment.id} className="comment-card">
                                <div className="comment-header">
                                    <span className="comment-author">{comment.author}</span>
                                    <span className="comment-date">{formatDate(comment.date)}</span>
                                </div>
                                <p className="comment-body">{comment.body}</p>
                            </div>
                        ))
                    ) : (
                        <p>No comments yet. Be the first to share your thoughts!</p>
                    )}
                </div>
            )}
        </section>
    );
};

export default Comments;