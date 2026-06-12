'use client';

import { useEffect } from 'react';
import PageHero from '../../../components/PageHero/PageHero';
import Link from 'next/link';
import styles from '../industry-detail.module.css';
import { trackEvent } from '../../../lib/analytics';

const problems = [
    'Poor lead generation and lack of high-converting landing pages for visa applicants.',
    'Scattered inquiry tracking across sheets and emails, leading to lost follow-up opportunities.',
    'Time-consuming appointment management and manual document retrieval from clients.'
];

const solutions = [
    { title: 'Website Design & Document Portals', desc: 'Secure client upload portals that validate file uploads and checklist steps, reducing border frictions.' },
    { title: 'CRM Automation', desc: 'Auto-route inbound inquiries to visa advisers, trigger immediate replies, and sync case documents.' },
    { title: 'Lead Funnels & Checklists', desc: 'Pre-screen visa candidates automatically to ensure only qualified applicants schedule bookings.' },
    { title: 'Review Management', desc: 'Automate ratings request campaigns to build local search map authority for your consultancy.' }
];

const faqs = [
    { q: 'Is the document storage secure?', a: 'Yes. Every file is stored using AES-256 cloud encryption, restricted user permissions, and secure backup controls.' },
    { q: 'Can this integrate with Cal.com for interview prep scheduling?', a: 'Yes. We connect online calendar systems, allowing clients to schedule preparation calls once checklist steps are complete.' }
];

export default function ImmigrationIndustryPage() {
    useEffect(() => {
        trackEvent('immigration_view', { page: 'Immigration Industry Page' });
        trackEvent('industry_page_view', { industry: 'Immigration' });
    }, []);

    const handleCtaClick = (btnLabel) => {
        trackEvent('immigration_cta_click', { button: btnLabel });
        trackEvent('immigration_consultation_request', { button: btnLabel });
        trackEvent('industry_cta_click', { industry: 'Immigration', button: btnLabel });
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
                title="Workflow & Portals for Immigration"
                description="Secure document upload portals, automated client checklists, and SMS status updates designed to streamline application filings."
                backgroundImage="/services-tech.png"
            />

            <section className="container" style={{ padding: '6rem 0' }}>
                <div className={styles.problemsBox}>
                    <h2>Common Visa Filing Bottlenecks</h2>
                    <ul className={styles.problemsList}>
                        {problems.map((prob, i) => (
                            <li key={i}>{prob}</li>
                        ))}
                    </ul>
                </div>

                <div className={styles.solutionsBox}>
                    <h2>Consulting Portal Solutions</h2>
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
                    <h3>Matrix Visas Application Pipeline</h3>
                    <p>Challenge: Standard visa application intake took weeks due to document checks via email.</p>
                    <p>Solution: Designed custom client document portals and automated CRM status updates.</p>
                    <p><strong>Result:</strong> Dropped application processing times by 72% and scaled lead conversions by 150%.</p>
                    <Link 
                        href="/case-studies/matrix-visas" 
                        className={styles.caseLink}
                        onClick={() => trackEvent('immigration_case_study_click')}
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
                    <h2>Ready to Automate Your Immigration Office?</h2>
                    <p>Schedule a strategy call to map out a document upload portal and automated checklist funnel.</p>
                    <div style={{ marginTop: '2rem' }}>
                        <Link 
                            href="/contact?reason=immigration-portal" 
                            className="btn"
                            onClick={() => handleCtaClick('Book Growth Consultation')}
                        >
                            Book Growth Consultation
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
