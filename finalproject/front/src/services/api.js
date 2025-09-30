import axios from 'axios';

// Base URL for your Django API
const API_BASE_URL = 'http://127.0.0.1:8000/api';

// Create axios instance with default config
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Token management
const getToken = () => localStorage.getItem('jwt_token');
const setToken = (token) => {
    localStorage.setItem('jwt_token', token);
};
const clearTokens = () => {
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('user');
};

// Request interceptor for adding auth tokens
api.interceptors.request.use(
    (config) => {
        const token = getToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for handling errors
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        if (error.response?.status === 401) {
            // Token expired or invalid, clear tokens and redirect to login
            clearTokens();
            if (window.location.pathname !== '/login') {
                window.location.href = '/login';
            }
        }

        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
    }
);

// Authentication API functions
export const authAPI = {
    // Register new user
    register: async (userData) => {
        try {
            // Match your Django UserSerializer fields
            const payload = {
                username: userData.username,
                email: userData.email,
                password: userData.password,
                first_name: userData.first_name,
                last_name: userData.last_name
            };

            console.log('Sending registration data:', payload);
            const response = await api.post('/auth/register/', payload);
            console.log('Registration response:', response.data);
            return response.data;
        } catch (error) {
            console.error('Registration error details:', error.response?.data);
            const errorMessage = error.response?.data?.message ||
                error.response?.data?.detail ||
                'Registration failed';
            throw new Error(errorMessage);
        }
    },

    // Login user
    login: async (credentials) => {
        try {
            const response = await api.post('/auth/login/', credentials);
            const { jwt, user } = response.data;

            // Store the JWT token
            setToken(jwt);

            if (user) {
                localStorage.setItem('user', JSON.stringify(user));
            }

            return {
                jwt,
                user
            };
        } catch (error) {
            console.error('Login error details:', error.response?.data);
            const errorMessage = error.response?.data?.detail ||
                error.response?.data?.message ||
                'Login failed';
            throw new Error(errorMessage);
        }
    },

    // Logout user
    logout: () => {
        clearTokens();
        window.location.href = '/login';
    },

    // Get current user
    getCurrentUser: () => {
        try {
            const userStr = localStorage.getItem('user');
            return userStr ? JSON.parse(userStr) : null;
        } catch (error) {
            return null;
        }
    },

    // Check if user is authenticated
    isAuthenticated: () => {
        return !!getToken();
    }
};

// Posts API functions (using /api/posts/ endpoints to match your Django backend)
export const postsAPI = {
    // Get all posts
    getAllPosts: async () => {
        try {
            const response = await api.get('/posts/');
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to fetch posts');
        }
    },

    // Search posts
    searchPosts: async (query) => {
        try {
            const response = await api.get(`/posts/?search=${encodeURIComponent(query)}`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to search posts');
        }
    },

    // Get single post by ID
    getPostById: async (id) => {
        try {
            const response = await api.get(`/posts/${id}/`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to fetch post');
        }
    },

    // Create new post
    createPost: async (postData) => {
        try {
            // Map frontend fields to Django model fields
            const payload = {
                title: postData.title,
                text: postData.content, // Django model uses 'text' not 'content'
                status: 'published' // Set default status
            };

            const response = await api.post('/posts/', payload);
            return response.data;
        } catch (error) {
            console.error('Create post error:', error.response?.data);
            throw new Error(error.response?.data?.message || 'Failed to create post');
        }
    },

    // Update post
    updatePost: async (id, postData) => {
        try {
            // Map frontend fields to Django model fields
            const payload = {
                title: postData.title,
                text: postData.content, // Django model uses 'text' not 'content'
                status: 'published'
            };

            const response = await api.put(`/posts/${id}/`, payload);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to update post');
        }
    },

    // Delete post
    deletePost: async (id) => {
        try {
            await api.delete(`/posts/${id}/`);
            return { success: true };
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to delete post');
        }
    }
};

// Comments API functions (keeping structure ready for when you implement comments)
export const commentsAPI = {
    // Get all comments for a post
    getPostComments: async (postId) => {
        try {
            const response = await api.get(`/posts/${postId}/comments/`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to fetch comments');
        }
    },

    // Add comment to post
    addComment: async (postId, commentData) => {
        try {
            const response = await api.post(`/posts/${postId}/comments/`, commentData);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to add comment');
        }
    },

    // Delete comment
    deleteComment: async (commentId) => {
        try {
            await api.delete(`/comments/${commentId}/`);
            return { success: true };
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to delete comment');
        }
    }
};

// Keep backward compatibility - map articlesAPI to postsAPI
export const articlesAPI = postsAPI;

export default api;