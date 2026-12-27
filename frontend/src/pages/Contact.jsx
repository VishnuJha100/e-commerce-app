import React, { useState } from 'react';
import { toast } from 'react-toastify';
import Title from '../components/Title';
import NewsLetter from '../components/NewsLetter';
import { assets } from '../assets/assets';
import { apiRequest } from '../lib/api';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const data = await apiRequest('/api/contact', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      toast.success(data.message);
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      toast.error(err.message || 'Could not send message.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-8">
      <div className="text-2xl sm:text-3xl text-center">
        <Title text1="CONTACT" text2="US" />
      </div>

      <div className="my-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        <div className="space-y-6">
          <img
            className="w-full max-h-[300px] object-cover rounded-2xl border border-neutral-200"
            src={assets.contact}
            alt="TechBox studio workspace"
          />
          <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-6 space-y-3 text-sm text-neutral-600">
            <p className="font-display font-bold text-lg text-neutral-900">TechBox HQ</p>
            <p>24 MG Road, Indiranagar<br />Bengaluru, Karnataka 560038, India</p>
            <p>
              Phone: <strong className="text-neutral-900">+91-80-4567-8910</strong><br />
              Email: <strong className="text-neutral-900">support@techbox.store</strong>
            </p>
            <p className="text-xs text-neutral-400">Support hours: Mon – Sat, 9:00 AM – 8:00 PM IST</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8 space-y-4">
          <h2 className="font-display font-bold text-xl text-neutral-900">Send us a message</h2>
          <p className="text-sm text-neutral-500">Need help picking a laptop or tracking an order? Drop us a note.</p>

          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            placeholder="Your name"
            className="w-full border border-neutral-300 rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-neutral-900"
            required
          />
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            placeholder="Your email address"
            className="w-full border border-neutral-300 rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-neutral-900"
            required
          />
          <textarea
            rows={5}
            value={form.message}
            onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
            placeholder="How can we help you?"
            className="w-full border border-neutral-300 rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-neutral-900"
            required
            minLength={10}
          />
          <button
            type="submit"
            disabled={submitting}
            className="bg-neutral-900 text-white text-sm font-semibold px-7 py-3 rounded-lg hover:bg-neutral-800 disabled:opacity-60 transition-colors"
          >
            {submitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>

      <NewsLetter />
    </div>
  );
};

export default Contact;
