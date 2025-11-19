import React from 'react';
import { Outlet } from 'react-router-dom';
import Nav from '../components/common/Nav';
import Footer from '../components/common/Footer';

const RootLayout = () => {
    return (
        <div className='body'>
            <Nav />
            <main className="page-container">
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}

export default RootLayout
