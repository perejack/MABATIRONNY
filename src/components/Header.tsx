
import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-white shadow-sm relative z-30">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center py-4 px-4 md:px-0">
        <div className="w-full flex justify-between items-center mb-4 md:mb-0">
          <Link to="/" className="flex items-center">
            <img src="/assets/images/header-logo.png" alt="Mabati Rolling Mills Logo" className="h-16 md:h-24 w-auto"/>

          </Link>

          <a href="tel:+254789467550" className="md:hidden flex items-center ml-4 text-mrm-blue">
            <Phone className="w-4 h-4 mr-1" />
            <span className="text-sm font-semibold">+254 789 467 550</span>
          </a>

          {/* Mobile hamburger menu button */}
          <button 
            className="md:hidden flex flex-col justify-center items-center p-2 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-mrm-blue"
            onClick={toggleMenu}
            aria-label="Menu"
          >
            <span className={`block w-6 h-0.5 bg-mrm-blue transition-transform duration-300 ease-in-out ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-mrm-blue my-1 transition-opacity duration-300 ease-in-out ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
            <span className={`block w-6 h-0.5 bg-mrm-blue transition-transform duration-300 ease-in-out ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
          </button>
        </div>

        {/* Desktop navigation */}
        <nav className="hidden md:flex gap-6">
          <Link to="/" className="text-red-600 hover:text-red-700 font-medium">
            Home
          </Link>
          <Link to="/manufacturing" className="text-mrm-blue hover:text-gray-800 font-medium">
            Manufacturing
          </Link>
          <Link to="/products" className="text-mrm-blue hover:text-gray-800 font-medium">
            Products
          </Link>
          <Link to="/about" className="text-mrm-blue hover:text-gray-800 font-medium">
            About Us
          </Link>
          <Link to="/contact" className="text-mrm-blue hover:text-gray-800 font-medium">
            Contact Us
          </Link>
        </nav>
      </div>

      {/* Mobile navigation menu */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-white shadow-md transition-all duration-300 ease-in-out z-20 ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}
      >
        <div className="container mx-auto px-4 py-2">
          <div className="flex flex-col space-y-3 py-3">
            <Link 
              to="/" 
              className="text-red-600 hover:text-red-700 font-medium py-2 px-3 rounded-md hover:bg-gray-50"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/manufacturing" 
              className="text-mrm-blue hover:text-gray-800 font-medium py-2 px-3 rounded-md hover:bg-gray-50"
              onClick={() => setIsMenuOpen(false)}
            >
              Manufacturing
            </Link>
            <Link 
              to="/products" 
              className="text-mrm-blue hover:text-gray-800 font-medium py-2 px-3 rounded-md hover:bg-gray-50"
              onClick={() => setIsMenuOpen(false)}
            >
              Products
            </Link>
            <Link 
              to="/about" 
              className="text-mrm-blue hover:text-gray-800 font-medium py-2 px-3 rounded-md hover:bg-gray-50"
              onClick={() => setIsMenuOpen(false)}
            >
              About Us
            </Link>
            <Link 
              to="/contact" 
              className="text-mrm-blue hover:text-gray-800 font-medium py-2 px-3 rounded-md hover:bg-gray-50"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
