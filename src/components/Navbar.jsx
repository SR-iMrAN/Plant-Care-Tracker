import { NavLink, useNavigate } from 'react-router';
import { useContext, useState } from 'react';
// import { AuthContext } from '../contexts/AuthProvider';
import { FaLeaf, FaBars, FaTimes } from 'react-icons/fa';
import { Tooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';

const Navbar = () => {
  // const { user, logOut } = useContext(AuthContext);
  // const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  // const handleLogout = async () => {
  //   await logOut();
  //   navigate('/');
  // };

  const navClass = (isActive) =>
    `px-4 py-2 rounded-full transition-all text-black ${
      isActive ? 'bg-green-600 text-white' : 'hover:bg-green-200'
    }`;

  const navLinks = (
    <>
      <NavLink to="/" className={({ isActive }) => navClass(isActive)}>Home</NavLink>
      <NavLink to="/all-plants" className={({ isActive }) => navClass(isActive)}>All Plants</NavLink>
      {/* {user && (
        <>
          <NavLink to="/add-plant" className={({ isActive }) => navClass(isActive)}>Add Plant</NavLink>
          <NavLink to="/my-plants" className={({ isActive }) => navClass(isActive)}>My Plants</NavLink>
        </>
      )} */}
    </>
  );

  return (
    <div className="w-full sticky top-0 z-50 bg-amber-100 shadow-md rounded-b-full border-b-4 border-green-700 px-4 py-2">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2 text-green-700 text-xl font-bold">
          <FaLeaf className="text-green-600" />
          <span className="italic tracking-wide">
            Plant <span className="font-black text-green-900">Care</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">{navLinks}</div>

        {/* Auth Controls */}
        <div className="hidden md:flex items-center gap-4">
          {/* {!user ? ( */}
            <>
              <NavLink to="/login" className="text-sm text-black font-semibold hover:text-green-800">Login</NavLink>
              <NavLink to="/register" className="text-sm text-black font-semibold hover:text-green-800">Register</NavLink>
            </>
          {/* ) : (
            <>
              <img
                src={user.photoURL}
                alt="profile"
                className="w-9 h-9 rounded-full cursor-pointer"
                data-tooltip-id="user-tooltip"
                data-tooltip-content={user.displayName}
              />
              <Tooltip id="user-tooltip" />
              <button
                onClick={handleLogout}
                className="px-3 py-1 bg-green-600 text-white rounded-full hover:bg-green-700 text-sm"
              >
                Log Out
              </button>
            </>
          )} */}
        </div>

        {/* Hamburger Icon */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-green-100 rounded-xl mt-2 p-4 flex flex-col items-start space-y-2">
          {navLinks}
          {/* {!user ? ( */}
            <>
              <NavLink to="/login" className="text-sm text-black font-semibold hover:text-green-800">Login</NavLink>
              <NavLink to="/register" className="text-sm text-black font-semibold hover:text-green-800">Register</NavLink>
            </>
          {/* ) : (
            <>
              <div className="flex items-center gap-2">
                <img src={user.photoURL} alt="profile" className="w-8 h-8 rounded-full" />
                <span className="text-sm font-semibold">{user.displayName}</span>
              </div>
              <button
                onClick={handleLogout}
                className="px-3 py-1 bg-green-600 text-white rounded-full hover:bg-green-700 text-sm"
              >
                Log Out
              </button>
            </>
          )} */}
        </div>
      )}
    </div>
  );
};

export default Navbar;
