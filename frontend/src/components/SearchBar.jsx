import React, { useContext, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);
  const [visible, setVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setVisible(location.pathname.includes('collection'));
  }, [location.pathname, showSearch]);

  if (!showSearch || !visible) return null;

  return (
    <div className="border-b border-neutral-200 bg-neutral-50 py-4 px-2 text-center">
      <div className="inline-flex items-center justify-center border border-neutral-300 bg-white px-4 py-2 rounded-full w-full sm:w-2/3 md:w-1/2 focus-within:border-neutral-900 transition-colors">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 outline-none bg-transparent text-sm"
          type="text"
          placeholder="Search laptops, mice, keyboards..."
          autoFocus
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch('')}
            className="text-xs text-neutral-400 hover:text-neutral-700 mr-2"
          >
            Clear
          </button>
        )}
        <img src={assets.search_icon} className="w-4 opacity-70" alt="" />
      </div>
      <button
        type="button"
        onClick={() => setShowSearch(false)}
        aria-label="Close search bar"
        className="ml-3 p-1.5 hover:bg-neutral-200 rounded-full transition-colors align-middle"
      >
        <img src={assets.cross_icon} className="w-3" alt="" />
      </button>
    </div>
  );
};

export default SearchBar;
