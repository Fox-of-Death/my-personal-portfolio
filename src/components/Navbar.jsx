import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-t from-none to-pink-400 shadow-md shadow-white text-white text-shadow-lg sticky p-4 top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-xl font-semibold">Ball Portfolio</div>
        <div class="md:hidden">
          <button class="text-white focus:outline-none">
            <i class="bi bi-list text-3xl"></i>
          </button>
        </div>
        <ul className="flex space-x-6 md:flex-row md:flex">
          <li>
            <a href="#home" className="hover:text-gray-400">Home</a>
          </li>
          <li>
            <a href="#about" className="hover:text-gray-400">About Me</a>
          </li>
          <li>
            <a href="#education" className="hover:text-gray-400">Education</a>
          </li>
          <li>
            <a href="#work" className="hover:text-gray-400">Work Experience</a>
          </li>
          <li>
            <a href="#projects" className="hover:text-gray-400">Projects</a>
          </li>
          <li>
            <a href="#skills" className="hover:text-gray-400">Skills</a>
          </li>
          <li>
            <a href="#contact" className="hover:text-gray-400">Contact</a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
