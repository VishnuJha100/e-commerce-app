import React, { useContext, useState } from 'react';
import { toast } from 'react-toastify';
import Title from '../components/Title';
import CartTotal from '../components/CartTotal';
import { assets } from '../assets/assets';
import { ShopContext } from '../context/ShopContext';
import { apiRequest } from '../lib/api';

const PlaceOrder = () => {
  const { user, token, cartItems, setCartItems, getCartCount, fetchProducts, navigate } = useContext(ShopContext);
  const [method, setMethod] = useState('cod');
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ').slice(1).join(' ') || '',
    email: user?.email || '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'India',
    phone: '',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (getCartCount() === 0) {
      toast.error('Your cart is empty.');
      navigate('/collection');
      return;
    }

    if (!token) {
      toast.info('Please sign in to place your order.');
      navigate('/login');
      return;
    }

    setSubmitting(true);
    try {
      const items = Object.entries(cartItems)
        .filter(([, qty]) => qty > 0)
        .map(([productId, quantity]) => ({ productId, quantity }));

      const data = await apiRequest('/api/orders', {
        method: 'POST',
        body: JSON.stringify({
          address: formData,
          paymentMethod: method,
          items,
        }),
      });

      setCartItems({});
      await fetchProducts();
      toast.success(`Order ${data.order.id} placed successfully!`);
      navigate('/orders');
    } catch (err) {
      toast.error(err.message || 'Unable to place order.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col lg:flex-row justify-between gap-10 pt-8 min-h-[70vh]"
    >
      {/* Delivery address */}
      <div className="flex flex-col gap-3.5 w-full lg:max-w-[500px]">
        <div className="text-xl sm:text-2xl mb-1">
          <Title text1="DELIVERY" text2="INFORMATION" />
        </div>
        {!token && (
          <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs rounded-lg p-3">
            You will be asked to sign in before finalizing your order. Your cart items will be saved automatically.
          </div>
        )}
        <div className="flex gap-3">
          <input
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className="border border-neutral-300 rounded-lg py-2.5 px-3.5 w-full text-sm outline-none focus:border-neutral-900"
            placeholder="First name"
            type="text"
            required
          />
          <input
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className="border border-neutral-300 rounded-lg py-2.5 px-3.5 w-full text-sm outline-none focus:border-neutral-900"
            placeholder="Last name"
            type="text"
            required
          />
        </div>
        <input
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="border border-neutral-300 rounded-lg py-2.5 px-3.5 w-full text-sm outline-none focus:border-neutral-900"
          placeholder="Email address"
          type="email"
          required
        />
        <input
          name="street"
          value={formData.street}
          onChange={handleChange}
          className="border border-neutral-300 rounded-lg py-2.5 px-3.5 w-full text-sm outline-none focus:border-neutral-900"
          placeholder="Street address"
          type="text"
          required
        />
        <div className="flex gap-3">
          <input
            name="city"
            value={formData.city}
            onChange={handleChange}
            className="border border-neutral-300 rounded-lg py-2.5 px-3.5 w-full text-sm outline-none focus:border-neutral-900"
            placeholder="City"
            type="text"
            required
          />
          <input
            name="state"
            value={formData.state}
            onChange={handleChange}
            className="border border-neutral-300 rounded-lg py-2.5 px-3.5 w-full text-sm outline-none focus:border-neutral-900"
            placeholder="State"
            type="text"
            required
          />
        </div>
        <div className="flex gap-3">
          <input
            name="zipCode"
            value={formData.zipCode}
            onChange={handleChange}
            className="border border-neutral-300 rounded-lg py-2.5 px-3.5 w-full text-sm outline-none focus:border-neutral-900"
            placeholder="PIN / Zip code"
            type="text"
            required
          />
          <input
            name="country"
            value={formData.country}
            onChange={handleChange}
            className="border border-neutral-300 rounded-lg py-2.5 px-3.5 w-full text-sm outline-none focus:border-neutral-900"
            placeholder="Country"
            type="text"
            required
          />
        </div>
        <input
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="border border-neutral-300 rounded-lg py-2.5 px-3.5 w-full text-sm outline-none focus:border-neutral-900"
          placeholder="Phone number"
          type="tel"
          required
        />
      </div>

      {/* Summary & Payment */}
      <div className="w-full lg:max-w-[440px]">
        <CartTotal />

        <div className="mt-8">
          <div className="text-lg">
            <Title text1="PAYMENT" text2="METHOD" />
          </div>
          <div className="flex flex-col gap-3 mt-2">
            {[
              { id: 'cod', label: 'Cash on Delivery', sub: 'Pay when your package arrives' },
              { id: 'razorpay', logo: assets.razorpay_logo, label: 'Razorpay (Demo)', sub: 'Simulated instant payment' },
              { id: 'stripe', logo: assets.stripe_logo, label: 'Stripe (Demo)', sub: 'Simulated card checkout' },
            ].map((option) => (
              <button
                type="button"
                key={option.id}
                onClick={() => setMethod(option.id)}
                className={`flex items-center gap-3.5 border rounded-xl p-3.5 text-left transition-colors ${
                  method === option.id ? 'border-neutral-900 bg-neutral-50' : 'border-neutral-200 hover:border-neutral-400'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                    method === option.id ? 'border-emerald-600' : 'border-neutral-300'
                  }`}
                >
                  {method === option.id && <span className="w-2 h-2 rounded-full bg-emerald-600" />}
                </span>
                {option.logo ? (
                  <img className="h-5 object-contain" src={option.logo} alt={option.label} />
                ) : (
                  <span className="text-sm font-bold text-neutral-900">{option.label}</span>
                )}
                <span className="ml-auto text-xs text-neutral-400">{option.sub}</span>
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full mt-7 bg-neutral-900 text-white py-3.5 rounded-lg text-sm font-semibold hover:bg-neutral-800 disabled:opacity-60 transition-colors"
          >
            {submitting ? 'PLACING ORDER...' : 'PLACE ORDER'}
          </button>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
