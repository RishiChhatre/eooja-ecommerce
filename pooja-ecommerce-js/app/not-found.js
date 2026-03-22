import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-amber-50/30 flex flex-col items-center justify-center px-6 text-center">
      <div className="text-8xl mb-6 floating">🕉</div>
      <h1 className="font-display text-8xl text-maroon-200 font-bold mb-4">404</h1>
      <h2 className="font-display text-3xl text-maroon-900 mb-3">Page Not Found</h2>
      <p className="text-stone-500 font-sans mb-8 max-w-sm">
        The page you are looking for may have been moved or does not exist. Let us guide you back.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link href="/" className="px-8 py-3 bg-maroon-800 text-white font-sans font-semibold rounded-full hover:bg-maroon-700 transition-colors">
          Go Home
        </Link>
        <Link href="/products" className="px-8 py-3 border-2 border-maroon-800 text-maroon-800 font-sans font-semibold rounded-full hover:bg-maroon-50 transition-colors">
          Browse Products
        </Link>
      </div>
    </div>
  );
}
