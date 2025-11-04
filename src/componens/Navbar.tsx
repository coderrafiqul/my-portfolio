import { useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";

function Navbar() {
  const [shoMenu, setShoMenu] = useState(false);
  return (
    <div className="fixed w-full z-50 bg-dark-100/90 backdrop-blur-sm py-4 px-8">
      <div className="container mx-auto flex justify-between items-center">
        <div>
          <a className="text-3xl font-bold text-white" href="#">
            my
            <span className="text-purple">portfolio</span>
            <div className="bg-purple rounded-full w-4 h-4 "></div>
          </a>
        </div>
        <div className="hidden md:flex space-x-10">
          <a
            className="relative text-white/80 transition duration-300 hover:text-purple group"
            href="#"
          >
            <span className="mb-4">Home</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5  bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a
            className="relative text-white/80 transition duration-300 hover:text-purple group"
            href="#"
          >
            <span className="mb-4">About</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5  bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a
            className="relative text-white/80 transition duration-300 hover:text-purple group"
            href="#"
          >
            <span className="mb-4">Skills</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5  bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a
            className="relative text-white/80 transition duration-300 hover:text-purple group"
            href="#"
          >
            <span className="mb-4">projects</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5  bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a
            className="relative text-white/80 transition duration-300 hover:text-purple group"
            href="#"
          >
            <span className="mb-4">Experience</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5  bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a
            className="relative text-white/80 transition duration-300 hover:text-purple group"
            href="#"
          >
            <span className="mb-4">Contact</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5  bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>
        </div>
        {/* mobill button */}
        <div className="md:hidden">
          {shoMenu ? (
            <FaXmark
              onClick={() => setShoMenu(!setShoMenu)}
              className="text-2xl cursor-pointer"
            />
          ) : (
            <FaBars
              onClick={() => setShoMenu(!shoMenu)}
              className="text-2xl cursor-pointer"
            />
          )}
        </div>
      </div>
      {/*  mobile menu */}
      {shoMenu && (
        <div className="md:hidden mt-4 bg-dark-300 h-screen rounded-lg p-4 flex flex-col space-y-4 text-center justify-center">
          <a
            onClick={() => setShoMenu(!shoMenu)}
            className="relative text-white/80 mx-auto transition duration-300 hover:text-purple group"
            href="#"
          >
            <span className="mb-4 ">Home</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5  bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a
            onClick={() => setShoMenu(!shoMenu)}
            className="relative text-white/80 transition w-fit mx-auto duration-300 hover:text-purple group"
            href="#"
          >
            <span className="mb-4">About</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5  bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a
            onClick={() => setShoMenu(!shoMenu)}
            className="relative text-white/80 w-fit mx-auto transition duration-300 hover:text-purple group"
            href="#"
          >
            <span className="mb-4">Skills</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5  bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a
            onClick={() => setShoMenu(!shoMenu)}
            className="relative text-white/80 w-fit mx-auto transition duration-300 hover:text-purple group"
            href="#"
          >
            <span className="mb-4">projects</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5  bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a
            onClick={() => setShoMenu(!shoMenu)}
            className="relative text-white/80 w-fit mx-auto transition duration-300 hover:text-purple group"
            href="#"
          >
            <span className="mb-4">Experience</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5  bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a
            onClick={() => setShoMenu(!shoMenu)}
            className="relative text-white/80 w-fit mx-auto transition duration-300 hover:text-purple group"
            href="#"
          >
            <span className="mb-4">Contact</span>
            <span className="absolute left-0 right-0 -bottom-1 w-0 h-0.5  bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>
        </div>
      )}
    </div>
  );
}

export default Navbar;
