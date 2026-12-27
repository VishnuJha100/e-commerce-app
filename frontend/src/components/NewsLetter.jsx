import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { apiRequest } from '../lib/api';

const NewsLetter = () => {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);

    try {
      const data = await apiRequest('/api/newsletter', {
        method: 'POST',
        body: JSON.stringify({ email: email.trim() }),
      });
      toast.success(data.message || 'Subscribed to TechBox updates!');
      setEmail('');
    } catch (err) {
      toast.error(err.message || 'Could not subscribe right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="text-center my-16 bg-neutral-50 border border-neutral-200 rounded-2xl py-12 px-4">
      <p className="font-display text-2xl sm:text-3xl font-bold text-neutral-900">
        Subscribe &amp; get 20% off your first order
      </p>
      <p className="text-neutral-500 text-sm mt-2 max-w-md mx-auto">
        Be the first to know about restocks, seasonal hardware drops, and exclusive member deals.
      </p>
      <form
        onSubmit={onSubmitHandler}
        className="w-full sm:w-3/4 md:w-1/2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 mx-auto mt-6 bg-white border border-neutral-300 rounded-xl p-1.5 focus-within:border-neutral-900 transition-colors"
      >
        <input
          className="flex-1 outline-none px-3 py-2 text-sm bg-transparent"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address"
          required
        />
        <button
          type="submit"
          disabled={submitting}
          className="bg-neutral-900 text-white text-xs font-semibold tracking-wider px-7 py-3 rounded-lg hover:bg-neutral-800 disabled:opacity-60 transition-colors"
        >
          {submitting ? 'SAVING...' : 'SUBSCRIBE'}
        </button>
      </form>
    </section>
  );
};

export default NewsLetter;
