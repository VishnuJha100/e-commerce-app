import React, { useContext, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext, formatPrice } from '../context/ShopContext';
import Title from '../components/Title';
import { assets } from '../assets/assets';
import CartTotal from '../components/CartTotal';

const Cart = () => {
  const { products, currency, cartItems, updateQuantity, navigate } = useContext(ShopContext);

  const cartData = useMemo(() => {
    const items = [];
    for (const [itemId, quantity] of Object.entries(cartItems)) {
      if (quantity > 0) {
        const productData = products.find((p) => p._id === itemId);
        if (productData) {
          items.push({ ...productData, quantity });
        }
      }
    }
    return items;
  }, [cartItems, products]);

  return (
    <div className="pt-10">
      <div className="text-2xl sm:text-3xl mb-6">
        <Title text1="YOUR" text2="CART" />
      </div>

      {cartData.length === 0 ? (
        <div className="border border-dashed border-neutral-300 rounded-2xl py-20 px-4 text-center bg-neutral-50">
          <p className="text-xl font-display font-bold text-neutral-900">Your cart is empty</p>
          <p className="text-sm text-neutral-500 mt-2">Browse our laptops, keyboards, and mice to add items.</p>
          <Link
            to="/collection"
            className="inline-block mt-6 bg-neutral-900 text-white text-sm font-semibold px-6 py-3 rounded-lg hover:bg-neutral-800 transition-colors"
          >
            Explore Collection
          </Link>
        </div>
      ) : (
        <>
          <div className="border border-neutral-200 rounded-2xl overflow-hidden bg-white">
            {cartData.map((item) => (
              <div
                key={item._id}
                className="p-4 sm:p-5 border-b border-neutral-100 last:border-none text-neutral-700 grid grid-cols-1 sm:grid-cols-[3fr_1fr_auto] items-center gap-4"
              >
                <div className="flex items-center gap-4">
                  <Link
                    to={`/product/${item._id}`}
                    className="w-20 h-20 flex-shrink-0 bg-neutral-50 border border-neutral-200 rounded-xl p-2 flex items-center justify-center"
                  >
                    <img src={item.image[0]} className="max-h-full max-w-full object-contain" alt={item.name} />
                  </Link>
                  <div>
                    <Link to={`/product/${item._id}`} className="text-sm sm:text-base font-semibold text-neutral-900 hover:underline">
                      {item.name}
                    </Link>
                    <p className="text-xs text-neutral-400 mt-0.5">{item.category} · {item.subCategory}</p>
                    <p className="text-sm font-bold text-neutral-900 mt-1.5">{formatPrice(item.price, currency)}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-center gap-3">
                  <div className="inline-flex items-center border border-neutral-300 rounded-lg overflow-hidden">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                      className="px-3 py-1.5 text-sm font-bold hover:bg-neutral-100"
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      −
                    </button>
                    <span className="px-3 py-1.5 text-sm font-semibold min-w-[36px] text-center">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      className="px-3 py-1.5 text-sm font-bold hover:bg-neutral-100"
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-5">
                  <p className="text-sm font-bold text-neutral-900 min-w-[90px] sm:text-right">
                    {formatPrice(item.price * item.quantity, currency)}
                  </p>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item._id, 0)}
                    aria-label={`Remove ${item.name} from cart`}
                    className="p-2 rounded-lg hover:bg-red-50 transition-colors"
                  >
                    <img className="w-4 h-4 opacity-70" src={assets.bin_icon} alt="" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end mt-10">
            <div className="w-full sm:w-[440px]">
              <CartTotal />
              <div className="w-full text-end mt-5">
                <button
                  type="button"
                  onClick={() => navigate('/place-order')}
                  className="w-full sm:w-auto bg-neutral-900 text-white text-sm font-semibold px-8 py-3.5 rounded-lg hover:bg-neutral-800 transition-colors"
                >
                  PROCEED TO CHECKOUT
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
