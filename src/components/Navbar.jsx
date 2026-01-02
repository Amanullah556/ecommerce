import { useState } from "react";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = [
    { name: "Home", link: "#home" },
    { name: "Clothes", link: "#clothes" },
    { name: "Blogs", link: "#blogs" },
    { name: "Review", link: "#review" },
    { name: "Contact Us", link: "#contact" },
  ];

  return (
    <nav className="bg-teal-800 fixed top-0 left-0 w-full z-50 shadow-md">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center space-x-3">
            <img
              src={logo}
              alt="Logo"
              className="h-12 w-12 object-cover rounded-full border-2 border-white"
            />
            <div className="flex flex-col">
              <span className="text-white text-2xl font-bold">Shopping</span>
              <span className="text-white text-base font-medium">Website</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden sm:flex space-x-6">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.link}
                className="relative px-4 py-3 text-white font-semibold rounded-md cursor-pointer
                           hover:bg-teal-700 hover:text-black transition"
              >
                {item.name}
                <span className="absolute left-0 bottom-0 h-0.5 w-0 bg-black transition-all hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="sm:hidden text-white text-2xl hover:text-black"
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`sm:hidden flex flex-col items-center space-y-3 overflow-hidden transition-all duration-500 ease-in-out ${
            mobileOpen ? "max-h-96 py-4" : "max-h-0 py-0"
          }`}
        >
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.link}
              className="px-6 py-2 text-white font-semibold rounded-md
                         hover:bg-teal-700 hover:text-black transition"
              onClick={() => setMobileOpen(false)} // Menu close on click
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
