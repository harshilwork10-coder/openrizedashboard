import './globals.css';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import GlobalBackground from '../components/GlobalBackground/GlobalBackground';
import ChatBot from '../components/ChatBot/ChatBot';
import LeadCapture from '../components/LeadCapture/LeadCapture';

export const metadata = {
  metadataBase: new URL('https://openrize.com'),
  title: 'OpenRize | Powerful Systems',
  description: 'Openrize provides powerful POS systems for restaurants, liquor stores, and retail businesses. Automate operations, increase productivity, and grow faster with Openrize POS.',
  manifest: '/manifest.json',
  keywords: ['POS system', 'restaurant POS', 'liquor store POS', 'retail POS', 'cloud POS software', 'custom website development', 'Openrize', 'point of sale system', 'local business website', 'POS system for restaurants', 'Google reviews automation'],
  verification: {
    other: {
      'msvalidate.01': 'EAAB6B56735D1CE8A6881C818A7AED2B',
    },
  },
  openGraph: {
    title: 'OpenRize | Powerful Systems',
    description: 'Powerful POS systems for restaurants, liquor stores, and retail businesses. Automate operations and grow faster with Openrize.',
    url: 'https://openrize.com',
    siteName: 'Openrize',
    images: [
      {
        url: '/logo-v4.png',
        width: 800,
        height: 600,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OpenRize | Powerful Systems',
    description: 'Powerful POS systems for restaurants, liquor stores, and retail businesses.',
    images: ['/logo-v4.png'],
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#ffffff',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <GlobalBackground />
        <Header />
        <main>{children}</main>
        <Footer />
        <ChatBot />
        <LeadCapture />
      </body>
    </html>
  );
}
