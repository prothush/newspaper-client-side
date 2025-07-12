import React from "react";
import { NavLink } from "react-router";


const Footer = () => {
  return (
    <footer className="bg-base-200 text-base-content px-6 py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Site Info */}
        <div>
          <h2 className="text-2xl font-bold text-primary">The National Times</h2>
          <p className="mt-2 text-sm">
            Your trusted source for news, features, and premium insights.
          </p>
          <p className="mt-4 text-xs">© {new Date().getFullYear()} The National Times. All rights reserved.</p>
        </div>

        {/* Navigation Links */}
        <div>
          <h3 className="footer-title">Navigation</h3>
          <ul className="mt-2 space-y-1">
            <li><NavLink to="/" className="link link-hover">Home</NavLink></li>
            <li><NavLink to="/add-articles" className="link link-hover">Add Articles</NavLink></li>
            <li><NavLink to="/all-articles" className="link link-hover">All Articles</NavLink></li>
            <li><NavLink to="/subscription" className="link link-hover">Subscription</NavLink></li>
            <li><NavLink to="/my-articles" className="link link-hover">My Articles</NavLink></li>
            <li><NavLink to="/premium-articles" className="link link-hover">Premium Articles</NavLink></li>
          </ul>
        </div>

        {/* Contact / Social */}
        <div>
          <h3 className="footer-title">Contact</h3>
          <p className="text-sm mt-2">Email: support@nationaltimes.com</p>
          <div className="flex space-x-4 mt-4">
            <a href="#"><i className="fab fa-facebook text-xl hover:text-blue-600"></i></a>
            <a href="#"><i className="fab fa-twitter text-xl hover:text-blue-400"></i></a>
            <a href="#"><i className="fab fa-instagram text-xl hover:text-pink-500"></i></a>
            <a href="#"><i className="fab fa-linkedin text-xl hover:text-blue-700"></i></a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
