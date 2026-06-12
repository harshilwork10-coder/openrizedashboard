'use client';

import { useEffect } from 'react';
import PageHero from '../../../components/PageHero/PageHero';
import Link from 'next/link';
import styles from '../industry-detail.module.css';
import { trackEvent } from '../../../lib/analytics';

const problems = [
    'Outdated POS systems causing billing delays and service disruption during peak dinner hours.',
    'Poor online ordering systems that bleed 15% to 30% of sales in third-party delivery portal commissions.',
    'Low customer retention due to a lack of automated loyalty programs or customer databases.',
    'Negative reviews left unmanaged, lowering search engine maps visibility and trust.'
];

const solutions = [
    { title: 'Foodies POS Solutions', desc: 'Turnkey POS implementation ($3,000–$15,000) featuring custom floor mappings and multi-register sync.' },
    { title: 'Review Management Systems', desc: 'Automate post-transaction reviews via SMS/Email templates, boosting ratings from 4.1 to 4.8 stars.' },
    { title: 'Website Design & Menu Setup', desc: 'Create high-converting, mobile-friendly restaurant websites with commission-free online menus.' },
    { title: 'Loyalty Programs Integration', desc: 'Build customer lists automatically, track points, and send automated text campaigns to drive repeat visits.' }
];

const faqs = [
    { q: 'Can the online ordering system send orders directly to the kitchen?', a: 'Yes. Online orders print automatically at the kitchen station or pop up on the Kitchen Display System (KDS).' },
    { q: 'Is there a processing transaction contract?', a: 'No lock-in contracts. We support flat-rate merchant setups or integrate directly with Clover and TSYS terminal pipelines.' }
];

export default function RestaurantIndustryPage() {
    useEffect(() => {
        trackEvent('restaurant_view', { page: 'Restaurant Industry Page' });
        trackEvent('industry_page_view', { industry: 'Restaurants' });
    }, []);

    const handleCtaClick = (btnLabel) => {
        trackEvent('restaurant_cta_click', { button: btnLabel });
        trackEvent('industry_cta_click', { industry: 'Restaurants', button: btnLabel });
    };

    const handleDemoRequest = (btnLabel) => {
        trackEvent('restaurant_demo_request', { button: btnLabel });
        trackEvent('industry_cta_click', { industry: 'Restaurants', button: btnLabel });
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

    return (
        <main>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            <PageHero
                title="POS & Growth for Restaurants"
                description="Streamline table turnarounds, save thousands in third-party delivery fees, and build customer loyalty with Foodies POS Solutions."
                backgroundImage="/services-tech.png"
            />

            <section className="container" style={{ padding: '6rem 0' }}>
                <div className={styles.problemsBox}>
                    <h2>Common Dining Bottlenecks</h2>
                    <ul className={styles.problemsList}>
                        {problems.map((prob, i) => (
                            <li key={i}>{prob}</li>
                        ))}
                    </ul>
                </div>

                <div className={styles.solutionsBox}>
                    <h2>Custom Restaurant Solutions</h2>
                    <div className={styles.solutionsGrid}>
                        {solutions.map((sol, i) => (
                            <div key={i} className={styles.solCard}>
                                <h3>{sol.title}</h3>
                                <p>{sol.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={styles.caseHighlight}>
                    <h4>Case Study Highlight</h4>
                    <h3>Foodies Choice Cafe Implementation</h3>
                    <p>Challenge: Busy cafe lost order values to delivery commissions and suffered service delays.</p>
                    <p>Solution: Installed Foodies POS table QR codes and online ordering platform.</p>
                    <p><strong>Result:</strong> Saved $3,400 monthly in commission fees and table order turnaround speeds improved by 18 minutes.</p>
                    <Link 
                        href="/case-studies/foodies-choice" 
                        className={styles.caseLink}
                        onClick={() => handleCtaClick('Foodies Choice Case Study Link')}
                    >
                        Read Case Study →
                    </Link>
                </div>

                <div className={styles.faqSection}>
                    <h2>Frequently Asked Questions</h2>
                    <div className={styles.faqStack}>
                        {faqs.map((faq, i) => (
                            <div key={i} className={styles.faqCard}>
                                <h3>{faq.q}</h3>
                                <p>{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={styles.ctaBlock}>
                    <h2>Ready to Streamline Your Cafe or Restaurant?</h2>
                    <p>Schedule a live POS screen demo to align on floor mapping and online menu ordering setup.</p>
                    <div style={{ marginTop: '2rem' }}>
                        <Link 
                            href="/contact?reason=restaurant-demo" 
                            className="btn"
                            onClick={() => {
                                handleCtaClick('Book Restaurant Growth Demo');
                                handleDemoRequest('Book Restaurant Growth Demo');
                            }}
                        >
                            Book Restaurant Growth Demo
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
