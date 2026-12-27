import React from 'react';
import { Link } from 'react-router-dom';
import { assets } from '../assets/assets';

const Hero = () => {
  return (
    <section className="mt-6 flex flex-col sm:flex-row border border-neutral-200 rounded-2xl overflow-hidden bg-neutral-50">
      <div className="w-full sm:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-16">
        <div className="max-w-md text-neutral-900">
          <div className="flex items-center gap-3">
            <span className="w-10 h-[2px] bg-amber-500" />
            <p className="font-semibold text-xs tracking-[0.18em] text-neutral-600 uppercase">
              Curated Performance Gear
            </p>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight mt-4">
            Built to play.<br />Ready to ship.
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 mt-4 leading-relaxed">
            Discover RTX gaming laptops, tactile mechanical keyboards, and precision mice backed by fast delivery and easy 7-day returns.
          </p>
          <div className="flex items-center gap-4 mt-7 flex-wrap">
            <Link
              to="/collection"
              className="inline-flex items-center gap-2 bg-neutral-900 text-white text-sm font-semibold px-6 py-3 rounded-lg hover:bg-neutral-800 transition-colors"
            >
              Shop Collection
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              to="/about"
              className="text-sm font-semibold text-neutral-700 hover:text-black underline underline-offset-4"
            >
              Why TechBox?
            </Link>
          </div>
        </div>
      </div>

      <div className="w-full sm:w-1/2 bg-white flex items-center justify-center p-6 sm:p-10">
        <img
          src={assets.l1}
          className="w-full max-w-md object-contain max-h-[380px] rounded-xl"
          alt="ASUS TUF Gaming A15 laptop"
        />
      </div>
    </section>
  );
};

export default Hero;
