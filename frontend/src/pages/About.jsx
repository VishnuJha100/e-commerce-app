import React from 'react';
import Title from '../components/Title';
import NewsLetter from '../components/NewsLetter';
import { assets } from '../assets/assets';

const About = () => {
  return (
    <div className="pt-8">
      <div className="text-2xl sm:text-3xl text-center">
        <Title text1="ABOUT" text2="US" />
      </div>

      <div className="my-10 flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2 bg-neutral-50 border border-neutral-200 rounded-2xl p-8 flex items-center justify-center">
          <img className="w-full max-w-md object-contain" src={assets.l1} alt="TechBox flagship gaming laptop" />
        </div>
        <div className="flex flex-col justify-center gap-5 md:w-1/2 text-neutral-600 text-sm sm:text-base leading-relaxed">
          <p>
            TechBox started with a simple goal: make buying reliable gaming laptops and desk peripherals refreshingly straightforward. No confusing bloat, no inflated markups—just hardware we actually test and recommend.
          </p>
          <p>
            Whether you are building a competitive gaming setup, compiling code on the go, or upgrading your work-from-home keyboard, our catalog balances performance, durability, and real-world value.
          </p>
          <div>
            <b className="text-neutral-900 block mb-1.5 font-display text-lg">Our Mission</b>
            <p>
              To equip students, developers, creators, and gamers across India with authentic tech gear backed by transparent pricing, fast dispatch, and helpful human support.
            </p>
          </div>
        </div>
      </div>

      <div className="text-xl sm:text-2xl py-4">
        <Title text1="WHY" text2="CHOOSE US" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm mb-12">
        <div className="border border-neutral-200 rounded-2xl p-7 bg-white flex flex-col gap-3">
          <b className="text-base text-neutral-900">Verified Authenticity</b>
          <p className="text-neutral-600 leading-relaxed">
            Every laptop, keyboard, and mouse ships brand-sealed with official manufacturer warranty and serial verification.
          </p>
        </div>
        <div className="border border-neutral-200 rounded-2xl p-7 bg-white flex flex-col gap-3">
          <b className="text-base text-neutral-900">Seamless Checkout</b>
          <p className="text-neutral-600 leading-relaxed">
            Cart syncing, free shipping thresholds, order tracking, and multiple payment options keep ordering effortless.
          </p>
        </div>
        <div className="border border-neutral-200 rounded-2xl p-7 bg-white flex flex-col gap-3">
          <b className="text-base text-neutral-900">Dedicated Support</b>
          <p className="text-neutral-600 leading-relaxed">
            Questions about RAM upgrades, switches, or returns? Our specialists reply quickly with straight answers.
          </p>
        </div>
      </div>

      <NewsLetter />
    </div>
  );
};

export default About;
