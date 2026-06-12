'use client';

import { useEffect } from 'react';
import PageHero from '../../../components/PageHero/PageHero';
import Link from 'next/link';
import styles from '../industry-detail.module.css';
import { trackEvent } from '../../../lib/analytics';

const problems = [
    'Lack of lead generation and standard onboarding funnels to capture prospects.',
    'Manual processes for billing, invoice tracking, past-due reminders, and follow-ups.',
    'Weak digital presence that fails to demonstrate domain authority and capture reviews.'
];

const solutions = [
    { title: 'Workflow Automation', desc: 'Sync Stripe payments, create automated QuickBooks invoices, and dispatch text/email reminders for outstanding fees.' },
    { title: 'Web Design', desc: 'Design premium, bespoke Next.js websites ($2,500–$15,000) that convert traffic into consultations.' },
    { title: 'AI Marketing', desc: 'Deploy automated ad copywriting, SEO audits, and content planners that keep your pipeline active.' },
    { title: 'Review Management', desc: 'Build local search map authority by automating client review requests after projects close.' }
];

const faqs = [
    { q: 'Can this integrate with our current project management software?', a: 'Yes. We connect HubSpot/Salesforce CRMs with tools like Asana, Monday, and ClickUp using Zapier and webhooks.' },
    { q: 'How does automated billing reminders function?', a: 'When a payment falls past-due in Stripe, our pipeline dispatches email/SMS reminders, pausing once marked paid.' }
];

export default function ProfessionalServicesIndustryPage() {
    useEffect(() => {
        trackEvent('prof_services_view', { page: 'Professional Services Industry Page' });
        trackEvent('industry_page_view', { industry: 'Professional Services' });
    }, []);

    const handleCtaClick = (btnLabel) => {
        trackEvent('prof_services_cta_click', { button: btnLabel });
        trackEvent('prof_services_consultation_request', { button: btnLabel });
        trackEvent('industry_cta_click', { industry: 'Professional Services', button: btnLabel });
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
                title="Automation for Professional Services"
                description="CRM setups, automated invoicing syncs, and custom calendar schedules designed to streamline agency and consultant administration."
                backgroundImage="/services-tech.png"
            />

            <section className="container" style={{ padding: '6rem 0' }}>
                <div className={styles.problemsBox}>
                    <h2>Common Operational Bottlenecks</h2>
                    <ul className={styles.problemsList}>
                        {problems.map((prob, i) => (
                            <li key={i}>{prob}</li>
                        ))}
                    </ul>
                </div>

                <div className={styles.solutionsBox}>
                    <h2>Custom Professional Solutions</h2>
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
                    <h3>Vibe Ad Studio Operations Scale</h3>
                    <p>Challenge: Team spent 15+ hours weekly manually drafting ad copywriting hooks and variants.</p>
                    <p>Solution: Designed custom AI Marketing Studio integrations that crawled landing page URLs to generate copy.</p>
                    <p><strong>Result:</strong> Copy production increased by 500% and administrative writing time fell by 50 hours/month.</p>
                    <Link 
                        href="/case-studies/vibe-ad-studio" 
                        className={styles.caseLink}
                        onClick={() => trackEvent('prof_services_case_study_click')}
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
                    <h2>Ready to Streamline Your Agency or Firm?</h2>
                    <p>Schedule a strategy call to map out a custom CRM, billing, and scheduling automation plan.</p>
                    <div style={{ marginTop: '2rem' }}>
                        <Link 
                            href="/contact?reason=professional-consultation" 
                            className="btn"
                            onClick={() => handleCtaClick('Schedule Strategy Session')}
                        >
                            Schedule Strategy Session
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
