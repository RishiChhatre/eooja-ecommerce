'use client';

import Link from 'next/link';
import { ShoppingCart, Star, Heart } from 'lucide-react';
import { useCart } from '../lib/store';
import { useState } from 'react';

export default function ProductCard({ product }) {
  const { dispatch } = useCart();
  const [added, setAdded] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);

  const handleAddToCart = () => {
    dispatch({ type: 'ADD_ITEM', product });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="product-card card-hover bg-white rounded-2xl overflow-hidden border border-amber-100 group">
      {/* Image */}
      <div className="relative overflow-hidden h-56 bg-amber-50">
        <img
          src={product.image}
          alt={product.name}
          className="product-img w-full h-full object-cover transition-transform duration-500"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {product.badge && (
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-maroon-700 text-white font-sans">
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500 text-white font-sans">
              -{discount}%
            </span>
          )}
        </div>
        {/* Wishlist */}
        <button
          onClick={() => setWishlisted(!wishlisted)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
        >
          <Heart
            size={16}
            className={wishlisted ? 'fill-maroon-600 text-maroon-600' : 'text-stone-400'}
          />
        </button>
        {!product.inStock && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
            <span className="text-maroon-700 font-bold font-sans text-sm">Out of Stock</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs text-amber-700 font-sans font-medium uppercase tracking-wider mb-1">
          {product.category}
        </p>
        <Link href={`/products/${product.id}`}>
          <h3 className="font-serif font-bold text-maroon-900 text-lg leading-snug hover:text-maroon-600 transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mt-2 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={12}
                className={
                  i < Math.floor(product.rating)
                    ? 'fill-amber-400 text-amber-400'
                    : 'text-stone-200'
                }
              />
            ))}
          </div>
          <span className="text-xs text-stone-500 font-sans">
            {product.rating} ({product.reviews})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xl font-bold text-maroon-800 font-sans">
            ₹{product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-stone-400 line-through font-sans">
              ₹{product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        {/* Add to cart */}
        <button
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className={`w-full py-2.5 rounded-xl font-sans text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
            added
              ? 'bg-green-600 text-white'
              : product.inStock
              ? 'bg-maroon-800 hover:bg-maroon-700 text-white active:scale-95'
              : 'bg-stone-200 text-stone-400 cursor-not-allowed'
          }`}
        >
          <ShoppingCart size={16} />
          {added ? 'Added!' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}
