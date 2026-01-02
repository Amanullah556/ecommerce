// Footer.jsx
import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import logo from "../assets/logo.png"; // Apni image ka path

const Footer = () => {
  return (
    <footer className="bg-teal-900 text-white py-10 flex flex-col items-center">
      
      {/* Circular Logo */}
      <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-orange-500 mb-6">
        <img 
          src={logo} 
          alt="Logo" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Tagline */}
      <p className="text-gray-200 mb-6 text-center px-4">
        Stylish clothes for modern trends.
      </p>

      {/* Social Icons */}
      <div className="flex space-x-4 mb-6">
        <a href="#" className="hover:text-orange-300"><FaFacebookF /></a>
        <a href="#" className="hover:text-orange-300"><FaTwitter /></a>
        <a href="#" className="hover:text-orange-300"><FaInstagram /></a>
        <a href="#" className="hover:text-orange-300"><FaLinkedinIn /></a>
      </div>

      {/* Bottom */}
      <div className="border-t border-teal-500 pt-4 text-gray-200 text-sm text-center">
        &copy; {new Date().getFullYear()} Your Brand Name. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
