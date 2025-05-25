import { NavLink, Link } from 'react-router';
import {
  FaFacebook,
  FaYoutube,
  FaGithub,
  FaInstagram,
  FaLeaf,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt
} from 'react-icons/fa';
import { GiZigzagLeaf } from 'react-icons/gi';

const Footer = () => {
  const navClass = (isActive) =>
    `px-4 py-2 rounded-full transition-all font-medium ${
      isActive ? 'bg-green-600 text-white' : 'text-black hover:bg-green-200'
    }`;

  return (
    <footer className="w-full border-t-4  border-green-700 bg-amber-100 py-6 mt-10 rounded-t-full shadow-inner">
      <div className="max-w-7xl pt-10 mx-auto px-4">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center md:text-left items-start">
          {/* Logo */}
          <div className="flex items-center gap-2 ml-32 whitespace-nowrap">
  <img src="https://i.ibb.co/Mx3DbJ1p/logo.png" alt="Plant NewGron Logo" className="h-14 " />
  <span className="italic font-extrabold text-2xl tracking-wide">
            <span className='text-green-500' >Plant</span> <span className="font-black text-green-800">Care</span>
          </span>
</div>

          {/* Navigation */}
          <div className="flex flex-col items-center gap-2">
            <h3 className="font-semibold text-green-800 mb-1">Quick Links</h3>
            <NavLink to="/" className={({ isActive }) => navClass(isActive)}>Home</NavLink>
            <NavLink to="/all-plants" className={({ isActive }) => navClass(isActive)}>All Plants</NavLink>
            <NavLink to="/add-plants" className={({ isActive }) => navClass(isActive)}>Add Plant</NavLink>
            <NavLink to="/my-plants" className={({ isActive }) => navClass(isActive)}>My Plants</NavLink>
          </div>

        
         {/* Contact Info */}
<div className="flex flex-col items-center gap-3 text-gray-800">
  <h3 className="font-semibold text-green-800 mb-1">Contact Us</h3>

  {/* Contact Details */}
  <div className="flex flex-col gap-2 text-sm">
    <p className="flex items-center gap-2">
      <FaEnvelope className="text-green-700" /> support@plantcare.com
    </p>
    <p className="flex items-center gap-2">
      <FaPhone className="text-green-700" /> +880 1234-567890
    </p>
    <p className="flex items-center gap-2">
      <FaMapMarkerAlt className="text-green-700" /> Dhaka, Bangladesh
    </p>
  </div>

  {/* Contact Form */}
  <form className="w-full  flex flex-col gap-2 mt-4">
    <input
      type="text"
      placeholder="Name"
      className="input input-bordered input-sm w-full"
    />
    <input
      type="email"
      placeholder="Email"
      className="input input-bordered input-sm w-full"
    />
    <textarea
      placeholder="Your message"
      className="textarea textarea-bordered textarea-sm w-full"
      rows="3"
    />
    <button
      type="submit"
      className="btn btn-success btn-sm mt-2 hover:bg-green-700"
    >
      Submit
    </button>
  </form>
</div>


          {/* Legal Links */}
          <div className="flex flex-col mt-7 items-center md:items-end mr-18 gap-2">
            <h3 className="font-semibold text-green-800 mx-12  mb-1">Legal </h3>
            <NavLink to="/terms" className={({ isActive }) => navClass(isActive)}>
              Terms & Conditions
            </NavLink>
            <NavLink to="/privacy" className={({ isActive }) => navClass(isActive)}>
              Privacy Policy
            </NavLink>
          </div>
        </div>

        {/* Divider */}
        <div className="my-6 border-t-2 border-green-300"></div>

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Social Icons */}
          <div className="flex gap-6 text-2xl text-green-800">
            <a href="https://www.facebook.com/sifatur.rahmanimran003/" target="_blank" rel="noreferrer" className="hover:text-blue-600">
              <FaFacebook />
            </a>
            <a href="https://www.youtube.com/@IMRANSIFAT" target="_blank" rel="noreferrer" className="hover:text-red-600">
              <FaYoutube />
            </a>
            <a href="https://github.com/SR-iMrAN" target="_blank" rel="noreferrer" className="hover:text-gray-800">
              <FaGithub />
            </a>
            <a href="https://www.instagram.com/imran.sifat/" target="_blank" rel="noreferrer" className="hover:text-pink-500">
              <FaInstagram />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-gray-600 text-center">
            &copy; {new Date().getFullYear()} Plant Care. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
