import React, { use } from 'react';
import { AuthContext } from '../Contexts/AuthContext/AuthProvider';
import { Navigate, useLocation } from 'react-router';
import Spinner from '../components/Spinner';

const PrivateRoute = ({ children }) => {

    const { user, loading } = use(AuthContext)
    const location = useLocation()

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <Spinner type="spinner" size="lg" color="primary" />
            </div>
        )
    }

    if (!user) {
        return <Navigate state={{ from: location.pathname }} to="/login"></Navigate>
    }



    return children
};

export default PrivateRoute;