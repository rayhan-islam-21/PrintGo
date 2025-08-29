import React from 'react';
import { createBrowserRouter } from 'react-router';
import Home from '../Pages/Home';
import MainLayouts from '../Layouts/MainLayouts';
import UploadForm from './../Pages/StudentUpload';
import ShopDashboard from '../Pages/ShopDashBoard';
import AuthLayout from '../Layouts/AuthLayout';
import Login from '../Auth/Login';
import Register from '../Auth/Register';

const router = createBrowserRouter([
    {
        path:"/",
        Component:MainLayouts,
        children:[
            {
                index:true,
                Component:Home
            },{

            path:"student",
            Component:UploadForm
            },
            {
                path:"shop",
                Component:ShopDashboard
            }
        ]
    },
    {
        path:"/auth",
        Component: AuthLayout,
        children:[
            {
                path:"login",
                Component:Login
            },
            {
                path:"register",
                Component:Register
            }
        ]
    }
])

export default router;