import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router';
import { FaBars, FaUser, FaNewspaper, FaPlusCircle, FaTimes } from "react-icons/fa";

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar Overlay for Mobile */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden transition-opacity duration-300 ${sidebarOpen ? 'block' : 'hidden'}`}
        onClick={closeSidebar}
      ></div>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-base-200 p-4 shadow-lg z-50 transform transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 md:static md:block`}
      >
        <div className="flex justify-between items-center mb-6 md:hidden">
          <h2 className="text-xl font-bold">📰 Admin Panel</h2>
          <button onClick={toggleSidebar} className="text-lg">
            <FaTimes />
          </button>
        </div>

        <NavLink to="/" onClick={closeSidebar}>
          <h2 className="text-xl font-bold mb-6 hidden md:block">📰 Admin Panel</h2>
        </NavLink>

        <ul className="space-y-2">
          <li>
            <NavLink
              to="/dashboard/all-users"
              className={({ isActive }) => isActive ? "btn btn-sm btn-primary w-full" : "btn btn-sm btn-ghost w-full"}
              onClick={closeSidebar}
            >
              <FaUser className="mr-2" /> All Users
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/dashboard/all-articles"
              className={({ isActive }) => isActive ? "btn btn-sm btn-primary w-full" : "btn btn-sm btn-ghost w-full"}
              onClick={closeSidebar}
            >
              <FaNewspaper className="mr-2" /> All Articles
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/dashboard/add-publisher"
              className={({ isActive }) => isActive ? "btn btn-sm btn-primary w-full" : "btn btn-sm btn-ghost w-full"}
              onClick={closeSidebar}
            >
              <FaPlusCircle className="mr-2" /> Add Publisher
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-4 bg-base-100 ml-0 md:ml-64 transition-all duration-300">
        {/* Topbar */}
        <div className="md:hidden mb-4">
          <button onClick={toggleSidebar} className="btn btn-sm btn-outline">
            <FaBars className="mr-2" /> Menu
          </button>
        </div>

        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;
