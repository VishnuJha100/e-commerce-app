import React, { useContext } from 'react';
import { ShopContext, formatPrice } from '../context/ShopContext';
import Title from './Title';

const CartTotal = () => {
  const { currency, getCartAmount, getDeliveryFee, freeDeliveryThreshold } = useContext(ShopContext);
  const subtotal = getCartAmount();
  const shipping = getDeliveryFee();
  const total = subtotal + shipping;
  const remainingForFree = Math.max(0, freeDeliveryThreshold - subtotal);

  return (
    <div className="w-full">
      <div className="text-2xl mb-2">
        <Title text1="CART" text2="TOTALS" />
      </div>

      <div className="flex flex-col gap-3 mt-3 text-sm bg-neutral-50 border border-neutral-200 rounded-xl p-5">
        <div className="flex justify-between text-neutral-600">
          <p>Subtotal</p>
          <p className="font-medium text-neutral-900">{formatPrice(subtotal, currency)}</p>
        </div>
        <hr className="border-neutral-200" />
        <div className="flex justify-between text-neutral-600">
          <p>Shipping Fee</p>
          <p className={`font-medium ${shipping === 0 && subtotal > 0 ? 'text-emerald-600' : 'text-neutral-900'}`}>
            {subtotal === 0 ? formatPrice(0, currency) : shipping === 0 ? 'Free' : formatPrice(shipping, currency)}
          </p>
        </div>
        {subtotal > 0 && remainingForFree > 0 && (
          <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
            Add {formatPrice(remainingForFree, currency)} more to unlock free delivery.
          </p>
        )}
        {subtotal >= freeDeliveryThreshold && (
          <p className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
            You unlocked free shipping on this order!
          </p>
        )}
        <hr className="border-neutral-200" />
        <div className="flex justify-between text-base">
          <b>Total</b>
          <b>{formatPrice(total, currency)}</b>
        </div>
      </div>
    </div>
  );
};

export default CartTotal;
