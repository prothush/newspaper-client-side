import React, { use } from 'react';
import { AuthContext } from '../Contexts/AuthContext/AuthProvider';
import Spinner from '../components/Spinner';
import { Navigate } from 'react-router';
import useUserRole from '../hooks/useUserRole';

const AdminRoute = ({children}) => {
    
    const {role, roleLoading}= useUserRole()
    const {user, loading}= use(AuthContext)


    if(loading || roleLoading){
        return <Spinner></Spinner>
    }

    if(!user || role !== "admin"){
        return <Navigate state={{from:location.pathname}} to="/forbidden"></Navigate>
    }



    return children;
};

export default AdminRoute;