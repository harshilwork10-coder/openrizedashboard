'use client';

import { useEffect } from 'react';
import PageHero from '../../../components/PageHero/PageHero';
import Link from 'next/link';
import styles from './review-management.module.css';
import { trackEvent } from '../../../lib/analytics';

const painPoints = [
    { title: 'Low Ratings & Map drop-offs', desc: 'A 4.1-star rating or lower turns away up to 70% of local customers. Competitors with 4.8 stars win the search map pack.' },
    { title: 'No Review Requests', desc: 'Hoping customers leave reviews naturally results in only disgruntled clients writing reviews. Happy clients need a prompt.' },
    { title: 'Negative Reputation & Trust Leaks', desc: 'Modern shoppers review local business listings before calling. Zero reviews or unresolved complaints mean zero authority.' }
];

const solutions = [
    {
        title: 'Review Collection',
        desc: 'Send automated, clean text and email review invitations directly to customers checkout loops. We establish custom QR review codes for front-desks.'
    },
    {
        title: 'AI Replies',
        desc: 'Reply to every rating in seconds. Our AI-assisted review manager drafts contextual, brand-aligned replies to positive and negative testimonials.'
    },
    {
        title: 'Review Monitoring',
        desc: 'Track and parse new ratings across Google, Yelp, Facebook, and industry-specific directories. Never miss a customer mention.'
    },
    {
        title: 'Analytics Dashboard',
        desc: 'See all reviews in one central platform. Monitor sentiment patterns, request conversion metrics, and monthly growth indicators.'
    }
];

const faqs = [
    { q: 'Can I choose who receives a review request?', a: 'Yes. Our system can configure filters to request reviews from verified transactions or send internal feedback requests to resolve issues first.' },
    { q: 'Is this compatible with Google guidelines?', a: 'Yes. We follow Google TOS rules strictly. We help you make reviews frictionless without review-gating or paying for fake accounts.' },
    { q: 'How much does the ReviewManagement SaaS cost?', a: 'Pricing tiers run from $49/mo (standard request workflows) to $199/mo (full multi-channel dashboards and AI-replies).' }
];

export default function ReviewManagementServicePage() {
    useEffect(() => {
        trackEvent('review_platform_view', { page: 'Review Management Service' });
        trackEvent('service_page_view', { service: 'Review Management' });
    }, []);

    const handleCtaClick = (btnLabel) => {
        trackEvent('review_demo_request', { button: btnLabel });
        trackEvent('service_cta_click', { service: 'Review Management', button: btnLabel });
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
            { "@type": "ListItem", "position": 3, "name": "Review Management", "item": "https://openrize.com/services/review-management" }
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
                title="Review Management Systems"
                description="Take charge of your online reputation. Automate review invites, streamline ratings responses, and boost your local search search pack ranking."
                backgroundImage="/services-tech.png"
            />

            {/* Pain points section */}
            <section className="container" style={{ padding: '6rem 0 3rem' }}>
                <div className={styles.sectionHeader}>
                    <p className={styles.eyebrow}>The Reputation Bottleneck</p>
                    <h2 className={styles.sectionTitle}>Are Bad Reviews Hurting Your Sales?</h2>
                    <p className={styles.subText}>Customers trust online reviews as much as personal recommendations. Here are the common reputation challenges local businesses face:</p>
                </div>
                <div className={styles.painsGrid}>
                    {painPoints.map((pain, i) => (
                        <div key={i} className={styles.painCard}>
                            <span className={styles.crossIcon}>✗</span>
                            <h3>{pain.title}</h3>
                            <p>{pain.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Solutions section */}
            <section className={styles.darkSection}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <p className={styles.eyebrow}>Our Solution</p>
                        <h2 className={styles.sectionTitle}>A Unified Review Collection System</h2>
                    </div>
                    <div className={styles.solutionsGrid}>
                        {solutions.map((sol, i) => (
                            <div key={i} className={styles.solutionCard}>
                                <h3>{sol.title}</h3>
                                <p>{sol.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Case Studies proof */}
            <section className="container" style={{ padding: '6rem 0' }}>
                <div className={styles.sectionHeader}>
                    <p className={styles.eyebrow}>Case Study</p>
                    <h2 className={styles.sectionTitle}>Proven Reputation Growth</h2>
                </div>
                <div className={styles.caseCard}>
                    <h4>Local Services Case Study</h4>
                    <h3>Aura Reputation Audit</h3>
                    <p>Challenge: Had 1,000+ yearly clients but only 15 Google reviews, hurting map visibility.</p>
                    <p>Solution: Connected ReviewManagement SaaS invitations immediately after client bookings.</p>
                    <p><strong>Result:</strong> Rating improved from 4.1 to 4.8 stars in 3 months; reviews jumped from 15 to 240+.</p>
                    <Link 
                        href="/case-studies/aura-reviews" 
                        className={styles.caseLink}
                        onClick={() => handleCtaClick('Aura Reviews Case Study')}
                    >
                        Read Case Study →
                    </Link>
                </div>
            </section>

            {/* FAQs */}
            <section className={styles.darkSection}>
                <div className="container">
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
                        <h2>Ready to Boost Your Google Rating?</h2>
                        <p>Request a live dashboard demo and start a 14-day free trial of our ReviewManagement software.</p>
                        <div style={{ marginTop: '2rem' }}>
                            <Link 
                                href="/contact?reason=review-demo" 
                                className="btn"
                                onClick={() => handleCtaClick('Request Demo')}
                            >
                                Request Demo
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
