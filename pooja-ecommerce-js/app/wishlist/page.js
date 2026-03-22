'use client';

import { useState } from 'react';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { products, useCart } from '../../lib/store';
import Link from 'next/link';

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState(products.slice(0, 3));
  const { dispatch } = useCart();

  const remove = (id) => setWishlist((w) => w.filter((p) => p.id !== id));

  const addToCart = (product) => {
    dispatch({ type: 'ADD_ITEM', product });
    remove(product.id);
  };

  return (
    <div className="min-h-screen bg-amber-50/30 py-10 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Heart size={28} className="text-maroon-700 fill-maroon-200" />
          <h1 className="font-display text-4xl text-maroon-900">My Wishlist</h1>
          <span className="bg-maroon-100 text-maroon-700 font-sans text-sm font-bold px-3 py-1 rounded-full">
            {wishlist.length}
          </span>
        </div>

        {wishlist.length === 0 ? (
          <div className="text-center py-24">
            <Heart size={64} className="text-stone-200 mx-auto mb-4" />
            <h3 className="font-display text-2xl text-maroon-900 mb-2">Your wishlist is empty</h3>
            <p className="text-stone-500 font-sans mb-6">Save items you love and come back anytime</p>
            <Link href="/products" className="inline-flex items-center gap-2 px-6 py-3 bg-maroon-800 text-white font-sans font-semibold rounded-full hover:bg-maroon-700 transition-colors">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlist.map((product) => {
              const discount = product.originalPrice
                ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
                : 0;
              return (
                <div key={product.id} className="bg-white rounded-2xl overflow-hidden border border-amber-100 shadow-sm">
                  <div className="relative">
                    <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                    {discount > 0 && (
                      <span className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                        -{discount}%
                      </span>
                    )}
                    <button
                      onClick={() => remove(product.id)}
                      className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow hover:scale-110 transition-transform"
                    >
                      <Trash2 size={14} className="text-red-500" />
                    </button>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-amber-600 font-sans uppercase tracking-wider mb-1">{product.category}</p>
                    <h3 className="font-serif font-bold text-maroon-900 text-lg mb-2 line-clamp-1">{product.name}</h3>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="font-sans font-bold text-maroon-800 text-xl">₹{product.price.toLocaleString()}</span>
                      {product.originalPrice && (
                        <span className="text-stone-400 line-through text-sm font-sans">₹{product.originalPrice.toLocaleString()}</span>
                      )}
                    </div>
                    <button
                      onClick={() => addToCart(product)}
                      className="w-full py-2.5 bg-maroon-800 hover:bg-maroon-700 text-white font-sans font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors text-sm"
                    >
                      <ShoppingCart size={15} /> Move to Cart
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
