import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/layout/Layout';
import SuperuserProtectedRoute from './components/auth/SuperuserProtectedRoute';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CreatePostPage from './pages/CreatePostPage';
import EditPostPage from './pages/EditPostPage';
import PostDetailPage from './components/posts/PostDetailPage';
import './App.css';
import './pages/Page.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/post/:id" element={<PostDetailPage />} />

            {/* Superuser Only Routes */}
            <Route
              path="/create"
              element={
                <SuperuserProtectedRoute>
                  <CreatePostPage />
                </SuperuserProtectedRoute>
              }
            />
            <Route
              path="/edit/:id"
              element={
                <SuperuserProtectedRoute>
                  <EditPostPage />
                </SuperuserProtectedRoute>
              }
            />

            {/* 404 Route */}
            <Route path="*" element={
              <div className="page">
                <div className="error-container">
                  <div className="error-message">
                    <h3>Page Not Found</h3>
                    <p>The page you're looking for doesn't exist.</p>
                    <button
                      className="btn btn-primary"
                      onClick={() => window.location.href = '/'}
                    >
                      Go Back Home
                    </button>
                  </div>
                </div>
              </div>
            } />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
}

export default App;