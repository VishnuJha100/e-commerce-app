import React from 'react';
import { Link } from 'react-router-dom';
import { assets } from '../assets/assets';

const Footer = () => {
  return (
    <footer className="mt-24 border-t border-neutral-200 pt-12">
      <div className="flex flex-col sm:grid grid-cols-[2.5fr_1fr_1fr] gap-10 pb-10 text-sm">
        <div>
          <img src={assets.logo} className="mb-4 w-32 object-contain" alt="TechBox" />
          <p className="w-full md:w-3/4 text-neutral-500 leading-relaxed">
            TechBox is your curated destination for high-refresh gaming laptops, tactile mechanical keyboards, and precision mice—backed by transparent pricing and dependable customer support.
          </p>
        </div>
        <div>
          <p className="text-sm font-bold tracking-wider text-neutral-900 mb-4">COMPANY</p>
          <ul className="flex flex-col gap-2 text-neutral-500">
            <li><Link to="/" className="hover:text-black transition-colors">Home</Link></li>
            <li><Link to="/collection" className="hover:text-black transition-colors">Collection</Link></li>
            <li><Link to="/about" className="hover:text-black transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-black transition-colors">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold tracking-wider text-neutral-900 mb-4">GET IN TOUCH</p>
          <ul className="flex flex-col gap-2 text-neutral-500">
            <li>+91-80-4567-8910</li>
            <li>support@techbox.store</li>
            <li>Bengaluru, India</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-neutral-200 py-5 text-xs text-center text-neutral-500">
        © {new Date().getFullYear()} TechBox. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
