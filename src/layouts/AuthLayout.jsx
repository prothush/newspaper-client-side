import React from 'react';
import Login from '../pages/Authentication/Login/Login';
import { Outlet } from 'react-router';
import Navbar from '../pages/Shared/Navbar';
import Footer from '../pages/Shared/Footer';

const AuthLayout = () => {
    return (
        <>
        <div className='max-w-7xl mx-auto'>
            <Navbar></Navbar>
            <Outlet></Outlet>
        </div>
            <Footer></Footer>   
        </>
    );
};

export default AuthLayout;