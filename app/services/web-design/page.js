'use client';

import { useEffect } from 'react';
import PageHero from '../../../components/PageHero/PageHero';
import Link from 'next/link';
import styles from './web-design.module.css';
import { trackEvent } from '../../../lib/analytics';

const websiteProblems = [
    { title: 'Frustrating Mobile Speed', desc: 'Slow loading times lose customers. Over 50% of visitors leave if a page takes more than 3 seconds to load.' },
    { title: 'Poor Mobile Responsiveness', desc: 'Websites that stretch or break on smartphones alienate the majority of web traffic.' },
    { title: 'Outdated & Unprofessional Look', desc: 'First impressions matter. A dated website ruins credibility and drives leads straight to competitors.' },
    { title: 'Missing Lead Funnels', desc: 'If your site doesn\'t guide visitors to clear actions (bookings, forms), it\'s just a brochure.' },
    { title: 'Zero Google Search Visibility', desc: 'Without proper SEO foundations, potential clients can\'t find you in local search queries.' }
];

const openrizeProcess = [
    { step: '01', title: 'Discovery & Audit', desc: 'We map out your business goals, target audience, and identify competitor SEO gaps.' },
    { step: '02', title: 'Bespoke UI Design', desc: 'We design premium, brand-aligned layouts usingOutfit & Inter typography—no generic templates.' },
    { step: '03', title: 'Performance Coding', desc: 'We build your web pages using fast, secure, modern frameworks (like Next.js) with clean SEO code.' },
    { step: '04', title: 'QA & Mobile Check', desc: 'Rigorous cross-device QA testing ensuring 95+ PageSpeed scores and full mobile accessibility.' },
    { step: '05', title: 'Launch & SEO Schema', desc: 'We launch your new web presence, submit XML sitemaps to Search Console, and set up Google Schema.' }
];

const pricingTiers = [
    {
        name: 'Growth Package',
        price: '$2,500 - $5,000',
        desc: 'Ideal for local small businesses looking to establish a high-converting presence and capture reviews.',
        features: ['5 custom designed pages', 'Google Reviews Integration', 'Full Mobile Responsiveness', 'Local SEO Setup', '14-Day Delivery']
    },
    {
        name: 'Professional Tier',
        price: '$5,000 - $10,000',
        desc: 'Built for expanding brands and service providers requiring automation pipelines and deep content strategy.',
        features: ['Up to 12 custom pages', 'CRM / Calendly Integrations', 'Interactive Portfolio layouts', 'Custom Blog & CMS setup', 'Speed optimization (>95 score)']
    },
    {
        name: 'Enterprise Scale',
        price: '$10,000 - $15,000',
        desc: 'Tailored for large platforms, e-commerce stores, and custom software integrations requiring premium design.',
        features: ['Unlimited static pages', 'Stripe E-commerce Integration', 'Advanced workflow automation', 'Custom database portals', 'Priority emergency maintenance']
    }
];

const faqs = [
    { q: 'How long does a website project take?', a: 'Standard local business sites take 2–3 weeks. Complex custom e-commerce and automation-integrated systems take 4–6 weeks.' },
    { q: 'Is SEO included in the web design project?', a: 'Yes. Every project includes structured title tags, meta descriptions, image alt tags, schema markup, and XML sitemaps submitted to Google.' },
    { q: 'Do you offer ongoing updates and support?', a: 'Yes. We offer monthly Maintenance Plans ranging from $99–$499/mo that cover security updates, regular speed optimization, and backups.' }
];

