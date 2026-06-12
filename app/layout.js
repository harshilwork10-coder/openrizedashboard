import './globals.css';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import GlobalBackground from '../components/GlobalBackground/GlobalBackground';
import ChatBot from '../components/ChatBot/ChatBot';
import LeadCapture from '../components/LeadCapture/LeadCapture';
import AnalyticsTracker from '../components/AnalyticsTracker/AnalyticsTracker';
import Script from 'next/script';
import { Suspense } from 'react';

export const metadata = {
  metadataBase: new URL('https://openrize.com'),
  title: 'Openrize | AI, Automation & Growth Solutions for SMBs',
  description: 'Help SMBs and growing businesses improve operations, marketing, reputation, and revenue through modern digital systems. Web Design, Review Management, AI Marketing and Business Automation.',
  manifest: '/manifest.json',
  keywords: [
    'AI Automation Company',
    'Chicago Web Design',
    'Review Management',
    'POS Solutions',
    'Business Automation',
    'SaaS',
    'Reputation Management',
    'AI Marketing Studio',
    'Local Business growth',
    'Small business POS software'
  ],
  verification: {
    google: 'google-site-verification-placeholder',
    other: {
      'msvalidate.01': 'EAAB6B56735D1CE8A6881C818A7AED2B',
    },
  },
  openGraph: {
    title: 'Openrize | AI, Automation & Growth Solutions',
    description: 'Grow your business with AI-powered marketing, website development, review management, and custom POS solutions.',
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
    title: 'Openrize | AI, Automation & Growth Solutions',
    description: 'Help SMBs improve operations, marketing, reputation, and revenue through modern digital systems.',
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
      <head>
        {/* Google Analytics (GA4) */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-GA4-PLACEHOLDER"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-GA4-PLACEHOLDER');
          `}
        </Script>

        {/* Microsoft Clarity */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "clarity-placeholder");
          `}
        </Script>

        {/* LinkedIn Insight Tag */}
        <Script id="linkedin-insight" strategy="afterInteractive">
          {`
            _linkedin_partner_id = "linkedin-partner-placeholder";
            window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
            window._linkedin_data_partner_ids.push(_linkedin_partner_id);
            (function(l) {
            if (!l) {window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
            window.lintrk.q=[]}
            var s = document.getElementsByTagName("script")[0];
            var b = document.createElement("script");
            b.type = "text/javascript";b.async = true;
            b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
            s.parentNode.insertBefore(b, s);})(window.lintrk);
          `}
        </Script>
      </head>
      <body>
        <GlobalBackground />
        <Header />
        <main>{children}</main>
        <Footer />
        <ChatBot />
        <LeadCapture />
        <Suspense fallback={null}>
          <AnalyticsTracker />
        </Suspense>
      </body>
    </html>
  );
}
