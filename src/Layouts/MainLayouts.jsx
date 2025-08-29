import React from 'react';
import Hero from '../Components/Hero';
import { Outlet } from 'react-router';

const MainLayouts = () => {
    return (
        <>
        <header>
        <Hero/>
        </header>
        <main className='w-11/12 mx-auto mt-12 mb-12'>
        <Outlet/>
        </main>
        <footer>

        </footer>



        </>
    );
};

export default MainLayouts;