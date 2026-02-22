import React from "react";
import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-white border-t mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between gap-8">
        {/* Logo & Description */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-1 text-2xl font-medium">
            <span>Talent</span>
            <span className="text-[#0EA473]">Bridge</span>
          </div>
          <p className="text-gray-500 max-w-xs">
            Connecting top talent with leading companies. Discover your dream job or hire the perfect candidate.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold text-gray-700">Quick Links</h3>
          <NavLink to="/" className="text-gray-500 hover:text-[#0EA473]">Home</NavLink>
          <NavLink to="/jobs" className="text-gray-500 hover:text-[#0EA473]">Jobs</NavLink>
          <NavLink to="/jobs/savedjobs" className="text-gray-500 hover:text-[#0EA473]">Saved Jobs</NavLink>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold text-gray-700">Contact</h3>
          <p className="text-gray-500">Email: info@talentbridge.com</p>
          <p className="text-gray-500">Phone: +91 123 456 7890</p>
          <p className="text-gray-500">Location: Mumbai, India</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t mt-6 py-4 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} TalentBridge. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;