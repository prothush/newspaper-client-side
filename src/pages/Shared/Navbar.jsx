import React, { use } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { AuthContext } from '../../Contexts/AuthContext/AuthProvider';
import { toast } from 'react-toastify';
import useUserRole from '../../hooks/useUserRole';


const Navbar = () => {

  const { user, logOut } = use(AuthContext)
  const { role, isPremium, refetch } = useUserRole()
  
  {
    user && refetch()
  }


  const navigate = useNavigate()

  const handleLogout = () => {
    logOut()
      .then(() => {
        localStorage.removeItem("token")
        toast.success("User logged out!");
        navigate("/login")
      })
      .catch(error => {
        toast.error(error);
      })
  }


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
    <div className='bg-base-200 border-b border-slate-200'>
      <div className="navbar max-w-7xl mx-auto">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
              {links}
            </ul>
          </div>
          <Link to="/" className="btn btn-ghost text-xl">The National Times</Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            {links}
          </ul>
        </div>
        <div className="navbar-end space-x-3">
          {!user ? (
            <>
              <NavLink to="/login" className="btn btn-outline btn-sm">Login</NavLink>
              <NavLink to="/register" className="btn btn-primary btn-sm text-white">Register</NavLink>
            </>
          ) : (
            <>
              <NavLink to="/profile">
                <img
                  src={user.photoURL}
                  alt="Profile"
                  className="w-10 h-10 rounded-full border hover:opacity-80 transition"
                />
              </NavLink>
              <button
                onClick={handleLogout}
                className="btn btn-error btn-sm text-white"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;