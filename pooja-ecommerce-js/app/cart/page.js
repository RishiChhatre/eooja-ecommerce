'use client';

import { useCart } from '../../lib/store';
import Link from 'next/link';
import { Trash2, ShoppingBag, ArrowLeft, Plus, Minus, Tag } from 'lucide-react';
import { useState } from 'react';

export default function CartPage() {
  const { state, dispatch, totalItems, totalPrice } = useCart();
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  const shipping = totalPrice >= 999 ? 0 : 79;
  const discount = couponApplied ? Math.round(totalPrice * 0.1) : 0;
  const finalTotal = totalPrice + shipping - discount;

  const applyCoupon = () => {
    if (coupon.toUpperCase() === 'POOJA10') setCouponApplied(true);
  };

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-amber-50/30 px-6">
        <div className="text-8xl mb-6">🛒</div>
        <h2 className="font-display text-3xl text-maroon-900 mb-3">Your cart is empty</h2>
        <p className="text-stone-500 font-sans mb-8 text-center">
          Add some divine puja products to your cart!
        </p>
        <Link
          href="/products"
          className="px-8 py-4 bg-maroon-800 text-white font-sans font-semibold rounded-full hover:bg-maroon-700 transition-colors flex items-center gap-2"
        >
          <ShoppingBag size={18} />
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-50/30 py-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/products" className="flex items-center gap-1 text-amber-700 font-sans text-sm hover:text-maroon-700">
            <ArrowLeft size={16} /> Continue Shopping
          </Link>
          <h1 className="font-display text-4xl text-maroon-900">Shopping Cart</h1>
          <span className="bg-maroon-100 text-maroon-700 font-sans text-sm font-bold px-3 py-1 rounded-full">
            {totalItems} items
          </span>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {state.items.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl p-5 flex gap-5 shadow-sm border border-amber-100">
                <img src={item.image} alt={item.name} className="w-24 h-24 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-amber-600 font-sans uppercase tracking-wider mb-1">{item.category}</p>
                  <h3 className="font-serif font-bold text-maroon-900 text-lg leading-snug">{item.name}</h3>
                  <p className="font-sans text-xl font-bold text-maroon-800 mt-2">₹{item.price.toLocaleString()}</p>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <button onClick={() => dispatch({ type: 'REMOVE_ITEM', id: item.id })} className="text-stone-400 hover:text-red-500 transition-colors">
                    <Trash2 size={18} />
                  </button>
                  <div className="flex items-center border border-amber-200 rounded-full overflow-hidden">
                    <button onClick={() => dispatch({ type: 'UPDATE_QTY', id: item.id, quantity: item.quantity - 1 })} className="px-3 py-1.5 hover:bg-amber-50">
                      <Minus size={14} className="text-maroon-800" />
                    </button>
                    <span className="px-3 font-sans font-semibold text-maroon-900">{item.quantity}</span>
                    <button onClick={() => dispatch({ type: 'UPDATE_QTY', id: item.id, quantity: item.quantity + 1 })} className="px-3 py-1.5 hover:bg-amber-50">
                      <Plus size={14} className="text-maroon-800" />
                    </button>
                  </div>
                  <p className="font-sans font-bold text-stone-700">
                    ₹{(item.price * item.quantity).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}

            <button onClick={() => dispatch({ type: 'CLEAR_CART' })} className="text-sm text-red-500 font-sans hover:text-red-700 flex items-center gap-1">
              <Trash2 size={14} /> Clear Cart
            </button>
          </div>

          {/* Summary */}
          <div className="space-y-4">
            {/* Coupon */}
            <div className="bg-white rounded-2xl p-5 border border-amber-100 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <Tag size={16} className="text-amber-600" />
                <h3 className="font-serif font-bold text-maroon-900">Apply Coupon</h3>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Enter code (POOJA10)"
                  className="flex-1 px-3 py-2 border border-amber-200 rounded-xl text-sm font-sans focus:outline-none focus:border-amber-500"
                />
                <button onClick={applyCoupon} className="px-4 py-2 bg-maroon-800 text-white rounded-xl text-sm font-sans font-semibold hover:bg-maroon-700 transition-colors">
                  Apply
                </button>
              </div>
              {couponApplied && (
                <p className="text-green-600 text-xs font-sans mt-2 font-medium">✓ 10% discount applied!</p>
              )}
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-2xl p-6 border border-amber-100 shadow-sm">
              <h3 className="font-serif font-bold text-maroon-900 text-xl mb-5">Order Summary</h3>
              <div className="space-y-3 font-sans text-sm pb-4 border-b border-amber-100">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal ({totalItems} items)</span>
                  <span>₹{totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>
                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Coupon Discount</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
              </div>
              <div className="flex justify-between font-bold text-lg text-maroon-900 mt-4 mb-6">
                <span>Total</span>
                <span>₹{finalTotal.toLocaleString()}</span>
              </div>
              <Link href="/checkout" className="block w-full py-4 bg-maroon-800 hover:bg-maroon-700 text-white font-sans font-bold rounded-xl transition-colors shadow-md text-center">
                Proceed to Checkout
              </Link>
              <p className="text-center text-xs text-stone-400 font-sans mt-3">
                🔒 Secure checkout · All payments encrypted
              </p>
            </div>

            <div className="bg-white rounded-2xl p-4 border border-amber-100 shadow-sm text-center">
              <p className="text-xs text-stone-500 font-sans mb-2">We Accept</p>
              <div className="flex justify-center gap-3 text-xs font-bold text-stone-600 flex-wrap">
                {['UPI', 'Visa', 'Mastercard', 'COD', 'NetBanking'].map((m) => (
                  <span key={m} className="bg-amber-50 border border-amber-200 px-2 py-1 rounded-md">{m}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
