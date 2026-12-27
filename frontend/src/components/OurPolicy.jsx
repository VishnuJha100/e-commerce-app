import React from 'react';
import { assets } from '../assets/assets';

const OurPolicy = () => {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center py-14">
      <div className="p-6 rounded-xl border border-neutral-200 bg-white">
        <img src={assets.exchange_icon} className="w-11 m-auto mb-4 opacity-90" alt="" />
        <p className="font-semibold text-neutral-900">Easy Exchange Policy</p>
        <p className="text-neutral-500 text-sm mt-1">Hassle-free hardware exchange on eligible products.</p>
      </div>
      <div className="p-6 rounded-xl border border-neutral-200 bg-white">
        <img src={assets.return_icon} className="w-11 m-auto mb-4 opacity-90" alt="" />
        <p className="font-semibold text-neutral-900">7-Day Return Policy</p>
        <p className="text-neutral-500 text-sm mt-1">Free returns within 7 days of delivery, no stress.</p>
      </div>
      <div className="p-6 rounded-xl border border-neutral-200 bg-white">
        <img src={assets.customer_support} className="w-11 m-auto mb-4 opacity-90" alt="" />
        <p className="font-semibold text-neutral-900">24/7 Customer Support</p>
        <p className="text-neutral-500 text-sm mt-1">Friendly specialists ready to help with setup or orders.</p>
      </div>
    </section>
  );
};

export default OurPolicy;
