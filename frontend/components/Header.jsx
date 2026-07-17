import { X } from 'lucide-react';
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Header() {
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Contact', path: '/contact' },
    { name: 'About', path: '/about' },
  ];

  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSignIn = () => {
    setIsMenuOpen(false); // Close menu first
    navigate('/signin');
  };

  const handleSignUp = () => {
    setIsMenuOpen(false); // Close menu first
    navigate('/register');
  };

  // ✅ Function to handle mobile navigation
  const handleMobileNavClick = (path) => {
    setIsMenuOpen(false);
    navigate(path);
  };

  return (
    <nav
      className={`fixed top-0 left-0 border-b border-gray-400 w-full flex items-center justify-between px-4 md:px-16 lg:px-24 xl:px-32 transition-all duration-500 z-50 
        ${isScrolled ? 'bg-white/50 shadow-md text-gray-700 backdrop-blur-3xl py-3 md:py-4' : 'bg-white py-4 md:py-6'}
      `}
    >
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 group">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`h-9 text-gray-700 transition-colors duration-300 ${isScrolled ? 'opacity-80' : ''} group-hover:text-amber-600`}
        >
          <path
            d="M3 3H5L5.4 5M7 13H17L21 5H5.4M7 13L5.4 5M7 13L4.7 15.3C4.3 15.7 4.6 16.5 5.1 16.5H17M17 13V16.5M9 19.5C9.8 19.5 10.5 20.2 10.5 21S9.8 22.5 9 22.5 7.5 21.8 7.5 21 8.2 19.5 9 19.5ZM20 19.5C20.8 19.5 21.5 20.2 21.5 21S20.8 22.5 20 22.5 18.5 21.8 18.5 21 19.2 19.5 20 19.5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <span
          id="logoText"
          className={`text-xl font-bold transition-colors duration-300 ${isScrolled ? 'text-gray-700' : 'text-gray-700'} group-hover:text-amber-600`}
        >
          Vendi
        </span>
      </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-4 lg:gap-8">
        {navLinks.map((link, i) => (
          <Link
            key={i}
            to={link.path}
            className="group flex flex-col gap-0.5 text-gray-700 hover:text-amber-600"
          >
            {link.name}
            <div className="bg-amber-600 h-0.5 w-0 group-hover:w-full transition-all duration-300" />
          </Link>
        ))}
      </div>

      {/* Desktop Right */}
      <div className="hidden md:flex items-center gap-4">
        <button>
          <svg
            className="h-6 w-6 text-black cursor-pointer transition-all duration-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </button>

        <button
          onClick={handleSignIn}
          className="px-8 py-2.5 rounded-xl ml-4 transition-all duration-300 cursor-pointer text-black bg-white border border-black hover:bg-amber-600 hover:border-amber-600 hover:text-white"
        >
          Login
        </button>
        <button
          onClick={handleSignUp}
          className="px-8 py-2.5 rounded-xl ml-4 transition-all duration-500 cursor-pointer text-white bg-black hover:bg-amber-600"
        >
          Sign Up
        </button>
      </div>

      {/* Mobile Menu Button */}
      <div className="flex items-center gap-3 mt-10 md:hidden">
        <svg
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`h-6 w-6 cursor-pointer text-black transition-all duration-300 ${isScrolled ? 'hover:text-amber-600' : ''}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="18" x2="20" y2="18" />
        </svg>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-10 left-0 w-full h-screen bg-white text-base flex flex-col md:hidden items-center justify-center gap-6 font-medium text-gray-800 transition-all duration-500 ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        {/* ✅ Fixed: X button with proper positioning */}
        <button
          className="absolute top-6 right-6 cursor-pointer bg-red-100 p-3 rounded-full hover:bg-red-200 transition-colors z-10"
          onClick={() => setIsMenuOpen(false)}
        >
          <X className="h-6 w-6 text-red-600" />
        </button>

        {/* ✅ Fixed: Use buttons instead of Links for mobile nav */}
        {navLinks.map((link, i) => (
          <button
            key={i}
            onClick={() => handleMobileNavClick(link.path)}
            className="transition-all duration-300 hover:text-amber-600 bg-transparent border-none text-lg font-medium cursor-pointer py-2"
          >
            {link.name}
          </button>
        ))}

        <button
          onClick={handleSignIn}
          className="text-black bg-white border border-black hover:text-white hover:bg-amber-600 hover:border-amber-600 px-10 py-2.5 rounded-xl transition-all duration-300"
        >
          Login
        </button>

        <button
          onClick={handleSignUp}
          className="text-white bg-black border border-black hover:bg-amber-600 hover:border-amber-600 px-8 py-2.5 rounded-xl transition-all duration-300"
        >
          Sign Up
        </button>
      </div>
    </nav>
  );
}

export default Header;