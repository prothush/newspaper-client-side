import React, { use } from 'react';
import { AuthContext } from '../Contexts/AuthContext/AuthProvider';
import Spinner from '../components/Spinner';
import { Navigate } from 'react-router';
import useUserRole from '../hooks/useUserRole';

const AdminRoute = ({children}) => {
    
    const {role, roleLoading}= useUserRole()
    const {user, loading}= use(AuthContext)


    if(loading || roleLoading){
        return <div className="flex items-center justify-center h-screen">
                <Spinner type="spinner" size="lg" color="primary" />
            </div>
    }

    if(!user || role !== "admin"){
        return <Navigate state={{from:location.pathname}} to="/forbidden"></Navigate>
    }



    return children;
};

export default AdminRoute;