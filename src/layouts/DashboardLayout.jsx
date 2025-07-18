import React, { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { FaBars, FaUser, FaNewspaper, FaPlusCircle } from 'react-icons/fa';
import { FcStatistics } from "react-icons/fc";
import { IoMdExit } from "react-icons/io";

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const location = useLocation();

  const isDashboardRoute = location.pathname === '/dashboard';

  return (

    <div className="flex h-screen bg-base-100 overflow-hidden">
      {/* Sidebar */}
      <aside className={`fixed md:relative z-40 w-64 h-full bg-base-200 shadow-lg transition-transform transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        <div className="flex items-center justify-between px-4 py-4 border-b border-gray-300 md:hidden">
          <h2 className="text-xl font-bold">📰 Admin</h2>
          <button onClick={() => setSidebarOpen(false)} className="text-xl">
            ✖
          </button>
        </div>

        <div className="p-4 hidden md:block">
          <Link to="/dashboard" className="text-2xl font-bold text-center mb-6">📰 Admin Panel</Link>
        </div>

        <nav className="px-4 space-y-2 mt-4">
            <NavLink
              to="/dashboard"
              className={`flex items-center gap-2 px-4 py-2 rounded-md font-medium transition hover:bg-primary hover:text-white ${isDashboardRoute ? 'bg-primary text-white' : 'text-base-content'
                }`}
              onClick={() => setSidebarOpen(false)}
            >
              <FcStatistics /> Overview
            </NavLink>

            <NavLink
              to="/dashboard/all-users"
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 rounded-md font-medium transition hover:bg-primary hover:text-white ${isActive ? 'bg-primary text-white' : 'text-base-content'
                }`
              }
              onClick={() => setSidebarOpen(false)}
            >
              <FaUser /> All Users
            </NavLink>
            <NavLink
              to="/dashboard/all-articles"
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 rounded-md font-medium transition hover:bg-primary hover:text-white ${isActive ? 'bg-primary text-white' : 'text-base-content'
                }`
              }
              onClick={() => setSidebarOpen(false)}
            >
              <FaNewspaper /> All Articles
            </NavLink>
            <NavLink
              to="/dashboard/add-publisher"
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 rounded-md font-medium transition hover:bg-primary hover:text-white ${isActive ? 'bg-primary text-white' : 'text-base-content'
                }`
              }
              onClick={() => setSidebarOpen(false)}
            >
              <FaPlusCircle /> Add Publisher
            </NavLink>
            <NavLink to="/" className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 rounded-md font-medium transition hover:bg-primary hover:text-white ${isActive ? 'bg-primary text-white' : 'text-base-content'
                }`
              }><IoMdExit />Exit</NavLink>

        </nav>
      </aside>

      {/* Mobile Overlay */}
      <div
        onClick={() => setSidebarOpen(false)}
        className={`fixed inset-0 z-30 bg-black bg-opacity-40 md:hidden transition-opacity duration-300 ${sidebarOpen ? 'block' : 'hidden'}`}
      ></div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Mobile Topbar */}
        <div className="md:hidden p-4 shadow bg-base-200 flex items-center justify-between">
          <button onClick={() => setSidebarOpen(true)} className="btn btn-sm btn-outline">
            <FaBars className="mr-2" /> Menu
          </button>
        </div>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4">
          <Outlet />
        </main>
      </div>
    </div>


  );
};

export default DashboardLayout;
