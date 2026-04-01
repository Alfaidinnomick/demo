import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="w-full pt-16 pb-8 bg-stone-100 dark:bg-stone-900 text-stone-800 dark:text-stone-200">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand Column */}
        <div className="flex flex-col gap-6">
          <Link className="text-xl font-serif font-bold text-stone-900 dark:text-stone-50" to="/">
            The Sensory Pour
          </Link>
          <p className="font-sans text-sm tracking-wide text-stone-500 dark:text-stone-400">
            Artisanal coffee experience focused on the chemistry of flavor and the warmth of community.
          </p>
          <div className="flex gap-4">
            <Link
              className="w-10 h-10 rounded-full bg-stone-200 dark:bg-stone-800 flex items-center justify-center hover:bg-secondary hover:text-white transition-all"
              to="/"
            >
              <span className="material-symbols-outlined text-sm" data-icon="share">
                share
              </span>
            </Link>
            <Link
              className="w-10 h-10 rounded-full bg-stone-200 dark:bg-stone-800 flex items-center justify-center hover:bg-secondary hover:text-white transition-all"
              to="/"
            >
              <span className="material-symbols-outlined text-sm" data-icon="location_on">
                location_on
              </span>
            </Link>
          </div>
        </div>
        {/* Links Column 1 */}
        <div>
          <h5 className="font-bold text-stone-900 dark:text-stone-50 mb-6 uppercase text-xs tracking-[0.2em]">
            Explore
          </h5>
          <ul className="flex flex-col gap-4 font-sans text-sm tracking-wide">
            <li>
              <Link
                className="text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200 hover:translate-x-1 transition-transform inline-block"
                to="/about"
              >
                Our Story
              </Link>
            </li>
            <li>
              <Link
                className="text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200 hover:translate-x-1 transition-transform inline-block"
                to="/"
              >
                Brew Guides
              </Link>
            </li>
            <li>
              <Link
                className="text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200 hover:translate-x-1 transition-transform inline-block"
                to="/"
              >
                Wholesale
              </Link>
            </li>
            <li>
              <Link
                className="text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200 hover:translate-x-1 transition-transform inline-block"
                to="/"
              >
                Careers
              </Link>
            </li>
          </ul>
        </div>
        {/* Links Column 2 */}
        <div>
          <h5 className="font-bold text-stone-900 dark:text-stone-50 mb-6 uppercase text-xs tracking-[0.2em]">
            Support
          </h5>
          <ul className="flex flex-col gap-4 font-sans text-sm tracking-wide">
            <li>
              <Link
                className="text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200 hover:translate-x-1 transition-transform inline-block"
                to="/"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                className="text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200 hover:translate-x-1 transition-transform inline-block"
                to="/"
              >
                Terms of Service
              </Link>
            </li>
            <li>
              <Link
                className="text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200 hover:translate-x-1 transition-transform inline-block"
                to="/"
              >
                Shipping Info
              </Link>
            </li>
            <li>
              <Link
                className="text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200 hover:translate-x-1 transition-transform inline-block"
                to="/contact"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
        {/* Contact Column */}
        <div>
          <h5 className="font-bold text-stone-900 dark:text-stone-50 mb-6 uppercase text-xs tracking-[0.2em]">
            Visit Us
          </h5>
          <p className="font-sans text-sm tracking-wide text-stone-500 dark:text-stone-400 mb-2">
            124 Artisan Alley, Coffee District
            <br />
            Portland, OR 97201
          </p>
          <p className="font-sans text-sm tracking-wide text-stone-500 dark:text-stone-400">
            Mon - Sun: 7am - 8pm
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-8 mt-16 pt-8 border-t border-stone-200 dark:border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-sans text-sm tracking-wide text-stone-500 dark:text-stone-400 opacity-80">
          © 2024 The Sensory Pour. Crafted for the Modern Alchemist.
        </p>
        <div className="flex gap-8 font-sans text-xs tracking-widest uppercase font-bold text-stone-400">
          <span>Direct Trade</span>
          <span>Small Batch</span>
          <span>Hand Roasted</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
