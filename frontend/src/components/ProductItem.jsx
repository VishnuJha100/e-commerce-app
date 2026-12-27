import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext, formatPrice } from '../context/ShopContext';

const ProductItem = ({ id, image, name, price, category, subCategory }) => {
  const { currency, addToCart } = useContext(ShopContext);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(id);
  };

  return (
    <Link
      className="group flex flex-col bg-white border border-neutral-200 rounded-xl overflow-hidden hover:border-neutral-400 hover:shadow-md transition-all duration-200"
      to={`/product/${id}`}
    >
      <div className="relative aspect-[4/3] bg-neutral-50 overflow-hidden p-4 flex items-center justify-center">
        <img
          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
          src={image[0]}
          alt={name}
          loading="lazy"
        />
        <button
          type="button"
          onClick={handleQuickAdd}
          aria-label={`Quick add ${name} to cart`}
          className="opacity-0 group-hover:opacity-100 focus:opacity-100 absolute bottom-2.5 right-2.5 bg-neutral-900 text-white text-[11px] font-semibold px-3 py-1.5 rounded-full hover:bg-neutral-700 transition-all shadow-sm"
        >
          + Add
        </button>
      </div>
      <div className="p-3.5 flex flex-col flex-1 justify-between gap-2">
        <div>
          {(category || subCategory) && (
            <p className="text-[11px] font-medium uppercase tracking-wider text-neutral-400 mb-0.5">
              {[category, subCategory].filter(Boolean).join(' · ')}
            </p>
          )}
          <p className="text-sm font-semibold text-neutral-800 line-clamp-2 leading-snug">{name}</p>
        </div>
        <p className="text-sm font-bold text-neutral-900">{formatPrice(price, currency)}</p>
      </div>
    </Link>
  );
};

export default ProductItem;
