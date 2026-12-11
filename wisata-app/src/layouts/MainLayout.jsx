import React from "react";
import { Outlet, Link } from "react-router-dom";

const MainLayout = () => {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50 font-sans">
            <header className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <Link to="/" className="text-2xl font-bold text-blue-600 tracking-tight">
                        Explore<span className="text-orange-500">Palembang</span>
                    </Link>
                    <nav className="flex space-x-6">
                        <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium">Home</Link>
                        <Link to="/destinations" className="text-gray-700 hover:text-blue-600 font-medium">Destinations</Link>
                        <Link to="/wishlist" className="text-gray-700 hover:text-blue-600 font-medium">Wishlist</Link>
                        <Link to="/login" className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition">
                            Login
                        </Link>
                    </nav>    
                </div>
            </header>

            <main className="flex-grow">
                <Outlet />
            </main>

            <footer className="bg-gray-800 text-gray-300 py-8 mt-12">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p>© 2026 ExplorePalembang. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default MainLayout;
