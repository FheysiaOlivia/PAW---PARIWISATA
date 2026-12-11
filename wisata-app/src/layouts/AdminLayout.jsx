import React from "react";
import { Outlet, Link, useLocation } from "react-router-dom";

const AdminLayout = () => {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <div className="flex-h-screen bg-gray-100 font-sans">
            <aside className="w-64 bg-slate-900 text-white flex flex-col">
                <div className="p-6 text-xl font-bold border-b border-slate-800">
                    Panel Admin
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <Link 
                    to="/admin" 
                    className={`block px-4 py-3 rounded-lg font-medium transition ${
                        isActive("/admin") ? "bg-blue-600 text-white" : "text-gray-400 hover:bg-slate-800 hover:text-white"
                        }`}
                    >
                        Dashboard
                    </Link>
                    <Link
                        to="/admin/destinations"
                        className={`block px-4 py-3 rounded-lg font-medium transition ${
                            isActive("/admin/destinations") ? "bg-blue-600 text-white" : "text-gray-400 hover:bg-slate-800 hover:text-white"
                        }`} 
                    >
                        Kelola Destinasi
                    </Link> 
                    </nav>
                    <div className="p-4 border-t border-slate-800">
                        <Link to="/" className="block text-center px-4 py-2 hover:bg-slate-800 rounded hover:bg-slate-700 text-sm">
                            ← Kembali ke Website
                        </Link>
                    </div>
                </aside>

                // Content area
                <div className="flex-1 flex flex-col overflow-y-auto">
                    <header className="bg-white shadow-sm border-b px-8 py-4 flex justify-between items-center">
                        <h1 className="text-xl font-semibold text-gray-800">Administrator Command Center</h1>
                        <span className="text-sm text-gray-500">
                            Admin Mode
                        </span>
                    </header>

                    <main className="p-8">
                        <Outlet />
                    </main>
                </div>
            </div>
    );
};

export default AdminLayout;
