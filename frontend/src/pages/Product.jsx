import React, { useContext, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ShopContext, formatPrice } from '../context/ShopContext';
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';
import { apiRequest } from '../lib/api';

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart, user, replaceProduct, navigate } = useContext(ShopContext);

  const productData = products.find((item) => item._id === productId);
  const [image, setImage] = useState('');
  const [activeTab, setActiveTab] = useState('description');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    if (productData?.image?.length > 0) {
      setImage(productData.image[0]);
      setActiveTab('description');
    }
  }, [productId, productData?.image]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.info('Please sign in to submit a review.');
      navigate('/login');
      return;
    }
    if (reviewComment.trim().length < 4) {
      toast.error('Please write a brief review (at least 4 characters).');
      return;
    }
    setSubmittingReview(true);
    try {
      const data = await apiRequest(`/api/products/${productData._id}/reviews`, {
        method: 'POST',
        body: JSON.stringify({ rating: reviewRating, comment: reviewComment.trim() }),
      });
      replaceProduct(data.product);
      setReviewComment('');
      setReviewRating(5);
      toast.success('Thanks for your review!');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmittingReview(false);
    }
  };

  if (!productData) {
    return (
      <div className="py-24 text-center">
        <h2 className="text-2xl font-display font-bold">Product not found</h2>
        <p className="text-neutral-500 mt-2 text-sm">This item may have been removed or the link is invalid.</p>
        <Link to="/collection" className="inline-block mt-6 bg-neutral-900 text-white text-sm px-6 py-2.5 rounded-lg">
          Back to Collection
        </Link>
      </div>
    );
  }

  const reviews = Array.isArray(productData.reviews) ? productData.reviews : [];
  const specsEntries = Object.entries(productData.specs || {});
  const ratingValue = Math.round(productData.rating || 4.5);

  return (
    <div className="pt-8">
      <div className="flex gap-10 lg:gap-14 flex-col md:flex-row">
        {/* Image gallery */}
        <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
          <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-auto gap-2.5 sm:w-20 no-scrollbar">
            {productData.image.map((img, index) => (
              <button
                type="button"
                key={index}
                onClick={() => setImage(img)}
                className={`border rounded-lg p-1.5 bg-neutral-50 flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center transition-colors ${
                  image === img ? 'border-neutral-900 ring-1 ring-neutral-900' : 'border-neutral-200 hover:border-neutral-400'
                }`}
              >
                <img src={img} className="w-full h-full object-contain" alt={`${productData.name} view ${index + 1}`} />
              </button>
            ))}
          </div>

          <div className="flex-1 bg-neutral-50 border border-neutral-200 rounded-2xl p-6 sm:p-10 flex items-center justify-center min-h-[300px] sm:min-h-[420px]">
            <img src={image || productData.image[0]} className="max-h-[380px] max-w-full object-contain" alt={productData.name} />
          </div>
        </div>

        {/* Product info */}
        <div className="flex-1">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
            <span>{productData.category}</span>
            <span>·</span>
            <span>{productData.subCategory}</span>
            <span
              className={`ml-auto px-2.5 py-0.5 rounded-full text-[11px] font-semibold normal-case tracking-normal ${
                productData.stock > 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
              }`}
            >
              {productData.stock > 0 ? `${productData.stock} in stock` : 'Out of stock'}
            </span>
          </div>

          <h1 className="font-display font-bold text-2xl sm:text-3xl mt-2 text-neutral-900">{productData.name}</h1>

          <div className="flex items-center gap-1.5 mt-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <img
                key={star}
                src={assets.star_icon}
                alt=""
                className={`w-3.5 h-3.5 ${star <= ratingValue ? 'opacity-100' : 'opacity-25'}`}
              />
            ))}
            <span className="text-xs text-neutral-500 pl-1">
              {productData.rating || 4.5} ({reviews.length} review{reviews.length === 1 ? '' : 's'})
            </span>
          </div>

          <p className="mt-5 text-3xl font-bold text-neutral-900">{formatPrice(productData.price, currency)}</p>
          <p className="mt-4 text-sm text-neutral-600 leading-relaxed">{productData.description}</p>

          <div className="flex items-center gap-3 mt-7">
            <button
              type="button"
              disabled={productData.stock <= 0}
              onClick={() => addToCart(productData._id)}
              className="bg-neutral-900 text-white px-8 py-3.5 rounded-lg text-sm font-semibold hover:bg-neutral-800 active:scale-[0.99] disabled:opacity-40 transition-all"
            >
              {productData.stock > 0 ? 'ADD TO CART' : 'OUT OF STOCK'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/cart')}
              className="border border-neutral-300 text-neutral-800 px-5 py-3.5 rounded-lg text-sm font-semibold hover:bg-neutral-100 transition-colors"
            >
              View Cart
            </button>
          </div>

          <hr className="mt-8 border-neutral-200" />
          <ul className="text-sm text-neutral-500 mt-5 space-y-1.5">
            <li>• 100% genuine manufacturer-sealed product with warranty</li>
            <li>• Free shipping on orders above ₹5,000</li>
            <li>• Cash on delivery &amp; 7-day easy return available</li>
          </ul>
        </div>
      </div>

      {/* Tabs: Description / Specs / Reviews */}
      <div className="mt-16">
        <div className="flex border-b border-neutral-200 gap-1">
          {[
            { id: 'description', label: 'Description' },
            { id: 'specs', label: 'Specifications' },
            { id: 'reviews', label: `Reviews (${reviews.length})` },
          ].map((tab) => (
            <button
              type="button"
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 text-sm font-semibold border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-neutral-900 text-neutral-900'
                  : 'border-transparent text-neutral-500 hover:text-neutral-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="border border-t-0 border-neutral-200 rounded-b-xl p-6 bg-white text-sm text-neutral-600">
          {activeTab === 'description' && (
            <div className="space-y-3 leading-relaxed">
              <p>{productData.description}</p>
              <p>
                Every unit ships quality-checked directly from our fulfillment hub in Bengaluru with full brand warranty coverage and dedicated after-sales assistance from TechBox support.
              </p>
            </div>
          )}

          {activeTab === 'specs' && (
            specsEntries.length > 0 ? (
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {specsEntries.map(([label, val]) => (
                  <div key={label} className="flex justify-between gap-4 border-b border-neutral-100 pb-2.5">
                    <dt className="text-neutral-500 font-medium">{label}</dt>
                    <dd className="text-neutral-900 font-semibold text-right">{val}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p>Standard retail specifications included in the box.</p>
            )
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-6">
              <form onSubmit={handleReviewSubmit} className="bg-neutral-50 border border-neutral-200 rounded-xl p-4 space-y-3">
                <p className="font-semibold text-neutral-900">Write a Review</p>
                <div className="flex items-center gap-2">
                  <label htmlFor="review-rating" className="text-xs text-neutral-600">Rating:</label>
                  <select
                    id="review-rating"
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="border border-neutral-300 bg-white rounded-md px-2 py-1 text-xs"
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>{n} Star{n > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
                <textarea
                  rows={3}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder={user ? 'Share your experience with this product...' : 'Sign in to post a verified review.'}
                  className="w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-neutral-900 bg-white"
                />
                <button
                  type="submit"
                  disabled={submittingReview}
                  className="bg-neutral-900 text-white text-xs font-semibold px-5 py-2 rounded-lg hover:bg-neutral-800 disabled:opacity-60"
                >
                  {submittingReview ? 'Submitting...' : user ? 'Post Review' : 'Sign In to Review'}
                </button>
              </form>

              {reviews.length === 0 ? (
                <p className="text-neutral-500">No reviews yet. Be the first to share feedback!</p>
              ) : (
                <div className="space-y-4">
                  {reviews.map((rev) => (
                    <article key={rev.id} className="border-b border-neutral-100 pb-4 last:border-none">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-neutral-900">{rev.userName}</p>
                        <span className="text-xs text-neutral-400">
                          {new Date(rev.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </span>
                      </div>
                      <p className="text-amber-500 text-xs mt-0.5">{'★'.repeat(rev.rating)}{'☆'.repeat(5 - rev.rating)}</p>
                      <p className="text-neutral-600 mt-1.5">{rev.comment}</p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <RelatedProducts
        category={productData.category}
        subCategory={productData.subCategory}
        currentId={productData._id}
      />
    </div>
  );
};

export default Product;
