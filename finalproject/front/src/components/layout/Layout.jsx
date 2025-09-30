import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Layout.css';

const Layout = ({ children }) => {
    const location = useLocation();
    const { user, isAuthenticated, logout } = useAuth();

    const isActive = (path) => {
        return location.pathname === path;
    };

    const handleLogout = () => {
        if (window.confirm('Are you sure you want to log out?')) {
            logout();
        }
    };

    return (
        <div className="layout">
            <header className="header">
                <div className="container">
                    <Link to="/" className="logo-link">
                        <h1 className="logo">Blog App</h1>
                    </Link>

                    <nav className="nav">
                        <ul className="nav-list">
                            <li>
                                <Link
                                    to="/"
                                    className={`nav-link ${isActive('/') ? 'active' : ''}`}
                                >
                                    Home
                                </Link>
                            </li>

                            {isAuthenticated ? (
                                <>
                                    {(user?.is_superuser || user?.isadmin) && (
                                        <li>
                                            <Link
                                                to="/create"
                                                className={`nav-link ${isActive('/create') ? 'active' : ''}`}
                                            >
                                                Create Post
                                            </Link>
                                        </li>
                                    )}
                                    <li className="user-menu">
                                        <div className="user-info">
                                            <span className="user-name">
                                                Welcome, {user?.first_name || user?.username}
                                            </span>
                                            <button
                                                onClick={handleLogout}
                                                className="logout-btn"
                                                aria-label="Logout"
                                            >
                                                Logout
                                            </button>
                                        </div>
                                    </li>
                                </>
                            ) : (
                                <>
                                    <li>
                                        <Link
                                            to="/login"
                                            className={`nav-link ${isActive('/login') ? 'active' : ''}`}
                                        >
                                            Login
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            to="/register"
                                            className={`nav-link ${isActive('/register') ? 'active' : ''}`}
                                        >
                                            Register
                                        </Link>
                                    </li>
                                </>
                            )}
                        </ul>
                    </nav>
                </div>
            </header>

            <main className="main">
                <div className="container">
                    {children}
                </div>
            </main>

            <footer className="footer">
                <div className="container">
                    <p>&copy; 2025 Blog App By Gilad Davidian</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;