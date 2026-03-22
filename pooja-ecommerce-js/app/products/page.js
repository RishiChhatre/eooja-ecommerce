'use client';

import { useState } from 'react';
import { products, categories } from '../../lib/store';
import ProductCard from '../../components/ProductCard';
import { SlidersHorizontal, Search } from 'lucide-react';

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  const filtered = products
    .filter((p) => activeCategory === 'All' || p.category === activeCategory)
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="min-h-screen bg-amber-50/30">
      {/* Header */}
      <div className="hero-gradient py-16 px-6 text-center">
        <p className="text-amber-300 font-sans text-sm uppercase tracking-widest mb-2">All Products</p>
        <h1 className="font-display text-5xl text-white mb-3">Our Collection</h1>
        <p className="text-amber-100/70 font-sans">Over 200+ authentic puja products crafted with devotion</p>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Filters row */}
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between mb-8">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="pl-9 pr-4 py-2.5 bg-white rounded-full border border-amber-200 text-sm font-sans focus:outline-none focus:border-amber-500 w-64"
            />
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal size={16} className="text-stone-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="py-2.5 px-4 bg-white rounded-full border border-amber-200 text-sm font-sans focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-sans font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-maroon-800 text-white shadow-md'
                  : 'bg-white text-stone-600 border border-amber-200 hover:border-maroon-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <p className="text-sm text-stone-500 font-sans mb-6">
          Showing <span className="font-semibold text-maroon-800">{filtered.length}</span> products
          {activeCategory !== 'All' && ` in "${activeCategory}"`}
        </p>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="font-serif text-2xl text-maroon-800 mb-2">No products found</h3>
            <p className="text-stone-500 font-sans">Try a different search or category</p>
          </div>
        )}
      </div>
    </div>
  );
}
