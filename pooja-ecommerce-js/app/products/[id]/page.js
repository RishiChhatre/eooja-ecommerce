'use client';

import { useParams } from 'next/navigation';
import { products, useCart } from '../../../lib/store';
import { useState } from 'react';
import { ShoppingCart, Heart, Star, Shield, Truck, ArrowLeft, Check } from 'lucide-react';
import Link from 'next/link';
import ProductCard from '../../../components/ProductCard';

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const { dispatch } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🕉</div>
          <p className="font-serif text-2xl text-maroon-800">Product not found</p>
          <Link href="/products" className="mt-4 inline-block text-amber-600 underline font-sans">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) {
      dispatch({ type: 'ADD_ITEM', product });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-amber-50/30">
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-stone-500 font-sans mb-8">
          <Link href="/" className="hover:text-maroon-700">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-maroon-700">Products</Link>
          <span>/</span>
          <span className="text-maroon-800 font-medium">{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Image */}
          <div className="space-y-4">
            <div className="rounded-3xl overflow-hidden bg-white shadow-xl">
              <img src={product.image} alt={product.name} className="w-full h-96 object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="rounded-xl overflow-hidden border-2 border-amber-200 cursor-pointer hover:border-maroon-400 transition-colors"
                >
                  <img src={product.image} alt="" className="w-full h-20 object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <p className="text-amber-600 font-sans text-sm uppercase tracking-widest mb-2">
              {product.category}
            </p>
            <h1 className="font-display text-4xl text-maroon-900 mb-4">{product.name}</h1>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={
                      i < Math.floor(product.rating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-stone-200'
                    }
                  />
                ))}
              </div>
              <span className="font-sans text-sm text-stone-500">
                {product.rating} · {product.reviews} reviews
              </span>
            </div>

            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-amber-100">
              <span className="font-sans text-3xl font-bold text-maroon-800">
                ₹{product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <>
                  <span className="font-sans text-lg text-stone-400 line-through">
                    ₹{product.originalPrice.toLocaleString()}
                  </span>
                  <span className="bg-green-100 text-green-700 text-sm font-bold px-2 py-0.5 rounded-full">
                    {discount}% OFF
                  </span>
                </>
              )}
            </div>

            <p className="text-stone-600 font-sans leading-relaxed mb-6">{product.description}</p>

            <div className="grid grid-cols-2 gap-2 mb-8">
              {product.features.map((f) => (
                <div key={f} className="flex items-center gap-2 text-sm text-stone-600 font-sans">
                  <Check size={14} className="text-green-600 shrink-0" />
                  {f}
                </div>
              ))}
            </div>

            {/* Qty + Add to Cart */}
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center border border-amber-200 rounded-full overflow-hidden bg-white">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-4 py-2.5 hover:bg-amber-50 font-bold text-maroon-800"
                >
                  −
                </button>
                <span className="px-4 font-sans font-semibold text-maroon-900">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="px-4 py-2.5 hover:bg-amber-50 font-bold text-maroon-800"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                className={`flex-1 py-3 rounded-full font-sans font-semibold flex items-center justify-center gap-2 transition-all ${
                  added ? 'bg-green-600 text-white' : 'bg-maroon-800 hover:bg-maroon-700 text-white'
                }`}
              >
                <ShoppingCart size={18} />
                {added ? 'Added to Cart!' : 'Add to Cart'}
              </button>
              <button className="w-12 h-12 rounded-full border border-amber-200 flex items-center justify-center hover:border-maroon-400 transition-colors">
                <Heart size={18} className="text-stone-400" />
              </button>
            </div>

            <Link
              href="/cart"
              className="block w-full py-3 rounded-full text-center font-sans font-semibold border-2 border-maroon-800 text-maroon-800 hover:bg-maroon-50 transition-colors"
            >
              Buy Now
            </Link>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {[
                { icon: Shield, text: '100% Authentic Products' },
                { icon: Truck, text: 'Free Shipping ₹999+' },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2 text-xs text-stone-500 font-sans bg-amber-50 rounded-xl px-3 py-2 border border-amber-100"
                >
                  <Icon size={14} className="text-amber-600 shrink-0" />
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div>
            <h2 className="font-display text-3xl text-maroon-900 mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
