import React from "react";
import { FaFacebook, FaInstagram, FaLinkedin, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white py-16 relative overflow-hidden">
      
      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Logo + About */}
        <div className="space-y-4">
          <h1 className="text-xl font-bold flex items-center text-primary gap-2">
            📘 ACARVA
          </h1>
          <p className="text-gray-500 text-sm">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad placeat
            quaerat doloribus a odit perferendis autem blanditiis.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 text-gray-600">
            <FaMapMarkerAlt />
            <FaInstagram />
            <FaFacebook />
            <FaLinkedin />
          </div>
        </div>

        {/* Important Links */}
        <div>
          <h2 className="font-semibold mb-4">Important Links</h2>
          <ul className="space-y-2 text-gray-500 text-sm">
            <li className="hover:bg-cyan-100 rounded-md w-20">Home</li>
            <li className="hover:bg-cyan-100 rounded-md  w-20">About</li>
            <li className="hover:bg-cyan-100 rounded-md w-20">Services</li>
            <li className="hover:bg-cyan-100 rounded-md  w-20">Login</li>
          </ul>
        </div>

        {/* Company Links */}
        <div>
          <h2 className="font-semibold mb-4">Company Links</h2>
          <ul className="space-y-2 text-gray-500 text-sm">
            <li className="hover:bg-cyan-100 rounded-md  w-20">Our Services</li>
            <li className="hover:bg-cyan-100 rounded-md  w-20">Contact</li>
            <li className="hover:bg-cyan-100 rounded-md  w-20">Privacy Policy</li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h2 className="font-semibold mb-4">Resources</h2>
          <ul className="space-y-2 text-gray-500 text-sm ">
            <li className="hover:bg-cyan-100 rounded-md  w-20">Home</li>
            <li className="hover:bg-cyan-100 rounded-md  w-20">About</li>
            <li className="hover:bg-cyan-100 rounded-md  w-20">Services</li>
            <li className="hover:bg-cyan-100 rounded-md  w-20">Login</li>
          </ul>
        </div>

      </div>

      {/* Decorative Shapes (like your UI) */}
      <div className="absolute bottom-0 left-0 w-40 h-20  bg-blue-200 rounded-full opacity-30"></div>
      <div className="absolute bottom-10 right-10 w-20 h-20 bg-purple-400 rounded-full opacity-50"></div>
      <div className="absolute bottom-0 right-0 w-64 h-32 bg-green-200 rounded-tl-full opacity-40"></div>

    </footer>
  );
};

export default Footer;