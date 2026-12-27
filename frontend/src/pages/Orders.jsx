import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext, formatPrice } from '../context/ShopContext';
import { resolveProductImages } from '../assets/assets';
import Title from '../components/Title';
import { apiRequest } from '../lib/api';

const ORDER_STEPS = ['Order Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'];

const Orders = () => {
  const { currency, token, authLoading } = useContext(ShopContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [trackingOrder, setTrackingOrder] = useState(null);

  useEffect(() => {
    if (authLoading) return;
    if (!token) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError('');

    apiRequest('/api/orders')
      .then((data) => {
        if (!cancelled) setOrders(Array.isArray(data.orders) ? data.orders : []);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [token, authLoading]);

  if (!authLoading && !token) {
    return (
      <div className="py-24 text-center">
        <h2 className="text-2xl font-display font-bold">Sign in to view your orders</h2>
        <p className="text-sm text-neutral-500 mt-2">Track active shipments and view past purchases.</p>
        <Link to="/login" className="inline-block mt-6 bg-neutral-900 text-white text-sm font-semibold px-6 py-3 rounded-lg">
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-10">
      <div className="text-2xl sm:text-3xl mb-6">
        <Title text1="MY" text2="ORDERS" />
      </div>

      {error && (
        <div className="mb-6 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-neutral-500 py-12 text-center text-sm">Loading your orders...</p>
      ) : orders.length === 0 ? (
        <div className="border border-dashed border-neutral-300 rounded-2xl py-20 px-4 text-center bg-neutral-50">
          <p className="text-xl font-display font-bold text-neutral-900">No orders yet</p>
          <p className="text-sm text-neutral-500 mt-2">When you place an order, it will appear right here.</p>
          <Link to="/collection" className="inline-block mt-6 bg-neutral-900 text-white text-sm font-semibold px-6 py-3 rounded-lg">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <article key={order.id} className="border border-neutral-200 rounded-2xl bg-white overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 bg-neutral-50 border-b border-neutral-200 text-xs">
                <div className="flex flex-wrap items-center gap-4 text-neutral-600">
                  <span>Order <strong className="text-neutral-900">{order.id}</strong></span>
                  <span>{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                  <span className="uppercase">{order.paymentMethod}</span>
                  <span className="px-2 py-0.5 rounded-full bg-white border border-neutral-200 text-neutral-700 font-medium">
                    {order.paymentStatus}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    {order.status}
                  </span>
                  <button
                    type="button"
                    onClick={() => setTrackingOrder(order)}
                    className="border border-neutral-300 bg-white px-3 py-1 rounded-md font-semibold text-neutral-800 hover:bg-neutral-100"
                  >
                    Track Order
                  </button>
                </div>
              </div>

              <div className="p-5 space-y-3">
                {order.items.map((item, idx) => {
                  const thumb = resolveProductImages(item.imageKeys)[0];
                  return (
                    <div key={`${order.id}-${item.productId}-${idx}`} className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <img src={thumb} alt={item.name} className="w-14 h-14 object-contain bg-neutral-50 border border-neutral-200 rounded-lg p-1.5" />
                        <div>
                          <Link to={`/product/${item.productId}`} className="text-sm font-semibold text-neutral-900 hover:underline">
                            {item.name}
                          </Link>
                          <p className="text-xs text-neutral-500 mt-0.5">
                            Qty: {item.quantity} × {formatPrice(item.price, currency)}
                          </p>
                        </div>
                      </div>
                      <p className="text-sm font-semibold text-neutral-900">
                        {formatPrice(item.price * item.quantity, currency)}
                      </p>
                    </div>
                  );
                })}
                <div className="border-t border-neutral-100 pt-3 flex justify-between text-sm">
                  <span className="text-neutral-500">
                    Delivering to {order.address?.city}, {order.address?.state}
                  </span>
                  <span className="font-bold text-neutral-900">Total: {formatPrice(order.totalAmount, currency)}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Tracking modal */}
      {trackingOrder && (
        <div
          className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4"
          onClick={() => setTrackingOrder(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-display font-bold text-lg">Track Order {trackingOrder.id}</h3>
                <p className="text-xs text-neutral-500">{trackingOrder.status} · {trackingOrder.paymentStatus}</p>
              </div>
              <button
                type="button"
                onClick={() => setTrackingOrder(null)}
                className="text-neutral-400 hover:text-neutral-800 text-lg leading-none px-2"
                aria-label="Close tracking dialog"
              >
                ×
              </button>
            </div>

            <ol className="space-y-3 my-4">
              {ORDER_STEPS.map((step, index) => {
                const currentIdx = Math.max(0, ORDER_STEPS.indexOf(trackingOrder.status));
                const done = index <= currentIdx;
                return (
                  <li key={step} className="flex items-center gap-3 text-sm">
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        done ? 'bg-emerald-600 text-white' : 'bg-neutral-100 text-neutral-400 border border-neutral-200'
                      }`}
                    >
                      {done ? '✓' : index + 1}
                    </span>
                    <span className={done ? 'font-semibold text-neutral-900' : 'text-neutral-400'}>{step}</span>
                  </li>
                );
              })}
            </ol>

            <button
              type="button"
              onClick={() => setTrackingOrder(null)}
              className="w-full mt-2 bg-neutral-900 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-neutral-800"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;
