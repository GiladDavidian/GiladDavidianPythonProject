import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Loading from '../common/Loading';

const SuperuserProtectedRoute = ({ children, redirectTo = '/login' }) => {
    const { isAuthenticated, user, isLoading } = useAuth();
    const location = useLocation();

    if (isLoading) {
        return <Loading message="Checking permissions..." />;
    }

    if (!isAuthenticated) {
        // Redirect to login page with return url
        return (
            <Navigate
                to={redirectTo}
                state={{ from: location }}
                replace
            />
        );
    }

    // Check if user is superuser
    const isSuperuser = user && (user.is_superuser || user.isadmin);

    if (!isSuperuser) {
        // Redirect to home page with message
        return (
            <Navigate
                to="/"
                replace
            />
        );
    }

    return children;
};

export default SuperuserProtectedRoute;