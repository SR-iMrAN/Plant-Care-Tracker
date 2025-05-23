import { NavLink } from 'react-router';
import { useState } from 'react';
import { FaLeaf, FaBars, FaTimes, FaMoon, FaSun } from 'react-icons/fa';
import { GiZigzagLeaf,GiBurningTree  } from 'react-icons/gi';
import { Tooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => localStorage.getItem('theme') === 'dark');

  const handleThemeToggle = () => {
    const newTheme = isDark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    setIsDark(!isDark);
  };

  const navClass = (isActive) =>
    `px-4 py-2 rounded-full transition-all text-black ${
      isActive ? 'bg-green-600 text-white' : 'hover:bg-green-200'
    }`;

  const navLinks = (
    <>
      <NavLink to="/" className={({ isActive }) => navClass(isActive)}>Home</NavLink>
      <NavLink to="/all-plants" className={({ isActive }) => navClass(isActive)}>All Plants</NavLink>
      <NavLink to="/add-plants" className={({ isActive }) => navClass(isActive)}>Add Plant</NavLink>
      <NavLink to="/my-plants" className={({ isActive }) => navClass(isActive)}>My Plants</NavLink>



      
    </>
  );

  return (
    <div className="w-full sticky top-0 z-50 bg-amber-100 shadow-md rounded-b-full border-b-4 border-green-700 px-4 py-2">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2 text-green-700 text-xl  font-bold">
          <GiZigzagLeaf className="text-green-600" />
          <span className="italic tracking-wide">
            Plant <span className="font-black text-green-900">Care</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-4">{navLinks}</div>

        {/* Right Controls */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <label className="flex items-center cursor-pointer gap-1">
            <FaSun className={`${!isDark ? 'text-yellow-500' : 'text-gray-400'}`} />
            <input
              type="checkbox"
              className="toggle theme-controller bg-green-600"
              onChange={handleThemeToggle}
              checked={isDark}
            />
            <FaMoon className={`${isDark ? 'text-blue-400' : 'text-gray-400'}`} />
          </label>

          {/* Auth Links */}
          <div className="hidden md:flex items-center gap-4">
            <NavLink to="/login" className="text-sm text-black font-semibold hover:text-green-800">Login</NavLink>
            <NavLink to="/register" className="text-sm text-black font-semibold hover:text-green-800">Register</NavLink>
          </div>

          {/* Hamburger Icon */}
          <div className="md:hidden">
            <button onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-green-100 rounded-xl mt-2 p-4 flex flex-col items-start space-y-2">
          {navLinks}
          <div className="flex items-center gap-2">
            <NavLink to="/login" className="text-sm text-black font-semibold hover:text-green-800">Login</NavLink>
            <NavLink to="/register" className="text-sm text-black font-semibold hover:text-green-800">Register</NavLink>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
