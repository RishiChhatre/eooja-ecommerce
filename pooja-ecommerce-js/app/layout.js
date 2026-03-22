import './globals.css';
import { CartProvider } from '../lib/store';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FloatingCTA from '../components/FloatingCTA';

export const metadata = {
  title: 'Pooja Manufacturing Co. | Premium Puja Products',
  description:
    'Discover authentic handcrafted puja products — diyas, agarbatti, thali sets, idols and more. Trusted by millions across India.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <FloatingCTA />
        </CartProvider>
      </body>
    </html>
  );
}
