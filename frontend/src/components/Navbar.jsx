import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Church, Heart, MapPin } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Events", path: "/events" },
    { name: "Sermons", path: "/sermons" },
    // { name: "Blog", path: "/blog" },
    { name: "Team", path: "/team" },
    { name: "Contact", path: "/contact" },
    { name: "Donation", path: "/donation", icon: Heart },
    { name: "Other Branches", path: "/branches", icon: MapPin },
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container-custom px-4 md:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 flex-shrink-0">
            <div className="bg-church-primary p-2 rounded-lg">
              <Church className="h-6 w-6 text-white" />
            </div>
            <span className="font-playfair text-xl font-bold text-church-navy">
              Grace Church
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6 ml-auto">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-gray-700 hover:text-church-primary transition font-medium whitespace-nowrap"
              >
                {link.icon && (
                  <link.icon className="inline-block w-4 h-4 mr-1 -mt-1" />
                )}
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 flex-shrink-0"
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block py-2 text-gray-700 hover:text-church-primary"
                onClick={() => setIsOpen(false)}
              >
                {link.icon && (
                  <link.icon className="inline-block w-4 h-4 mr-2 -mt-1" />
                )}
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
