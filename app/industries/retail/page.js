'use client';

import { useEffect } from 'react';
import PageHero from '../../../components/PageHero/PageHero';
import Link from 'next/link';
import styles from '../industry-detail.module.css';
import { trackEvent } from '../../../lib/analytics';

const problems = [
    'Inventory issues causing catalog misalignment, double-selling, and manual stock updates.',
    'Low repeat customers because of no follow-up outreach, review loop, or loyalty program.',
    'Limited reporting on transactional details, tax returns, and daily sales metrics.'
];

const solutions = [
    { title: 'POS Systems', desc: 'Secure cloud register setup ($3,000–$15,000) that tracks stock levels, splits cases, and syncs transactions.' },
    { title: 'Workflow Automation', desc: 'Auto-sync shop sales to QuickBooks or Xero, and receive daily performance summaries in Slack.' },
    { title: 'Review Management', desc: 'Automate post-transaction reviews via SMS/Email templates, boosting ratings from 4.1 to 4.8 stars.' },
    { title: 'Website Development', desc: 'Design secure, custom Next.js e-commerce storefronts that load in under 1.5 seconds.' }
];

const faqs = [
    { q: 'Can you migrate our products from Shopify or WordPress?', a: 'Yes. We migrate product catalogs, customer logs, and transaction details with zero downtime.' },
    { q: 'How does the automated review invitation function?', a: 'When a customer checks out online or in-store, our pipeline dispatches a branded review invite link via SMS.' }
];

export default function RetailIndustryPage() {
    useEffect(() => {
        trackEvent('retail_view', { page: 'Retail Industry Page' });
        trackEvent('industry_page_view', { industry: 'Retail' });
    }, []);

    const handleCtaClick = (btnLabel) => {
        trackEvent('retail_cta_click', { button: btnLabel });
        trackEvent('retail_consultation_request', { button: btnLabel });
        trackEvent('industry_cta_click', { industry: 'Retail', button: btnLabel });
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
                title="E-commerce & local SEO for Retail"
                description="Custom-coded e-commerce storefronts, unified stock tracking, and automated Google ratings designed to grow retail sales."
                backgroundImage="/services-tech.png"
            />

            <section className="container" style={{ padding: '6rem 0' }}>
                <div className={styles.problemsBox}>
                    <h2>Common Retail Challenges</h2>
                    <ul className={styles.problemsList}>
                        {problems.map((prob, i) => (
                            <li key={i}>{prob}</li>
                        ))}
                    </ul>
                </div>

                <div className={styles.solutionsBox}>
                    <h2>Retail Growth Solutions</h2>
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
                    <h3>Ethnic Elegance Checkout Audit</h3>
                    <p>Challenge: Peak season cart drop-offs due to a slow-loading, template-based boutique site.</p>
                    <p>Solution: Designed a custom Next.js e-commerce store with single-page checkout workflows.</p>
                    <p><strong>Result:</strong> +140% mobile conversion rate, 35% reduction in checkout drop-offs, and 1.2s load speeds.</p>
                    <Link 
                        href="/case-studies/ethnic-elegance" 
                        className={styles.caseLink}
                        onClick={() => trackEvent('retail_case_study_click')}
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
                    <h2>Ready to Scale Your Retail Store?</h2>
                    <p>Schedule a strategy call to optimize your digital storefront and map out an e-commerce funnel.</p>
                    <div style={{ marginTop: '2rem' }}>
                        <Link 
                            href="/contact?reason=retail-funnel" 
                            className="btn"
                            onClick={() => handleCtaClick('Schedule Retail Consultation')}
                        >
                            Schedule Retail Consultation
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
