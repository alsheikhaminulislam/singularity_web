import React from "react";
import { Link, NavLink } from "react-router-dom";
import { FaGamepad } from "react-icons/fa";

const Navbar = () => {
  const navItem = (
    <>
      <li><NavLink to="/pricing">Pricing</NavLink></li>
      <li><NavLink to="/requirements">Requirements</NavLink></li>
      <li><NavLink to="/faq">FAQ</NavLink></li>
    </>
  );

  return (
    <div className="navbar bg-base-100 rounded-box border border-base-300/40 shadow-sm/30 shadow-[0_0_0_1px_rgba(0,0,0,0.02)]/30 max-w-6xl mx-auto">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-200 rounded-box z-[1] mt-3 w-52 p-2 shadow">
            {navItem}
          </ul>
        </div>
        <Link to="/" className="btn btn-ghost text-xl gap-2"><FaGamepad className="text-primary"/> Colorant</Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-1">
          {navItem}
        </ul>
      </div>
      <div className="navbar-end gap-2">
        <Link to="/dashboard" className="btn btn-sm">Dashboard</Link>
        <button className="btn btn-sm btn-ghost">Login</button>
      </div>
    </div>
  );
};

export default Navbar;
