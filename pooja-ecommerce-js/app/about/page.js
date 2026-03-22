import Link from 'next/link';
import { Award, Users, Factory, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-amber-50/30">
      {/* Hero */}
      <div className="hero-gradient py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-white/5 text-[400px] font-serif select-none pointer-events-none">
          🕉
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <p className="text-amber-300 font-sans text-sm uppercase tracking-widest mb-3">Our Story</p>
          <h1 className="font-display text-5xl md:text-6xl text-white mb-6">
            Crafting Devotion<br />Since 1987
          </h1>
          <p className="text-amber-100/80 font-sans text-lg leading-relaxed">
            Founded in Akola, Pooja Manufacturing Co. began as a small workshop with a simple mission — to bring authentic, handcrafted puja products to every Indian home.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white border-b border-amber-100">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { num: '35+', label: 'Years of Excellence', icon: Award },
            { num: '50,000+', label: 'Happy Customers', icon: Users },
            { num: '200+', label: 'Products', icon: Factory },
            { num: '15+', label: 'States Served', icon: Heart },
          ].map(({ num, label, icon: Icon }) => (
            <div key={label}>
              <Icon size={28} className="text-amber-500 mx-auto mb-2" />
              <div className="font-display text-4xl text-maroon-800 font-bold">{num}</div>
              <div className="font-sans text-sm text-stone-500 mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Story */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-amber-600 font-sans text-sm uppercase tracking-widest mb-3">Who We Are</p>
          <h2 className="font-display text-4xl text-maroon-900 mb-6">A Legacy of Faith & Craftsmanship</h2>
          <div className="space-y-4 text-stone-600 font-sans leading-relaxed">
            <p>
              Pooja Manufacturing Co. was established in 1987 by Shri Rameshwar Prasad, a devout craftsman who believed that quality puja products could deepen the spiritual experience for every family.
            </p>
            <p>
              Starting with just brass diyas and incense sticks, we have grown to offer over 200 products — from handcrafted idols and thali sets to premium agarbatti and camphor — all made with the finest materials and traditional techniques.
            </p>
            <p>
              Today, under the leadership of the second generation, we combine time-honored craftsmanship with modern quality standards, serving temples, retailers, and households across 15+ states.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img src="https://images.unsplash.com/photo-1612528443702-f6741f70a049?w=400&q=80" alt="Puja" className="rounded-2xl shadow-lg object-cover h-56 w-full" />
          <img src="https://images.unsplash.com/photo-1605021640285-ad4e79e9bbf1?w=400&q=80" alt="Diya" className="rounded-2xl shadow-lg object-cover h-56 w-full mt-8" />
          <img src="https://images.unsplash.com/photo-1598971457999-ca4ef48a9a71?w=400&q=80" alt="Murti" className="rounded-2xl shadow-lg object-cover h-56 w-full" />
          <img src="https://images.unsplash.com/photo-1591994843349-f415893b3a6b?w=400&q=80" alt="Incense" className="rounded-2xl shadow-lg object-cover h-56 w-full mt-8" />
        </div>
      </div>

      {/* Values */}
      <div className="bg-amber-50 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl text-maroon-900 mb-3">Our Values</h2>
            <div className="w-16 h-0.5 bg-amber-400 mx-auto" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { emoji: '🙏', title: 'Devotion in Craft', desc: 'Every product is made with reverence and care. We believe craftsmanship is itself a form of worship.' },
              { emoji: '🌿', title: 'Natural Ingredients', desc: 'We use pure, natural materials — no artificial fragrances, no synthetic dyes. Just the real thing.' },
              { emoji: '🤝', title: 'Artisan Partnerships', desc: 'We partner directly with local artisans across Maharashtra, supporting traditional crafts and livelihoods.' },
            ].map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-7 border border-amber-100 shadow-sm text-center">
                <div className="text-5xl mb-4">{v.emoji}</div>
                <h3 className="font-serif font-bold text-maroon-900 text-xl mb-3">{v.title}</h3>
                <p className="text-stone-600 font-sans text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-20 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-4xl text-maroon-900 mb-4">Bring Home the Divine</h2>
          <p className="text-stone-600 font-sans mb-8">Explore our full range of authentic puja products and experience the Pooja Mfg. difference.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/products" className="px-8 py-4 bg-maroon-800 text-white font-sans font-bold rounded-full hover:bg-maroon-700 transition-colors">Shop Now</Link>
            <Link href="/contact" className="px-8 py-4 border-2 border-maroon-800 text-maroon-800 font-sans font-bold rounded-full hover:bg-maroon-50 transition-colors">Contact Us</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
