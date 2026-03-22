'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ShoppingCart, Menu, X, Search } from 'lucide-react';
import { useCart } from '../lib/store';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalItems } = useCart();

  return (
    <>
      {/* Top bar */}
      <div className="bg-maroon-950 text-gold-300 text-xs py-1.5 text-center font-sans tracking-wide">
        🕉 Free Shipping on orders above ₹9999 &nbsp;|&nbsp;{' '}
        <span className="underline cursor-pointer">COD Available</span> &nbsp;|&nbsp; Call: +91
        98227 20846
      </div>

      {/* Main navbar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-amber-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center text-white font-serif font-bold text-lg shadow-md">
                R
              </div>
              <div>
                <div className="font-serif font-bold text-maroon-900 text-xl leading-none">Rishi Deep Batti</div>
                <div className="text-xs text-amber-700 font-sans tracking-widest uppercase">
                  Pooja Manufacturing Co.
                </div>
              </div>
            </Link>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-8 font-sans text-sm font-medium text-stone-700">
              <Link href="/" className="hover:text-maroon-700 transition-colors">Home</Link>
              <Link href="/products" className="hover:text-maroon-700 transition-colors">Products</Link>
              <Link href="/about" className="hover:text-maroon-700 transition-colors">About Us</Link>
              <Link href="/contact" className="hover:text-maroon-700 transition-colors">Contact</Link>
              <Link href="/blog" className="hover:text-maroon-700 transition-colors">Blog</Link>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <button className="hidden md:flex items-center gap-1 text-stone-500 hover:text-maroon-700 transition-colors">
                <Search size={18} />
              </button>
              <Link href="/wishlist" className="hidden md:block text-stone-500 hover:text-maroon-700 transition-colors text-lg">
                ♡
              </Link>
              <Link href="/cart" className="relative p-2">
                <ShoppingCart size={22} className="text-stone-700 hover:text-maroon-700 transition-colors" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-maroon-700 text-white text-xs flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </Link>
              <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-amber-100 px-6 py-4 flex flex-col gap-4 text-sm font-sans">
            <Link href="/" onClick={() => setMenuOpen(false)} className="py-2 border-b border-amber-50 text-stone-700">Home</Link>
            <Link href="/products" onClick={() => setMenuOpen(false)} className="py-2 border-b border-amber-50 text-stone-700">Products</Link>
            <Link href="/about" onClick={() => setMenuOpen(false)} className="py-2 border-b border-amber-50 text-stone-700">About Us</Link>
            <Link href="/blog" onClick={() => setMenuOpen(false)} className="py-2 border-b border-amber-50 text-stone-700">Blog</Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)} className="py-2 text-stone-700">Contact</Link>
          </div>
        )}
      </nav>
    </>
  );
}
