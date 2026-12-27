import React, { useContext, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { assets } from '../assets/assets';
import { ShopContext } from '../context/ShopContext';

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const location = useLocation();
  const { getCartCount, setShowSearch, user, logout, navigate } = useContext(ShopContext);

  const cartCount = getCartCount();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleSearchClick = () => {
    setShowSearch(true);
    navigate('/collection');
  };

  return (
    <header className="flex items-center justify-between py-5 font-medium border-b border-neutral-100">
      <Link to="/" aria-label="TechBox Home">
        <img src={assets.logo} className="w-32 sm:w-36 object-contain" alt="TechBox" />
      </Link>

      <nav className="hidden sm:flex gap-6 text-sm text-neutral-700" aria-label="Primary navigation">
        {[
          { to: '/', label: 'HOME' },
          { to: '/collection', label: 'COLLECTION' },
          { to: '/about', label: 'ABOUT' },
          { to: '/contact', label: 'CONTACT' },
        ].map((item) => (
          <NavLink key={item.to} to={item.to} className="flex flex-col items-center gap-1 hover:text-black transition-colors">
            <p className="tracking-wide text-xs font-semibold">{item.label}</p>
            <hr className="w-2/4 border-none h-[2px] bg-neutral-900 hidden rounded-full" />
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center gap-5">
        <button type="button" onClick={handleSearchClick} aria-label="Search products" className="hover:opacity-70 transition-opacity">
          <img src={assets.search_icon} className="w-5" alt="" />
        </button>

        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => (user ? setMenuOpen((prev) => !prev) : navigate('/login'))}
            aria-label={user ? 'Account menu' : 'Sign in'}
            aria-expanded={user ? menuOpen : undefined}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            {user ? (
              <span className="w-7 h-7 rounded-full bg-neutral-900 text-white text-xs font-semibold grid place-items-center uppercase">
                {user.name.charAt(0)}
              </span>
            ) : (
              <img src={assets.profile_icon} className="w-5" alt="" />
            )}
          </button>

          {user && menuOpen && (
            <div className="absolute right-0 mt-2.5 z-40">
              <div className="flex flex-col gap-1 w-48 py-2.5 px-2 bg-white border border-neutral-200 shadow-lg text-neutral-600 rounded-xl text-sm">
                <div className="px-3 py-1.5 border-b border-neutral-100 mb-1">
                  <p className="font-semibold text-neutral-900 truncate">{user.name}</p>
                  <p className="text-xs text-neutral-400 truncate">{user.email}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    navigate('/orders');
                  }}
                  className="text-left px-3 py-1.5 rounded-lg hover:bg-neutral-100 hover:text-black transition-colors"
                >
                  My Orders
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    logout();
                  }}
                  className="text-left px-3 py-1.5 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors"
                >
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>

        <Link to="/cart" className="relative hover:opacity-80 transition-opacity" aria-label={`Shopping cart with ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}>
          <img src={assets.shopping_cart_icon} className="w-5 min-w-5" alt="" />
          <span className="absolute -right-2 -bottom-2 min-w-[18px] h-[18px] px-1 flex items-center justify-center bg-neutral-900 text-white rounded-full text-[10px] font-semibold">
            {cartCount}
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setVisible(true)}
          aria-label="Open menu"
          className="sm:hidden"
        >
          <img src={assets.menu_icon} className="w-5" alt="" />
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 bg-white transition-transform duration-300 sm:hidden ${
          visible ? 'translate-x-0' : 'translate-x-full pointer-events-none'
        }`}
      >
        <div className="flex flex-col text-neutral-700 h-full">
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="flex items-center gap-3 p-5 border-b border-neutral-200 text-left font-medium"
          >
            <img src={assets.back_icon} className="h-4" alt="" />
            <span>Close Menu</span>
          </button>
          <NavLink onClick={() => setVisible(false)} className="py-3.5 px-6 border-b border-neutral-100" to="/">
            Home
          </NavLink>
          <NavLink onClick={() => setVisible(false)} className="py-3.5 px-6 border-b border-neutral-100" to="/collection">
            Collection
          </NavLink>
          <NavLink onClick={() => setVisible(false)} className="py-3.5 px-6 border-b border-neutral-100" to="/about">
            About
          </NavLink>
          <NavLink onClick={() => setVisible(false)} className="py-3.5 px-6 border-b border-neutral-100" to="/contact">
            Contact
          </NavLink>
          {user ? (
            <>
              <NavLink onClick={() => setVisible(false)} className="py-3.5 px-6 border-b border-neutral-100" to="/orders">
                My Orders
              </NavLink>
              <button
                type="button"
                onClick={() => {
                  setVisible(false);
                  logout();
                }}
                className="py-3.5 px-6 text-left text-red-600 border-b border-neutral-100"
              >
                Logout ({user.name})
              </button>
            </>
          ) : (
            <NavLink onClick={() => setVisible(false)} className="py-3.5 px-6 border-b border-neutral-100" to="/login">
              Sign In / Create Account
            </NavLink>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
