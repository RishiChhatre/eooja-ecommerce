'use client';

import { useCart } from '../../lib/store';
import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle, ChevronRight, Lock } from 'lucide-react';

const steps = ['Delivery', 'Payment', 'Confirmation'];

export default function CheckoutPage() {
  const { state, totalPrice, dispatch } = useCart();
  const [step, setStep] = useState(0);
  const [address, setAddress] = useState({ name: '', phone: '', email: '', address: '', city: '', state: '', pincode: '' });
  const [payMethod, setPayMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [ordered, setOrdered] = useState(false);
  const [orderId] = useState(() => Math.floor(Math.random() * 90000 + 10000));

  const shipping = totalPrice >= 999 ? 0 : 79;
  const total = totalPrice + shipping;

  const placeOrder = () => {
    dispatch({ type: 'CLEAR_CART' });
    setOrdered(true);
  };

  if (ordered) {
    return (
      <div className="min-h-screen bg-amber-50/30 flex items-center justify-center px-6">
        <div className="bg-white rounded-3xl p-12 max-w-lg w-full text-center shadow-xl border border-amber-100">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={48} className="text-green-600" />
          </div>
          <h2 className="font-display text-4xl text-maroon-900 mb-3">Order Placed!</h2>
          <p className="text-stone-500 font-sans mb-2">Your order has been confirmed.</p>
          <p className="text-amber-700 font-sans font-semibold text-sm mb-6">Order ID: PMC-{orderId}</p>
          <p className="text-stone-500 font-sans text-sm mb-8">
            You will receive a confirmation SMS and email shortly. Estimated delivery: <strong>3–5 business days</strong>.
          </p>
          <Link href="/" className="inline-flex items-center gap-2 px-8 py-3 bg-maroon-800 text-white font-sans font-semibold rounded-full hover:bg-maroon-700 transition-colors">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-50/30 py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="font-display text-4xl text-maroon-900 mb-8">Checkout</h1>

        {/* Steps */}
        <div className="flex items-center gap-2 mb-10">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-sans font-semibold ${i === step ? 'bg-maroon-800 text-white' : i < step ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-stone-500'}`}>
                {i < step ? <CheckCircle size={14} /> : <span>{i + 1}</span>}
                {s}
              </div>
              {i < steps.length - 1 && <ChevronRight size={16} className="text-stone-300" />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main panel */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-amber-100">

            {/* Step 0 – Delivery */}
            {step === 0 && (
              <div>
                <h2 className="font-serif font-bold text-2xl text-maroon-900 mb-6">Delivery Address</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { label: 'Full Name', key: 'name', type: 'text', placeholder: 'Ramesh Kumar' },
                    { label: 'Phone Number', key: 'phone', type: 'tel', placeholder: '+91 XXXXX XXXXX' },
                    { label: 'Email Address', key: 'email', type: 'email', placeholder: 'you@email.com' },
                    { label: 'Pincode', key: 'pincode', type: 'text', placeholder: '444001' },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="block text-sm font-sans font-medium text-stone-700 mb-1.5">{field.label}</label>
                      <input
                        type={field.type}
                        placeholder={field.placeholder}
                        value={address[field.key]}
                        onChange={(e) => setAddress({ ...address, [field.key]: e.target.value })}
                        className="w-full px-4 py-3 border border-amber-200 rounded-xl font-sans text-sm focus:outline-none focus:border-maroon-400"
                      />
                    </div>
                  ))}
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-sans font-medium text-stone-700 mb-1.5">Street Address</label>
                    <input type="text" placeholder="House/Flat no., Street, Area" value={address.address} onChange={(e) => setAddress({ ...address, address: e.target.value })} className="w-full px-4 py-3 border border-amber-200 rounded-xl font-sans text-sm focus:outline-none focus:border-maroon-400" />
                  </div>
                  <div>
                    <label className="block text-sm font-sans font-medium text-stone-700 mb-1.5">City</label>
                    <input type="text" placeholder="Akola" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} className="w-full px-4 py-3 border border-amber-200 rounded-xl font-sans text-sm focus:outline-none focus:border-maroon-400" />
                  </div>
                  <div>
                    <label className="block text-sm font-sans font-medium text-stone-700 mb-1.5">State</label>
                    <select value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} className="w-full px-4 py-3 border border-amber-200 rounded-xl font-sans text-sm focus:outline-none">
                      <option value="">Select state</option>
                      {['Maharashtra', 'Gujarat', 'Rajasthan', 'Madhya Pradesh', 'Uttar Pradesh', 'Delhi', 'Karnataka', 'Tamil Nadu'].map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <button onClick={() => setStep(1)} className="mt-6 w-full py-4 bg-maroon-800 text-white font-sans font-bold rounded-xl hover:bg-maroon-700 transition-colors">
                  Continue to Payment →
                </button>
              </div>
            )}

            {/* Step 1 – Payment */}
            {step === 1 && (
              <div>
                <h2 className="font-serif font-bold text-2xl text-maroon-900 mb-6">Payment Method</h2>
                <div className="space-y-3 mb-6">
                  {[
                    { id: 'upi', label: 'UPI', sub: 'Pay via GPay, PhonePe, Paytm', emoji: '📱' },
                    { id: 'card', label: 'Credit / Debit Card', sub: 'Visa, Mastercard, RuPay', emoji: '💳' },
                    { id: 'netbanking', label: 'Net Banking', sub: 'All major banks supported', emoji: '🏦' },
                    { id: 'cod', label: 'Cash on Delivery', sub: 'Pay when your order arrives', emoji: '💵' },
                  ].map((method) => (
                    <label key={method.id} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${payMethod === method.id ? 'border-maroon-600 bg-maroon-50' : 'border-amber-200 bg-white hover:border-maroon-300'}`}>
                      <input type="radio" name="payment" value={method.id} checked={payMethod === method.id} onChange={() => setPayMethod(method.id)} className="accent-maroon-700" />
                      <span className="text-2xl">{method.emoji}</span>
                      <div>
                        <p className="font-sans font-semibold text-maroon-900 text-sm">{method.label}</p>
                        <p className="font-sans text-xs text-stone-500">{method.sub}</p>
                      </div>
                    </label>
                  ))}
                </div>
                {payMethod === 'upi' && (
                  <div className="mb-6">
                    <label className="block text-sm font-sans font-medium text-stone-700 mb-1.5">UPI ID</label>
                    <input type="text" placeholder="yourname@upi" value={upiId} onChange={(e) => setUpiId(e.target.value)} className="w-full px-4 py-3 border border-amber-200 rounded-xl font-sans text-sm focus:outline-none focus:border-maroon-400" />
                  </div>
                )}
                <div className="flex gap-3">
                  <button onClick={() => setStep(0)} className="flex-1 py-4 border-2 border-maroon-800 text-maroon-800 font-sans font-bold rounded-xl hover:bg-maroon-50 transition-colors">← Back</button>
                  <button onClick={() => setStep(2)} className="flex-[2] py-4 bg-maroon-800 text-white font-sans font-bold rounded-xl hover:bg-maroon-700 transition-colors">Review Order →</button>
                </div>
              </div>
            )}

            {/* Step 2 – Confirm */}
            {step === 2 && (
              <div>
                <h2 className="font-serif font-bold text-2xl text-maroon-900 mb-6">Review Your Order</h2>
                <div className="space-y-3 mb-6 max-h-64 overflow-y-auto pr-2">
                  {state.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 p-3 bg-amber-50 rounded-xl">
                      <img src={item.image} alt={item.name} className="w-14 h-14 rounded-lg object-cover shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="font-sans font-semibold text-maroon-900 text-sm line-clamp-1">{item.name}</p>
                        <p className="font-sans text-xs text-stone-500">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-sans font-bold text-maroon-800 text-sm">₹{(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-amber-50 rounded-xl p-4 mb-6 text-sm font-sans space-y-1">
                  <p className="text-stone-600">Payment: <strong className="text-maroon-800 uppercase">{payMethod}</strong></p>
                  <p className="text-stone-600">Deliver to: <strong className="text-maroon-800">{address.city || 'Akola'}, {address.state || 'Maharashtra'}</strong></p>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="flex-1 py-4 border-2 border-maroon-800 text-maroon-800 font-sans font-bold rounded-xl hover:bg-maroon-50 transition-colors">← Back</button>
                  <button onClick={placeOrder} className="flex-[2] py-4 bg-green-700 hover:bg-green-600 text-white font-sans font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
                    <Lock size={16} /> Place Order · ₹{total.toLocaleString()}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order summary sidebar */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100 h-fit sticky top-24">
            <h3 className="font-serif font-bold text-xl text-maroon-900 mb-4">Order Summary</h3>
            <div className="space-y-2 text-sm font-sans border-b border-amber-100 pb-4 mb-4">
              {state.items.map((item) => (
                <div key={item.id} className="flex justify-between text-stone-600">
                  <span className="line-clamp-1 flex-1 mr-2">{item.name} × {item.quantity}</span>
                  <span className="shrink-0">₹{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="space-y-2 text-sm font-sans mb-4">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span><span>₹{totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
              </div>
            </div>
            <div className="flex justify-between font-bold text-maroon-900 text-lg border-t border-amber-100 pt-4">
              <span>Total</span><span>₹{total.toLocaleString()}</span>
            </div>
            <p className="text-xs text-center text-stone-400 mt-4">🔒 Payments are 100% secure & encrypted</p>
          </div>
        </div>
      </div>
    </div>
  );
}
