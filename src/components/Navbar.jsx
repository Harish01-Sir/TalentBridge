// import React from "react";
// import { NavLink } from "react-router-dom";

// const Navbar = () => {
//   return (
//     <div className="flex mx-auto justify-between min-h-20 px-10 max-w-7xl sticky">
//       <div className="flex items-center">
//         <span className="text-2xl font-medium">Talent</span>
//         <span className="text-[#0EA473] text-2xl font-medium">Bridge</span>
//       </div>
//       <ul className="flex gap-8 items-center">
//         <NavLink to="/" className="text-lg text-[#25282C] font-medium">
//           Home
//         </NavLink>
//         <NavLink to="/jobs" className="text-lg text-[#25282C] font-medium">
//           Jobs
//         </NavLink>
//         <NavLink to='/jobs/savedjobs' className="text-lg text-[#25282C] font-medium">
//           Saved Jobs
//         </NavLink>
//       </ul>
//     </div>
//   );
// };

// export default Navbar;


import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react"; // For hamburger icon

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex mx-auto justify-between items-center min-h-20 px-6 md:px-10 max-w-7xl sticky top-0 bg-white z-50">
      {/* Logo */}
      <div className="flex items-center">
        <span className="text-2xl font-medium">Talent</span>
        <span className="text-[#0EA473] text-2xl font-medium">Bridge</span>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-8 items-center">
        <NavLink to="/" className="text-lg text-[#25282C] font-medium">
          Home
        </NavLink>
        <NavLink to="/jobs" className="text-lg text-[#25282C] font-medium">
          Jobs
        </NavLink>
        <NavLink
          to="/jobs/savedjobs"
          className="text-lg text-[#25282C] font-medium"
        >
          Saved Jobs
        </NavLink>
      </ul>

      {/* Mobile Hamburger */}
      <div className="md:hidden flex items-center">
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="absolute top-20 left-0 w-full bg-white flex flex-col gap-4 p-6 md:hidden shadow-md">
          <NavLink
            to="/"
            className="text-lg text-[#25282C] font-medium"
            onClick={() => setIsOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/jobs"
            className="text-lg text-[#25282C] font-medium"
            onClick={() => setIsOpen(false)}
          >
            Jobs
          </NavLink>
          <NavLink
            to="/jobs/savedjobs"
            className="text-lg text-[#25282C] font-medium"
            onClick={() => setIsOpen(false)}
          >
            Saved Jobs
          </NavLink>
        </ul>
      )}
    </div>
  );
};

export default Navbar;
