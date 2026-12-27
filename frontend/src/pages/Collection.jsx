import React, { useContext, useMemo, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';

const CATEGORIES = ['Laptop', 'Mouse', 'Keyboard'];
const SUB_CATEGORIES = ['Gaming', 'Professional', 'Premium'];

const Collection = () => {
  const { products, search, setSearch, showSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState('relevant');

  const toggleCategory = (value) => {
    setCategory((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const toggleSubCategory = (value) => {
    setSubCategory((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const clearFilters = () => {
    setCategory([]);
    setSubCategory([]);
    setSearch('');
    setSortType('relevant');
  };

  const filteredProducts = useMemo(() => {
    let list = products.slice();

    if (showSearch && search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
      );
    }

    if (category.length > 0) {
      list = list.filter((item) => category.includes(item.category));
    }

    if (subCategory.length > 0) {
      list = list.filter((item) => subCategory.includes(item.subCategory));
    }

    if (sortType === 'low-high') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortType === 'high-low') {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [products, search, showSearch, category, subCategory, sortType]);

  const hasActiveFilters = category.length > 0 || subCategory.length > 0 || Boolean(search.trim());

  return (
    <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 pt-8">
      {/* Filters sidebar */}
      <aside className="sm:w-60 flex-shrink-0">
        <button
          type="button"
          onClick={() => setShowFilter(!showFilter)}
          className="my-2 text-lg font-display font-semibold flex items-center gap-2 sm:cursor-default"
        >
          FILTERS
          <img
            className={`h-3 sm:hidden transition-transform ${showFilter ? 'rotate-90' : '-rotate-90'}`}
            src={assets.back_icon}
            alt=""
          />
        </button>

        <div className={`${showFilter ? 'block' : 'hidden'} sm:block space-y-5 mt-4`}>
          <div className="border border-neutral-200 rounded-xl p-4 bg-white">
            <p className="mb-3 text-xs font-bold tracking-wider text-neutral-900 uppercase">Categories</p>
            <div className="flex flex-col gap-2.5 text-sm text-neutral-700">
              {CATEGORIES.map((cat) => (
                <label key={cat} className="flex items-center gap-2.5 cursor-pointer select-none hover:text-black">
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-neutral-900 rounded"
                    value={cat}
                    checked={category.includes(cat)}
                    onChange={() => toggleCategory(cat)}
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="border border-neutral-200 rounded-xl p-4 bg-white">
            <p className="mb-3 text-xs font-bold tracking-wider text-neutral-900 uppercase">Type</p>
            <div className="flex flex-col gap-2.5 text-sm text-neutral-700">
              {SUB_CATEGORIES.map((sub) => (
                <label key={sub} className="flex items-center gap-2.5 cursor-pointer select-none hover:text-black">
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-neutral-900 rounded"
                    value={sub}
                    checked={subCategory.includes(sub)}
                    onChange={() => toggleSubCategory(sub)}
                  />
                  <span>{sub}</span>
                </label>
              ))}
            </div>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="w-full text-xs font-semibold text-neutral-600 border border-neutral-300 rounded-lg py-2 hover:bg-neutral-100 transition-colors"
            >
              Clear All Filters
            </button>
          )}
        </div>
      </aside>

      {/* Product grid */}
      <div className="flex-1">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <div className="text-2xl sm:text-3xl">
              <Title text1="ALL" text2="COLLECTIONS" />
            </div>
            <p className="text-xs text-neutral-500">
              Showing {filteredProducts.length} of {products.length} products
            </p>
          </div>
          <select
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
            aria-label="Sort products"
            className="border border-neutral-300 bg-white rounded-lg text-sm px-3 py-2 outline-none focus:border-neutral-900 self-start sm:self-auto"
          >
            <option value="relevant">Sort by: Relevant</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="border border-dashed border-neutral-300 rounded-2xl py-16 px-4 text-center">
            <p className="text-lg font-semibold text-neutral-800">No matching products found</p>
            <p className="text-sm text-neutral-500 mt-1">Try adjusting your filters or search keyword.</p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 bg-neutral-900 text-white text-xs font-semibold px-5 py-2.5 rounded-lg hover:bg-neutral-800 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
            {filteredProducts.map((item) => (
              <ProductItem
                key={item._id}
                id={item._id}
                name={item.name}
                price={item.price}
                image={item.image}
                category={item.category}
                subCategory={item.subCategory}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Collection;
