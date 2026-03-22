import Link from 'next/link';
import { Phone, Mail, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-maroon-950 text-amber-100">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center text-white font-serif font-bold text-lg">
              प
            </div>
            <div>
              <div className="font-serif font-bold text-white text-xl">Pooja Mfg. Co.</div>
              <div className="text-xs text-amber-400 tracking-widest uppercase">Est. 1987</div>
            </div>
          </div>
          <p className="text-sm text-amber-200/70 leading-relaxed mb-4">
            Crafting divine puja products with devotion and tradition for over 35 years. Trusted by
            millions across India.
          </p>
          <div className="flex gap-4 mt-4">
            <Instagram size={18} className="text-amber-400 hover:text-white cursor-pointer transition-colors" />
            <Facebook size={18} className="text-amber-400 hover:text-white cursor-pointer transition-colors" />
            <Youtube size={18} className="text-amber-400 hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-serif font-bold text-white text-lg mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm text-amber-200/70">
            {['Home', 'Products', 'About Us', 'Contact Us', 'Blog'].map((link) => (
              <li key={link}>
                <Link
                  href={`/${link.toLowerCase().replace(' ', '')}`}
                  className="hover:text-amber-400 transition-colors"
                >
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="font-serif font-bold text-white text-lg mb-4">Categories</h3>
          <ul className="space-y-2 text-sm text-amber-200/70">
            {[
              'Diyas & Lamps',
              'Agarbatti & Dhoop',
              'Puja Thali Sets',
              'Idols & Murtis',
              'Camphor Products',
              'Gift Sets',
            ].map((cat) => (
              <li key={cat}>
                <Link href="/products" className="hover:text-amber-400 transition-colors">
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-serif font-bold text-white text-lg mb-4">Contact Us</h3>
          <ul className="space-y-3 text-sm text-amber-200/70">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="text-amber-400 mt-0.5 shrink-0" />
              <span>
                Plot No. 42, MIDC Industrial Area,
                <br />
                Akola, Maharashtra 444 001
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-amber-400 shrink-0" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-amber-400 shrink-0" />
              <span>info@poojamanufacturing.in</span>
            </li>
          </ul>
          <div className="mt-4 p-3 bg-amber-900/30 rounded-lg border border-amber-800/30">
            <p className="text-xs text-amber-300 font-medium">Business Hours</p>
            <p className="text-xs text-amber-200/70 mt-1">Mon–Sat: 9:00 AM – 6:30 PM</p>
            <p className="text-xs text-amber-200/70">Sunday: Closed</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-amber-900/40 py-4 text-center text-xs text-amber-200/50">
        <p>🕉 © 2024 Pooja Manufacturing Co. All rights reserved. | Made with devotion in India</p>
        <p className="mt-1">
          <Link href="#" className="hover:text-amber-400 transition-colors">Privacy Policy</Link>
          {' · '}
          <Link href="#" className="hover:text-amber-400 transition-colors">Terms of Service</Link>
          {' · '}
          <Link href="#" className="hover:text-amber-400 transition-colors">Shipping Policy</Link>
        </p>
      </div>
    </footer>
  );
}
