import type { Metadata } from 'next';
import "./globals.css";
import { Montserrat, Open_Sans } from 'next/font/google';
import Link from 'next/link';
import AgeVerification from './components/AgeVerification';
import AuthProvider from './components/AuthProvider';


const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800'],
  variable: '--font-montserrat',
});

const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-open-sans',
});

export const metadata: Metadata = {
  title: 'Element Vape Style - Home',
  description: 'Premium vapes, disposables, and e-liquids.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${montserrat.variable} ${openSans.variable}`}>
      <body className="font-sans bg-white text-black">
        <AgeVerification />
        <div className="w-full border-b border-gray-800 py-1.5 sm:py-2 text-center bg-white px-2">
          <p className="text-[10px] xs:text-xs sm:text-sm font-semibold tracking-wide text-gray-800 leading-tight">
            WARNING: This product contains nicotine. Nicotine is an addictive chemical.
          </p>
        </div>
        <header className="w-full bg-white sticky top-0 z-50 px-3 sm:px-6">
          <div className="max-w-7xl mx-auto px-2 sm:px-4 py-4 sm:py-6 flex items-center justify-center">
            <Link href="/" className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tighter flex items-center gap-2">
            </Link>
              <img src="/assets/logo.png" className="h-8 sm:h-12 w-auto" />
          </div>
          <hr className="border-gray-300 border-t-2 my-1 sm:my-4" />
          <nav className="max-w-7xl mx-auto px-2 sm:px-4 py-3 sm:py-4 border-b border-gray-100 
                        flex flex-wrap items-center justify-center 
                        gap-1.5 xs:gap-2 sm:gap-4 md:gap-6 lg:gap-8 
                        text-[10px] xs:text-xs sm:text-sm 
                        font-bold uppercase tracking-wide">
            <Link href="#" className="hover:text-gray-500 whitespace-nowrap">New</Link>
            <Link href="#" className="hover:text-gray-500 whitespace-nowrap">Brands</Link>
            <Link href="#" className="hover:text-gray-500 whitespace-nowrap">Vape Kits</Link>
            <Link href="#" className="hover:text-gray-500 whitespace-nowrap">Disposables</Link>
            <Link href="#" className="hover:text-gray-500 whitespace-nowrap">E-Liquids</Link>
            <Link href="#" className="hover:text-gray-500 whitespace-nowrap">Hemp</Link>
            <Link href="#" className="hover:text-gray-500 whitespace-nowrap">Vaporizers</Link>
            <Link href="#" className="hover:text-gray-500 whitespace-nowrap">Nic Pouches</Link>
          </nav>
        </header>
        <main>
          <AuthProvider>
            {children}
          </AuthProvider>
        </main>
        <footer className="bg-gray-100 text-gray-800 mt-16 border-t border-gray-200">
          <div className="container mx-auto px-4 py-6 sm:py-10 text-center text-xs sm:text-sm font-medium">
            © 2026 VapeShop. Element Vape Style UI.
          </div>
        </footer>
      </body>
    </html>
  );
}