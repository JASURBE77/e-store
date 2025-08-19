import React from 'react';
import Logo from '../assets/logo.svg';
import { GiHamburgerMenu } from "react-icons/gi";
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <nav className="navbar sticky top-0 z-50 bg-white shadow-sm px-4 md:px-10">
      {/* Logo */}
      <div className="flex-1">
        <Link className="btn btn-ghost text-xl p-0" to="/">
          <img src={Logo} alt="Logo" className="h-10 w-auto" />
        </Link>
      </div>

      {/* Burger menu (small screens) */}
      <div className="dropdown hidden sm:flex dropdown-end lg:hidden">
        <label tabIndex={0} className="btn btn-ghost" aria-label="Open menu">
          <GiHamburgerMenu className='text-black' size={20} />
        </label>
        <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/blog">Settings</Link></li>
        </ul>
      </div>
    <input
            type="text"
            placeholder="Search"
            className="input input-bordered sm:hidden w-36 md:w-auto"
          />
      {/* Right-side menu (large screens) */}
      <div className="flex-none hidden lg:flex items-center gap-4">
        {/* Navigation links */}
        <ul className="menu menu-horizontal px-1 text-black">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/blog">Settings</Link></li>
        </ul>

        {/* Search bar */}
        <form onSubmit={(e) => e.preventDefault()}>
          <input
            type="text"
            placeholder="Search"
            className="input input-bordered w-36 md:w-auto"
          />
        </form>

        {/* User avatar menu */}
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            aria-label="User menu"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-10 rounded-full">
              <img
                alt="User"
                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              />
            </div>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
          >
            <li>
              <Link to="/profile" className="justify-between">
                Profile
                <span className="badge">New</span>
              </Link>
            </li>
            <li><Link to="/settings">Settings</Link></li>
            <li><Link to="/logout">Logout</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
