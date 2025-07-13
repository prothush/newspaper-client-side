import React, { use } from 'react';
import { AuthContext } from '../Contexts/AuthContext/AuthProvider';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({ children }) => {

    const { user, loading } = use(AuthContext)
    const location= useLocation()

    if(loading){
        return "Loading"
    }

    if(!user){
        <Navigate state={{from:location.pathname}} to="/login"></Navigate>
    }



    return children
};

export default PrivateRoute;