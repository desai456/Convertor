import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, FileBox } from 'lucide-react';

const Header = ({ onSearch, searchQuery }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 mr-8 group">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 transform group-hover:scale-110 transition-transform duration-300">
            <FileBox className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-extrabold text-gray-900 hidden sm:inline tracking-tight">
            Converter<span className="text-primary">Pro</span>
          </span>
        </Link>

        {/* Search Bar - Only show on Home Page where filtering happens */}
        {isHomePage && onSearch && (
          <div className="hidden md:flex flex-1 max-w-xl mx-4 relative group">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
               <Search className="h-4 w-4 text-gray-400 group-focus-within:text-primary transition-colors" />
             </div>
             <input
               type="text"
               className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-full leading-5 bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm transition-all"
               placeholder="Search for tools (e.g. Merge, Split, Compress)..."
               value={searchQuery}
               onChange={(e) => onSearch(e.target.value)}
             />
          </div>
        )}
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link to="/" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Tools</Link>
          <a href="#" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Pricing</a>
        </nav>

        {/* Auth Buttons Removed */}
        {/* <div className="hidden md:flex items-center space-x-3 ml-4">
          <button className="text-sm font-medium text-gray-600 hover:text-primary bg-transparent border-none">
            Log in
          </button>
          <button className="text-sm font-medium bg-primary hover:bg-red-600 text-white px-4 py-2 rounded-full shadow-lg shadow-primary/25 transition-all transform hover:-translate-y-0.5">
            Sign up
          </button>
        </div> */}

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center space-x-2">
            <button 
              className="p-2 text-gray-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-gray-100 p-4 flex flex-col space-y-4 shadow-xl">
          {isHomePage && onSearch && (
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm"
                placeholder="Search tools..."
                value={searchQuery}
                onChange={(e) => onSearch(e.target.value)}
              />
            </div>
          )}
          <Link to="/" className="block py-2 text-gray-600 hover:text-primary font-medium">Tools</Link>
          <a href="#" className="block py-2 text-gray-600 hover:text-primary font-medium">Pricing</a>
          <a href="#" className="block py-2 text-gray-600 hover:text-primary font-medium">API</a>
        </div>
      )}
    </header>
  );
};
export default Header;
