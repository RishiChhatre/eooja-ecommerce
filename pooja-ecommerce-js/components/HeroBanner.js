'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const banners = [
  {
    title: 'Diwali Collection',
    subtitle: 'Limited Edition',
    desc: 'Handpicked festive sets — diyas, thali sets & more. Up to 30% off this season.',
    cta: 'Shop Collection',
    href: '/products',
    emoji: '🪔',
  },
  {
    title: 'Premium Gift Sets',
    subtitle: 'Perfect for Any Occasion',
    desc: 'Beautifully curated puja gift boxes — perfect for weddings, housewarmings & festivals.',
    cta: 'View Gift Sets',
    href: '/products',
    emoji: '🎁',
  },
  {
    title: 'Wholesale Enquiry',
    subtitle: 'For Temples & Retailers',
    desc: 'Special rates for bulk orders. Contact our sales team to get a custom quote today.',
    cta: 'Get in Touch',
    href: '/contact',
    emoji: '🛕',
  },
];

export default function HeroBanner() {
  const [idx, setIdx] = useState(0);
  const cur = banners[idx];

  return (
    <div className="hero-gradient relative overflow-hidden py-20 px-6 transition-all duration-700">
      <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center text-white text-[300px] select-none">
        {cur.emoji}
      </div>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <p className="text-amber-300 font-sans text-sm uppercase tracking-widest mb-2">
          {cur.subtitle}
        </p>
        <h2 className="font-display text-5xl md:text-6xl text-white mb-4">{cur.title}</h2>
        <p className="text-amber-100/80 font-sans text-lg mb-8">{cur.desc}</p>
        <Link
          href={cur.href}
          className="inline-flex items-center gap-2 px-8 py-4 bg-amber-500 hover:bg-amber-400 text-white font-sans font-bold rounded-full transition-colors shadow-lg"
        >
          {cur.cta}
        </Link>
      </div>

      {/* Prev / Next */}
      <button
        onClick={() => setIdx((i) => (i - 1 + banners.length) % banners.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={() => setIdx((i) => (i + 1) % banners.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className={`h-2 rounded-full transition-all ${
              i === idx ? 'bg-amber-400 w-5' : 'bg-white/30 w-2'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
