import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const TopNavBar = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <nav className="sticky top-0 w-full z-50 bg-stone-50/90 dark:bg-stone-950/90 backdrop-blur-md shadow-sm shadow-stone-900/5 dark:shadow-stone-950/20">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-8 py-4">
        <Link className="text-2xl font-serif italic font-bold text-stone-900 dark:text-stone-50" to="/">
          The Sensory Pour
        </Link>
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <Link
            className={`font-serif text-lg tracking-tight transition-colors ${
              currentPath === '/'
                ? 'text-stone-900 dark:text-stone-50 font-bold border-b-2 border-stone-800 dark:border-stone-200 pb-1'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
            }`}
            to="/"
          >
            Home
          </Link>
          <Link
            className="text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors font-serif text-lg tracking-tight"
            to="#"
          >
            Menu
          </Link>
          <Link
             className={`font-serif text-lg tracking-tight transition-colors ${
              currentPath === '/about'
                ? 'text-stone-900 dark:text-stone-50 font-bold border-b-2 border-stone-800 dark:border-stone-200 pb-1'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
            }`}
            to="/about"
          >
            About
          </Link>
          <Link
            className="text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors font-serif text-lg tracking-tight"
            to="#"
          >
            Contact
          </Link>
          <Link
            className="text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors font-serif text-lg tracking-tight"
            to="#"
          >
            Cart
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-stone-100/50 dark:hover:bg-stone-800/50 rounded-full transition-all text-stone-900 dark:text-stone-100">
            <span className="material-symbols-outlined" data-icon="shopping_bag">
              shopping_bag
            </span>
          </button>
          <button className="md:hidden p-2 text-stone-900">
            <span className="material-symbols-outlined" data-icon="menu">
              menu
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default TopNavBar;
