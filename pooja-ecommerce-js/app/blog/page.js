import { Clock, ArrowRight } from 'lucide-react';

const posts = [
  {
    id: 1,
    title: 'How to Perform Satyanarayan Puja at Home',
    category: 'Puja Guide',
    date: 'March 10, 2024',
    read: '5 min',
    image: 'https://images.unsplash.com/photo-1612528443702-f6741f70a049?w=600&q=80',
    excerpt: 'A step-by-step guide to performing Satyanarayan Puja at home with all necessary items and mantras.',
  },
  {
    id: 2,
    title: 'Choosing the Right Agarbatti for Your Puja',
    category: 'Product Guide',
    date: 'March 5, 2024',
    read: '4 min',
    image: 'https://images.unsplash.com/photo-1591994843349-f415893b3a6b?w=600&q=80',
    excerpt: 'Learn how to choose the right fragrance and type of agarbatti for different deities and occasions.',
  },
  {
    id: 3,
    title: 'The Significance of Brass Diyas in Hindu Tradition',
    category: 'Traditions',
    date: 'February 28, 2024',
    read: '6 min',
    image: 'https://images.unsplash.com/photo-1605021640285-ad4e79e9bbf1?w=600&q=80',
    excerpt: 'Discover the deep spiritual significance of lighting diyas in Hindu rituals and daily life.',
  },
  {
    id: 4,
    title: 'Diwali Decoration Ideas Using Traditional Puja Items',
    category: 'Festivals',
    date: 'February 20, 2024',
    read: '7 min',
    image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=600&q=80',
    excerpt: 'Transform your home this Diwali with beautiful decorations using authentic puja products.',
  },
  {
    id: 5,
    title: 'Caring for Your Brass and Copper Puja Items',
    category: 'Care Tips',
    date: 'February 14, 2024',
    read: '3 min',
    image: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=600&q=80',
    excerpt: 'Keep your puja items gleaming with these simple, natural cleaning and maintenance tips.',
  },
  {
    id: 6,
    title: 'Gift a Puja Kit: The Perfect Auspicious Present',
    category: 'Gift Ideas',
    date: 'February 8, 2024',
    read: '4 min',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80',
    excerpt: 'Why a puja kit makes the most thoughtful and meaningful gift for weddings and housewarmings.',
  },
];

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <div className="min-h-screen bg-amber-50/30">
      {/* Header */}
      <div className="hero-gradient py-16 px-6 text-center">
        <p className="text-amber-300 font-sans text-sm uppercase tracking-widest mb-2">Knowledge & Tradition</p>
        <h1 className="font-display text-5xl text-white mb-3">Puja Blog</h1>
        <p className="text-amber-100/70 font-sans">Guides, traditions, and tips for a meaningful spiritual practice</p>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Featured */}
        <div className="mb-14 group cursor-pointer">
          <div className="grid lg:grid-cols-2 rounded-3xl overflow-hidden shadow-lg border border-amber-100 bg-white">
            <div className="overflow-hidden h-72 lg:h-auto">
              <img src={featured.image} alt={featured.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-10 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-maroon-100 text-maroon-700 rounded-full text-xs font-sans font-semibold">{featured.category}</span>
                <span className="text-xs text-stone-400 font-sans flex items-center gap-1"><Clock size={12} /> {featured.read} read</span>
              </div>
              <h2 className="font-display text-3xl text-maroon-900 mb-4 leading-snug">{featured.title}</h2>
              <p className="text-stone-500 font-sans leading-relaxed mb-6">{featured.excerpt}</p>
              <div className="flex items-center justify-between">
                <p className="text-xs text-stone-400 font-sans">{featured.date}</p>
                <span className="flex items-center gap-1 text-maroon-700 font-sans font-semibold text-sm group-hover:gap-2 transition-all">
                  Read More <ArrowRight size={15} />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post) => (
            <div key={post.id} className="bg-white rounded-2xl overflow-hidden border border-amber-100 shadow-sm card-hover group cursor-pointer">
              <div className="overflow-hidden h-48">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2.5 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-sans font-semibold">{post.category}</span>
                  <span className="text-xs text-stone-400 font-sans flex items-center gap-1"><Clock size={11} /> {post.read}</span>
                </div>
                <h3 className="font-serif font-bold text-maroon-900 text-xl mb-2 leading-snug line-clamp-2">{post.title}</h3>
                <p className="text-stone-500 font-sans text-sm line-clamp-2 mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-stone-400 font-sans">{post.date}</p>
                  <span className="text-maroon-700 text-sm font-sans font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
