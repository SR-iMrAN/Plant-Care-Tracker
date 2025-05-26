import { NavLink } from 'react-router-dom';
import { useState, useContext } from 'react';
import { FaLeaf, FaBars, FaTimes, FaMoon, FaSun } from 'react-icons/fa';
import { GiZigzagLeaf,GiExitDoor  } from 'react-icons/gi';
import { Tooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';
import { AuthContext } from '../provider/AuthProvider';
import { getAuth, signOut } from 'firebase/auth';
import { GiEvilTree } from "react-icons/gi";
import { GrLogin } from "react-icons/gr";
import { FaIdCard } from "react-icons/fa";
import { ImExit } from "react-icons/im";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => localStorage.getItem('theme') === 'dark');
  const { user } = useContext(AuthContext);
  const auth = getAuth();

  const handleThemeToggle = () => {
    const newTheme = isDark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    setIsDark(!isDark);
  };

  const handleLogout = () => {
    signOut(auth).catch((error) => console.error(error));
  };

  const navClass = (isActive) =>
    `px-4 py-2 rounded-full transition-all text-black ${
      isActive ? 'bg-green-600 text-white' : 'hover:bg-green-200'
    }`;

  const navLinks = (
    <>
      <NavLink to="/" className={({ isActive }) => navClass(isActive)}>Home</NavLink>
      <NavLink to="/all-plants" className={({ isActive }) => navClass(isActive)}>All Plants</NavLink>
      {user && (
        <>
          <NavLink to="/add-plants" className={({ isActive }) => navClass(isActive)}>Add Plant</NavLink>
          <NavLink to="/my-plants" className={({ isActive }) => navClass(isActive)}>My Plants</NavLink>
        </>
      )}
    </>
  );

  return (
    <div className="w-full sticky top-0 z-50 bg-amber-100 shadow-md rounded-b-full border-b-4 border-green-700 px-4 py-2">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
<div className="flex items-center gap-2 ml-10">
  <img src="https://i.ibb.co/Mx3DbJ1p/logo.png" alt="Plant NewGron Logo" className="h-14 " />
  <span className="italic font-extrabold text-2xl tracking-wide">
            <span className='text-green-500' >Plant</span> <span className="font-black text-green-800">Care</span>
          </span>
</div>
        <div className="hidden md:flex items-center gap-4">{navLinks}</div>

        <div className="flex items-center gap-4">
          {/* Theme toggle */}
          <label className="flex items-center cursor-pointer gap-1">
            <FaSun className={!isDark ? 'text-yellow-500' : 'text-gray-400'} />
            <input
              type="checkbox"
              className="toggle theme-controller bg-green-600"
              onChange={handleThemeToggle}
              checked={isDark}
            />
            <FaMoon className={isDark ? 'text-blue-400' : 'text-gray-400'} />
          </label>

          {/* Auth Controls */}
          {user ? (
            <div className="lg:flex hidden items-center gap-2">
              <div className="relative group">
                <img
                  src={user.photoURL || 'https://i.ibb.co/zNZG7Qp/default.png'}
                  alt="profile"
                  className="w-8 h-8 rounded-full border border-green-600"
                />
                <div className="absolute hidden group-hover:block bg-white text-black text-xs px-2 py-1 rounded shadow-lg mt-1">
                  {user.displayName || 'User'}
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="text-sm btn btn-dash btn-error font-semibold "
              > 
               <span className='text-black text-2xl' ><ImExit /></span>  Logout
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-4">
              <NavLink to="/auth/login" className="text-sm  btn btn-dash btn-primary font-semibold ">  <span><GiExitDoor /></span>Login</NavLink>
              <NavLink to="/auth/register" className="text-sm  btn btn-dash btn-success font-semibold "><span><FaIdCard /></span> Register</NavLink>
            </div>
          )}

          <div className="md:hidden">
            <button onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-green-100 rounded-xl mt-2 p-4 flex flex-col items-start space-y-2">
          {navLinks}
          {!user ? (
            <div className="flex items-center gap-2">
              <NavLink to="/auth/login" className="text-sm text-black font-semibold hover:text-green-800">Login</NavLink>
              <NavLink to="/auth/register" className="text-sm text-black font-semibold hover:text-green-800">Register</NavLink>
            </div>
          ) : (
            <button
                onClick={handleLogout}
                className="text-sm btn btn-dash btn-error font-semibold "
              > 
               <span className='text-black text-2xl' ><ImExit /></span>  Logout
              </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Navbar;
