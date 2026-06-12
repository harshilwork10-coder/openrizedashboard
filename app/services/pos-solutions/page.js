'use client';

import { useEffect } from 'react';
import PageHero from '../../../components/PageHero/PageHero';
import Link from 'next/link';
import styles from './pos-solutions.module.css';
import { trackEvent } from '../../../lib/analytics';

const sections = [
    {
        title: 'Point of Sale Software & Hardware',
        icon: '🧾',
        desc: 'Lightning-fast checkout configurations. We install custom hardware (scanners, registers, cash drawers) and set up cloud software designed specifically for your store type (liquor, retail, or dine-in).'
    },
    {
        title: 'Interactive Customer Loyalty',
        icon: '🤝',
        desc: 'Turn one-time shoppers into repeating promoters. Automatically collect customer phone/email profiles, credit reward points on transactions, and deploy text-blasts offering weekday discounts.'
    },
    {
        title: 'Real-Time Inventory Split Management',
        icon: '📦',
        desc: 'Never suffer from stock-outs or manual tally errors. Our system tracks case splits (case-to-bottle divisions), handles purchase orders, and alerts manager when items fall below custom thresholds.'
    },
    {
        title: 'Unified Sales & Tax Reporting',
        icon: '📊',
        desc: 'Review live transactions from anywhere. Gather real-time daily sales totals, labor cost metrics, and export compliant sales tax worksheets directly to your bookkeeping files.'
    },
    {
        title: 'Commission-Free Online Ordering',
        icon: '🍽️',
        desc: 'Stop giving away 30% of order totals. We build custom, mobile-friendly online ordering menus that print directly to your kitchen display terminals in real-time.'
    }
];

const faqs = [
    { q: 'What industries do your POS systems support?', a: 'We construct specialized packages for Dine-in Restaurants, Cafes & Bars, Retail Outlets, and Liquor/Convenience Stores requiring barcode scanning and age verification integrations.' },
    { q: 'Is there a contract or monthly software fee?', a: 'We coordinate upfront hardware/configuration setup ($3,000–$15,000 project fee). Monthly software subscriptions depend on registers count and processing integrations ($79-$149/mo).' },
    { q: 'Can we reuse our existing credit card processors?', a: 'Yes. Our POS systems support flat-rate merchant accounts or connect directly with Stripe Terminal, Clover, and TSYS platforms.' }
];

export default function POSSolutionsServicePage() {
    useEffect(() => {
        trackEvent('pos_solutions_view', { page: 'POS Solutions Service' });
        trackEvent('service_page_view', { service: 'POS Solutions' });
    }, []);

    const handleDemoClick = (btnLabel) => {
        trackEvent('pos_demo_request', { button: btnLabel });
        trackEvent('service_cta_click', { service: 'POS Solutions', button: btnLabel });
    };

    const handlePricingClick = (btnLabel) => {
        trackEvent('pricing_request', { button: btnLabel });
        trackEvent('service_cta_click', { service: 'POS Solutions', button: btnLabel });
    };

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.q,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.a
            }
        }))
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://openrize.com" },
            { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://openrize.com/services" },
            { "@type": "ListItem", "position": 3, "name": "POS Solutions", "item": "https://openrize.com/services/pos-solutions" }
        ]
    };

    return (
        <main>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            <PageHero
                title="POS & Operations Software"
                description="Turnkey point-of-sale systems ($3,000–$15,000) built for high-speed retail checkout and busy restaurant table coordination."
                backgroundImage="/services-tech.png"
            />

            {/* Sections grid */}
            <section className="container" style={{ padding: '6rem 0 3rem' }}>
                <div className={styles.sectionHeader}>
                    <p className={styles.eyebrow}>Operations Control</p>
                    <h2 className={styles.sectionTitle}>Everything You Need to Run Your Shop</h2>
                    <p className={styles.subText}>Our POS systems combine speed, offline reliability, and live reporting to help you coordinate inventory and build customer loyalty.</p>
                </div>
                <div className={styles.sectionsGrid}>
                    {sections.map((sect, i) => (
                        <div key={i} className={styles.sectionCard}>
                            <span className={styles.icon}>{sect.icon}</span>
                            <h3>{sect.title}</h3>
                            <p>{sect.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Case Studies proof */}
            <section className={styles.darkSection}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <p className={styles.eyebrow}>Client Success</p>
                        <h2 className={styles.sectionTitle}>Restaurant POS Case Study</h2>
                    </div>
                    <div className={styles.caseCard}>
                        <h4>Restaurant Operations Case Study</h4>
                        <h3>Foodies Choice Cafe Implementation</h3>
                        <p>Challenge: Delayed table orders during peak weekend rushes and high commission costs from delivery apps.</p>
                        <p>Solution: Installed Foodies POS table QR codes and online ordering platform.</p>
                        <p><strong>Result:</strong> $3,400 saved monthly in delivery fees and table order turnaround speeds improved by 18 minutes.</p>
                        <Link 
                            href="/case-studies/foodies-choice" 
                            className={styles.caseLink}
                            onClick={() => handleDemoClick('Foodies Choice Case Study')}
                        >
                            Read Case Study →
                        </Link>
                    </div>
                </div>
            </section>

            {/* FAQs */}
            <section className="container" style={{ padding: '6rem 0' }}>
                <div className={styles.sectionHeader}>
                    <p className={styles.eyebrow}>FAQ</p>
                    <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
                </div>
                <div className={styles.faqStack}>
                    {faqs.map((faq, i) => (
                        <div key={i} className={styles.faqCard}>
                            <h3>{faq.q}</h3>
                            <p>{faq.a}</p>
                        </div>
                    ))}
                </div>

                <div className={styles.finalCtaBlock}>
                    <h2>Ready to Streamline Your Checkout?</h2>
                    <p>Request a live screen demo to see inventory splits, loyalty menus, and online ordering in action, or ask for a custom pricing plan.</p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem', flexWrap: 'wrap' }}>
                        <Link 
                            href="/contact?reason=pos-demo" 
                            className="btn"
                            onClick={() => handleDemoClick('Book POS Demo')}
                        >
                            Book POS Demo
                        </Link>
                        <Link 
                            href="/contact?reason=pos-pricing" 
                            className={styles.secondaryBtn || 'btn'}
                            style={{ border: '2px solid var(--accent)', background: 'transparent', color: 'var(--text)' }}
                            onClick={() => handlePricingClick('Request POS Pricing')}
                        >
                            Request Pricing
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
