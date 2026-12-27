import React, { useContext, useState } from 'react';
import { toast } from 'react-toastify';
import { ShopContext } from '../context/ShopContext';
import { apiRequest } from '../lib/api';

const Login = () => {
  const [currentState, setCurrentState] = useState('Login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { loginSuccess, navigate } = useContext(ShopContext);

  const fillDemoAccount = () => {
    setCurrentState('Login');
    setEmail('demo@techbox.store');
    setPassword('demo1234');
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      const endpoint = currentState === 'Login' ? '/api/auth/login' : '/api/auth/register';
      const payload = currentState === 'Login' ? { email, password } : { name, email, password };
      const data = await apiRequest(endpoint, {
        method: 'POST',
        body: JSON.stringify(payload),
      });

      await loginSuccess(data.token, data.user, data.cart);
      toast.success(currentState === 'Login' ? `Welcome back, ${data.user.name}!` : `Account created! Welcome, ${data.user.name}.`);
      navigate('/');
    } catch (err) {
      toast.error(err.message || 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-12 flex items-center justify-center">
      <form
        onSubmit={onSubmitHandler}
        className="flex flex-col w-full max-w-md bg-white border border-neutral-200 rounded-2xl p-7 sm:p-8 shadow-sm gap-4 text-neutral-800"
      >
        <div className="text-center mb-2">
          <h1 className="font-display text-3xl font-bold text-neutral-900">
            {currentState === 'Login' ? 'Welcome back' : 'Create account'}
          </h1>
          <p className="text-sm text-neutral-500 mt-1">
            {currentState === 'Login'
              ? 'Sign in to access your synced cart and orders.'
              : 'Join TechBox for faster checkout and order tracking.'}
          </p>
        </div>

        {currentState === 'Sign Up' && (
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3.5 py-2.5 border border-neutral-300 rounded-lg text-sm outline-none focus:border-neutral-900"
            placeholder="Full name"
            required
          />
        )}

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-3.5 py-2.5 border border-neutral-300 rounded-lg text-sm outline-none focus:border-neutral-900"
          placeholder="Email address"
          required
        />

        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3.5 py-2.5 pr-16 border border-neutral-300 rounded-lg text-sm outline-none focus:border-neutral-900"
            placeholder="Password (min. 6 chars)"
            minLength={6}
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-neutral-500 hover:text-neutral-800"
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>

        <div className="flex justify-between items-center text-xs text-neutral-600">
          <button type="button" onClick={fillDemoAccount} className="text-amber-700 font-semibold hover:underline">
            Use Demo Account
          </button>
          {currentState === 'Login' ? (
            <button type="button" onClick={() => setCurrentState('Sign Up')} className="hover:text-black font-medium">
              Create Account →
            </button>
          ) : (
            <button type="button" onClick={() => setCurrentState('Login')} className="hover:text-black font-medium">
              Already have an account?
            </button>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-neutral-900 text-white font-semibold py-3 rounded-lg mt-2 hover:bg-neutral-800 disabled:opacity-60 transition-colors"
        >
          {submitting ? 'Please wait...' : currentState === 'Login' ? 'Sign In' : 'Sign Up'}
        </button>

        <p className="text-[11px] text-center text-neutral-400">
          Demo login: <code className="text-neutral-600">demo@techbox.store</code> / <code className="text-neutral-600">demo1234</code>
        </p>
      </form>
    </div>
  );
};

export default Login;
