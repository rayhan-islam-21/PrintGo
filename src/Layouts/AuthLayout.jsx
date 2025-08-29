import React from 'react';
import { Outlet } from 'react-router';

const AuthLayout = () => {
    return (
        <div className='overflow-y-hidden bg-orange-400 max-w-full h-screen max-h-screen flex justify-center items-center'>
           <Outlet/> 
        </div>
    );
};

export default AuthLayout;