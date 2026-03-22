'use client';

import { useState } from 'react';
import { X, Send } from 'lucide-react';

export default function FloatingCTA() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const subscribe = () => {
    if (email) {
      setDone(true);
      setTimeout(() => {
        setDone(false);
        setEmail('');
        setOpen(false);
      }, 2000);
    }
  };

  return (
    <>
      {/* WhatsApp button */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all"
        title="Chat on WhatsApp"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>

      {/* Newsletter button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-24 right-6 z-50 w-12 h-12 bg-maroon-800 hover:bg-maroon-700 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all"
        title="Subscribe to newsletter"
      >
        <Send size={18} className="text-white" />
      </button>

      {/* Newsletter modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          onClick={() => setOpen(false)}
        >
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
          <div
            className="relative bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-700"
            >
              <X size={20} />
            </button>
            {done ? (
              <div className="text-center py-6">
                <div className="text-5xl mb-3">🙏</div>
                <h3 className="font-display text-2xl text-maroon-900">Subscribed!</h3>
                <p className="text-stone-500 font-sans mt-2">
                  You will get our best offers & festival updates.
                </p>
              </div>
            ) : (
              <>
                <div className="text-4xl mb-3">📩</div>
                <h3 className="font-display text-3xl text-maroon-900 mb-2">
                  Stay Blessed & Informed
                </h3>
                <p className="text-stone-500 font-sans text-sm mb-6">
                  Subscribe for festival offers, new arrivals & puja tips. No spam, ever!
                </p>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-amber-200 rounded-xl font-sans text-sm focus:outline-none focus:border-maroon-400 mb-3"
                />
                <button
                  onClick={subscribe}
                  className="w-full py-3 bg-maroon-800 text-white font-sans font-semibold rounded-xl hover:bg-maroon-700 transition-colors"
                >
                  Subscribe — It is Free!
                </button>
                <p className="text-center text-xs text-stone-400 mt-3 font-sans">
                  We respect your privacy 🙏
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
