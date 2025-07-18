import React, { use } from "react";
import { NavLink } from "react-router";
import { AuthContext } from "../../Contexts/AuthContext/AuthProvider";
import useUserRole from "../../hooks/useUserRole";


const Footer = () => {

  const { user } = use(AuthContext)
  const { role, isPremium } = useUserRole()



  const links = (
    <>
      <li><NavLink>Home</NavLink></li>
      <li><NavLink to="/articles">All Articles</NavLink></li>
      {
        user && <>
          <li><NavLink to="/addArticle">Add Articles</NavLink></li>
          <li><NavLink to="/subscription">Subscription</NavLink></li>
          {
            role === "admin" && <li><NavLink to="/dashboard">Dashboard</NavLink></li>
          }
          <li><NavLink to="my-articles">My Articles</NavLink></li>
          {
            isPremium && <li><NavLink to="premium-articles">Premium Articles</NavLink></li>
          }
        </>
      }



    </>
  )



  return (
    <footer className="bg-black px-6 py-10 text-white">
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
            {links}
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
