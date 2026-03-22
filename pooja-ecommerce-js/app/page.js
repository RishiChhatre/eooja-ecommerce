import Link from 'next/link';
import { ArrowRight, Shield, Truck, Award, RefreshCw, Star } from 'lucide-react';
import { products } from '../lib/store';
import ProductCard from '../components/ProductCard';

export default function HomePage() {

  const products = [
    {
      id: 1,
      name: 'Premium Brass Diya Set',
      category: 'Diyas & Lamps',
      price: 899,
      originalPrice: 1299,
      description: 'Handcrafted pure brass diya set with intricate engravings. Perfect for daily puja and festive occasions.',
      image: 'https://images.unsplash.com/photo-1605021640285-ad4e79e9bbf1?w=500&q=80',
      badge: 'Best Seller',
      rating: 4.8,
      reviews: 324,
      inStock: true,
      features: ['Pure Brass', 'Set of 5', 'Handcrafted', 'Festive Gift'],
    },
    {
      id: 2,
      name: 'Sandalwood Agarbatti Box',
      category: 'Incense & Agarbatti',
      price: 349,
      originalPrice: 499,
      description: 'Premium sandalwood incense sticks with long-lasting fragrance. Made with natural ingredients.',
      image: 'https://images.unsplash.com/photo-1591994843349-f415893b3a6b?w=500&q=80',
      badge: 'New',
      rating: 4.6,
      reviews: 187,
      inStock: true,
      features: ['Natural Ingredients', '100 Sticks', '2hr Burn Time', 'Eco-friendly'],
    },
    {
      id: 3,
      name: 'Silver-Plated Puja Thali',
      category: 'Puja Thali Sets',
      price: 1599,
      originalPrice: 2199,
      description: 'Elegantly crafted silver-plated thali set complete with all puja essentials.',
      image: 'https://images.unsplash.com/photo-1612528443702-f6741f70a049?w=500&q=80',
      badge: 'Premium',
      rating: 4.9,
      reviews: 512,
      inStock: true,
      features: ['Silver Plated', '7-piece Set', 'Gift Boxed', 'Tarnish Resistant'],
    },
    {
      id: 4,
      name: 'Rose & Jasmine Dhoop Cones',
      category: 'Incense & Agarbatti',
      price: 249,
      description: 'Aromatic dhoop cones blending rose and jasmine for a divine atmosphere.',
      image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=500&q=80',
      rating: 4.5,
      reviews: 98,
      inStock: true,
      features: ['Natural Flowers', '50 Cones', 'Long Lasting', 'Smokeless'],
    },
    {
      id: 5,
      name: 'Marble Ganesh Murti',
      category: 'Idols & Murtis',
      price: 3499,
      originalPrice: 4500,
      description: 'Hand-carved white marble Ganesh idol with gold detailing. Auspicious for home & office.',
      image: 'https://images.unsplash.com/photo-1598971457999-ca4ef48a9a71?w=500&q=80',
      badge: 'Exclusive',
      rating: 5.0,
      reviews: 63,
      inStock: true,
      features: ['Pure Marble', 'Hand Carved', 'Gold Details', '12 inch'],
    },
    {
      id: 6,
      name: 'Camphor Tablets Pack',
      category: 'Camphor & Dhoop',
      price: 199,
      description: 'Pure camphor tablets for aarti and air purification. Smokeless formula.',
      image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80',
      rating: 4.7,
      reviews: 445,
      inStock: true,
      features: ['100% Pure', '50 Tablets', 'Smokeless', 'Air Purifying'],
    },
    {
      id: 7,
      name: 'Copper Kalash Set',
      category: 'Puja Accessories',
      price: 799,
      originalPrice: 999,
      description: 'Pure copper kalash with lid and coconut base. Essential for all religious ceremonies.',
      image: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=500&q=80',
      rating: 4.6,
      reviews: 231,
      inStock: true,
      features: ['Pure Copper', 'With Lid', 'Anti-Bacterial', 'Ceremonial Grade'],
    },
    {
      id: 8,
      name: 'Festive Puja Kit',
      category: 'Gift Sets',
      price: 2499,
      originalPrice: 3299,
      description: 'Complete puja kit with 25+ items. Perfect Diwali & wedding gift set.',
      image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=500&q=80',
      badge: 'Gift Set',
      rating: 4.8,
      reviews: 178,
      inStock: true,
      features: ['25+ Items', 'Gift Wrapped', 'All Occasions', 'Premium Quality'],
    },
  ];

  const featured = products && products.slice(0, 4);

  console.log("featured...........", featured)

  return (
    <div className="mandala-bg">
      {/* ====== HERO ====== */}
      <section className="hero-gradient relative overflow-hidden min-h-[88vh] flex items-center">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-amber-300" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-amber-300" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full border border-amber-300" />
        </div>

        <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="fade-in-up">
            <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-400/30 rounded-full px-4 py-1.5 text-amber-300 text-sm font-sans mb-6">
              🕉 Trusted Since 2011 · Nagpur, Maharashtra
            </div>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-white leading-tight mb-6">
              Divine Puja
              <br />
              <span className="gold-shimmer bg-clip-text text-transparent">Products</span>
              <br />
              <span className="text-4xl md:text-5xl font-normal italic text-amber-200">
                Made with Devotion
              </span>
            </h1>
            <p className="text-amber-100/80 text-lg font-sans mb-8 leading-relaxed max-w-md">
              Handcrafted authentic puja essentials — from brass diyas to marble idols — sourced
              from master artisans across India.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/products"
                className="px-8 py-4 bg-amber-500 hover:bg-amber-400 text-white font-sans font-semibold rounded-full flex items-center gap-2 transition-all hover:gap-3 shadow-lg shadow-amber-600/30"
              >
                Shop Now <ArrowRight size={18} />
              </Link>
              <Link
                href="/about"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-sans font-semibold rounded-full border border-white/20 transition-all"
              >
                Our Story
              </Link>
            </div>

            <div className="flex gap-8 mt-12 border-t border-white/10 pt-8">
              {[
                ['35+', 'Years'],
                ['50K+', 'Customers'],
                ['200+', 'Products'],
                ['99%', 'Satisfaction'],
              ].map(([num, label]) => (
                <div key={label}>
                  <div className="text-2xl font-serif font-bold text-amber-300">{num}</div>
                  <div className="text-xs text-amber-200/60 font-sans uppercase tracking-wider">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:grid grid-cols-2 gap-4 relative">
            {[
              { src: 'https://images.unsplash.com/photo-1605021640285-ad4e79e9bbf1?w=400&q=80', mt: '' },
              { src: 'https://images.unsplash.com/photo-1612528443702-f6741f70a049?w=400&q=80', mt: 'mt-6 floating' },
              { src: 'https://images.unsplash.com/photo-1598971457999-ca4ef48a9a71?w=400&q=80', mt: '' },
              { src: 'https://images.unsplash.com/photo-1591994843349-f415893b3a6b?w=400&q=80', mt: 'mt-6 floating' },
            ].map((img, i) => (
              <div
                key={i}
                className={`rounded-2xl overflow-hidden shadow-2xl ${img.mt}`}
              >
                <img src={img.src} alt="" className="w-full h-40 object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== FEATURES BAR ====== */}
      <section className="bg-amber-50 border-y border-amber-200">
        <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Truck, label: 'Free Shipping', sub: 'Orders above ₹999' },
            { icon: Shield, label: '100% Authentic', sub: 'Verified products' },
            { icon: RefreshCw, label: 'Easy Returns', sub: '7-day policy' },
            { icon: Award, label: 'Award Winning', sub: 'Quality since 1987' },
          ].map(({ icon: Icon, label, sub }) => (
            <div key={label} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-maroon-100 flex items-center justify-center shrink-0">
                <Icon size={18} className="text-maroon-700" />
              </div>
              <div>
                <p className="font-sans font-semibold text-maroon-900 text-sm">{label}</p>
                <p className="font-sans text-xs text-stone-500">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ====== CATEGORIES ====== */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-amber-600 font-sans text-sm uppercase tracking-widest mb-2">Browse By</p>
          <h2 className="font-display text-4xl md:text-5xl text-maroon-900">Our Categories</h2>
          <div className="w-20 h-0.5 bg-amber-400 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { name: 'Diyas & Lamps', emoji: '🪔', bg: 'from-orange-100 to-amber-50' },
            { name: 'Agarbatti', emoji: '🌿', bg: 'from-green-100 to-emerald-50' },
            { name: 'Thali Sets', emoji: '🥛', bg: 'from-yellow-100 to-amber-50' },
            { name: 'Idols', emoji: '🛕', bg: 'from-rose-100 to-pink-50' },
            { name: 'Camphor', emoji: '✨', bg: 'from-blue-100 to-indigo-50' },
            { name: 'Gift Sets', emoji: '🎁', bg: 'from-purple-100 to-violet-50' },
          ].map((cat) => (
            <Link
              href="/products"
              key={cat.name}
              className={`bg-gradient-to-br ${cat.bg} rounded-2xl p-5 text-center card-hover border border-white`}
            >
              <div className="text-4xl mb-2">{cat.emoji}</div>
              <p className="font-sans text-sm font-semibold text-stone-700">{cat.name}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ====== FEATURED PRODUCTS ====== */}
      <section className="py-20 px-6 bg-amber-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-amber-600 font-sans text-sm uppercase tracking-widest mb-2">
                Handpicked For You
              </p>
              <h2 className="font-display text-4xl md:text-5xl text-maroon-900">
                Featured Products
              </h2>
            </div>
            <Link
              href="/products"
              className="hidden md:flex items-center gap-2 text-maroon-700 font-sans font-medium hover:gap-3 transition-all"
            >
              View All <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          <div className="text-center mt-8 md:hidden">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-3 bg-maroon-800 text-white rounded-full font-sans font-semibold text-sm"
            >
              View All Products <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ====== PROMO BANNER ====== */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-3xl hero-gradient overflow-hidden relative">
            <div className="absolute inset-0 opacity-10 flex items-center justify-center text-white text-[300px] font-serif select-none pointer-events-none">
              🕉
            </div>
            <div className="relative z-10 p-12 md:p-16 text-center">
              <h2 className="font-display text-4xl md:text-5xl text-white mb-4">
                Upcoming: Diwali Collection
              </h2>
              <p className="text-amber-200 font-sans mb-8 text-lg">
                Exclusive festive sets at unbeatable prices. Register your interest now!
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-amber-500 text-white font-sans font-semibold rounded-full hover:bg-amber-400 transition-colors"
              >
                Notify Me <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ====== TESTIMONIALS ====== */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-amber-600 font-sans text-sm uppercase tracking-widest mb-2">
              What Our Customers Say
            </p>
            <h2 className="font-display text-4xl text-maroon-900">Devotees Love Us</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Priya Sharma',
                city: 'Mumbai',
                text: 'The brass diya set is absolutely stunning. Quality is exceptional and arrived beautifully packed. Will definitely order again!',
                rating: 5,
              },
              {
                name: 'Rajesh Patel',
                city: 'Ahmedabad',
                text: 'We have been buying agarbatti from Pooja Mfg for 10 years. No other brand matches the fragrance and burn time!',
                rating: 5,
              },
              {
                name: 'Sunita Devi',
                city: 'Varanasi',
                text: 'The marble Ganesh is a masterpiece. My entire family was amazed. Customer service was also excellent throughout.',
                rating: 5,
              },
            ].map((t) => (
              <div key={t.name} className="bg-amber-50 rounded-2xl p-6 border border-amber-100">
                <div className="flex mb-3">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-stone-600 font-sans text-sm leading-relaxed mb-4">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-maroon-200 flex items-center justify-center font-serif font-bold text-maroon-800">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-sans font-semibold text-maroon-900 text-sm">{t.name}</p>
                    <p className="font-sans text-xs text-stone-500">{t.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