export default function WebDesignServicePage() {
    useEffect(() => {
        trackEvent('portfolio_view', { page: 'Web Design Service' });
        trackEvent('service_page_view', { service: 'Web Design' });
    }, []);

    const handleCtaClick = (btnLabel) => {
        trackEvent('web_design_cta_click', { button: btnLabel });
        trackEvent('service_cta_click', { service: 'Web Design', button: btnLabel });
    };

    // FAQ Schema markup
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
            { "@type": "ListItem", "position": 3, "name": "Web Design", "item": "https://openrize.com/services/web-design" }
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
                title="Premium Custom Web Design"
                description="We design and develop high-converting, custom-coded websites ($2,500–$15,000) that rank on Google and capture client bookings."
                backgroundImage="/services-tech.png"
            />

            {/* Problems Section */}
            <section className="container" style={{ padding: '6rem 0 3rem' }}>
                <div className={styles.sectionHeader}>
                    <p className={styles.eyebrow}>The Reality Check</p>
                    <h2 className={styles.sectionTitle}>Is Your Website Costing You Customers?</h2>
                    <p className={styles.subText}>Most local websites fail because they neglect basic conversion principles. Here are the 5 most common website problems:</p>
                </div>
                <div className={styles.problemsGrid}>
                    {websiteProblems.map((prob, i) => (
                        <div key={i} className={styles.problemCard}>
                            <span className={styles.crossIcon}>✗</span>
                            <h3>{prob.title}</h3>
                            <p>{prob.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Process Section */}
            <section className={styles.darkSection}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <p className={styles.eyebrow}>The Openrize Process</p>
                        <h2 className={styles.sectionTitle}>How We Build Your Digital Presence</h2>
                        <p className={styles.subText}>Our agile development roadmap ensures your design is delivered on-time, optimized for speed, and ready to capture leads.</p>
                    </div>
                    <div className={styles.processGrid}>
                        {openrizeProcess.map((proc, i) => (
                            <div key={i} className={styles.processCard}>
                                <div className={styles.stepNum}>{proc.step}</div>
                                <h3>{proc.title}</h3>
                                <p>{proc.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Portfolio References */}
            <section className="container" style={{ padding: '6rem 0 3rem' }}>
                <div className={styles.sectionHeader}>
                    <p className={styles.eyebrow}>Proven Results</p>
                    <h2 className={styles.sectionTitle}>Real Systems. Real Conversions.</h2>
                </div>
                <div className={styles.portfolioGrid}>
                    <div className={styles.portfolioCard}>
                        <h4>E-commerce Case Study</h4>
                        <h3>Ethnic Elegance Store</h3>
                        <p>A high-performing Next.js bridal catalog with streamlined checkout workflows.</p>
                        <p><strong>Result:</strong> +140% mobile conversion rate and 1.2s load speeds.</p>
                        <Link href="/case-studies/ethnic-elegance" className={styles.caseLink} onClick={() => handleCtaClick('Ethnic Elegance Case Study Link')}>Read Case Study →</Link>
                    </div>
                    <div className={styles.portfolioCard}>
                        <h4>Restaurant POS Case Study</h4>
                        <h3>Foodies Choice System</h3>
                        <p>Custom table mapping and online menu ordering directly on the site.</p>
                        <p><strong>Result:</strong> $3,400 saved monthly in UberEats commission fees.</p>
                        <Link href="/case-studies/foodies-choice" className={styles.caseLink} onClick={() => handleCtaClick('Foodies Choice Case Study Link')}>Read Case Study →</Link>
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section className={styles.darkSection}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <p className={styles.eyebrow}>Transparent Pricing</p>
                        <h2 className={styles.sectionTitle}>Website Project Investment Models</h2>
                    </div>
                    <div className={styles.pricingGrid}>
                        {pricingTiers.map((tier, i) => (
                            <div key={i} className={styles.pricingCard}>
                                <h3>{tier.name}</h3>
                                <div className={styles.priceNum}>{tier.price}</div>
                                <p className={styles.pricingDesc}>{tier.desc}</p>
                                <ul className={styles.pricingFeatures}>
                                    {tier.features.map((feat, idx) => (
                                        <li key={idx}>✓ {feat}</li>
                                    ))}
                                </ul>
                                <Link 
                                    href="/contact?reason=web-design-project" 
                                    className="btn" 
                                    style={{ width: '100%', textAlign: 'center', marginTop: 'auto' }}
                                    onClick={() => handleCtaClick(`Pricing Tier Get Started: ${tier.name}`)}
                                >
                                    Get Started
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQs Section */}
            <section className="container" style={{ padding: '6rem 0' }}>
                <div className={styles.sectionHeader}>
                    <p className={styles.eyebrow}>Common Questions</p>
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
                    <h2>Ready to Build a High-Converting Website?</h2>
                    <p>Schedule a strategy booking call to map out your digital funnel and start generating leads.</p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
                        <Link 
                            href="/contact?type=calendly" 
                            className="btn"
                            onClick={() => handleCtaClick('Calendly Consultation')}
                        >
                            Book Calendly Consultation
                        </Link>
                        <Link 
                            href="/contact?type=message" 
                            className={styles.secondaryBtn}
                            onClick={() => handleCtaClick('Message Form')}
                        >
                            Send Us a Message
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
