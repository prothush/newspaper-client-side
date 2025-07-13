import React from 'react';
import { NavLink, Outlet } from 'react-router';
import { FaUser, FaNewspaper, FaPlusCircle } from "react-icons/fa";

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-base-200 p-4 shadow-lg hidden md:block">
        <NavLink to="/">
          <h2 className="text-xl font-bold mb-6">📰 Admin Panel</h2>
        </NavLink>
        <ul className="space-y-2">
          <li>
            <NavLink
              to="/dashboard/all-users"
              className={({ isActive }) => isActive ? "btn btn-sm btn-primary w-full" : "btn btn-sm btn-ghost w-full"}
            >
              <FaUser className="mr-2" /> All Users
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/dashboard/all-articles"
              className={({ isActive }) => isActive ? "btn btn-sm btn-primary w-full" : "btn btn-sm btn-ghost w-full"}
            >
              <FaNewspaper className="mr-2" /> All Articles
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/dashboard/add-publisher"
              className={({ isActive }) => isActive ? "btn btn-sm btn-primary w-full" : "btn btn-sm btn-ghost w-full"}
            >
              <FaPlusCircle className="mr-2" /> Add Publisher
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Right Content Area */}
      <div className="flex-1 p-4 bg-base-100">
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;