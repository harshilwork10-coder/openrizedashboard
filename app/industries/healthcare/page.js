'use client';

import { useEffect } from 'react';
import PageHero from '../../../components/PageHero/PageHero';
import Link from 'next/link';
import styles from '../industry-detail.module.css';
import { trackEvent } from '../../../lib/analytics';

const problems = [
    'Patient communication delays, resulting in missed appointments and phone tag.',
    'Reputation management challenges, with low visibility on Google Maps and unverified rating lists.',
    'Manual appointment workflows that waste staff hours handling intake schedules and reminders.'
];

const solutions = [
    { title: 'Workflow Automation', desc: 'Secure SMS alerts trigger automatically to notify patient when diagnostic reports are ready in their portal, dropping coordinator overhead by 60%.' },
    { title: 'Review Management', desc: 'Automate HIPAA-compliant review request invitations after visits to grow your practice reputation.' },
    { title: 'Website Development', desc: 'Configure customized online calendar portals that integrate with doctor availability rosters.' }
];

const faqs = [
    { q: 'Is the appointment scheduler HIPAA-compliant?', a: 'Yes. We utilize encrypted data pipelines, secure user access controls, and HIPAA-compliant host environments to protect healthcare data.' },
    { q: 'Can this integrate with our current Electronic Health Record (EHR) software?', a: 'Yes. We connect with standard EHR platforms using secure FHIR API endpoints and custom webhooks.' }
];

export default function HealthcareIndustryPage() {
    useEffect(() => {
        trackEvent('healthcare_view', { page: 'Healthcare Industry Page' });
        trackEvent('industry_page_view', { industry: 'Healthcare' });
    }, []);

    const handleCtaClick = (btnLabel) => {
        trackEvent('healthcare_cta_click', { button: btnLabel });
        trackEvent('healthcare_assessment_request', { button: btnLabel });
        trackEvent('industry_cta_click', { industry: 'Healthcare', button: btnLabel });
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
                title="Workflow & Portals for Healthcare"
                description="Secure appointment scheduling portals, HIPAA-compliant hosting, and automated SMS diagnostic report updates designed to cut admin overhead."
                backgroundImage="/services-tech.png"
            />

            <section className="container" style={{ padding: '6rem 0' }}>
                <div className={styles.problemsBox}>
                    <h2>Common Medical Operations Bottlenecks</h2>
                    <ul className={styles.problemsList}>
                        {problems.map((prob, i) => (
                            <li key={i}>{prob}</li>
                        ))}
                    </ul>
                </div>

                <div className={styles.solutionsBox}>
                    <h2>Healthcare Workflow Solutions</h2>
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
                    <h3>CareFlow Diagnostics Patient Portal</h3>
                    <p>Challenge: Clinic coordinators spent hours managing phone appointments and notifying diagnostic test results manually.</p>
                    <p>Solution: Integrated automated HIPAA-compliant booking loops and instant portal text result alerts.</p>
                    <p><strong>Result:</strong> Clinic phone volume fell by 60% and appointment booking errors dropped to zero.</p>
                    <Link 
                        href="/case-studies/careflow-diagnostics" 
                        className={styles.caseLink}
                        onClick={() => trackEvent('healthcare_case_study_click')}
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
                    <h2>Ready to Automate Your Medical Clinic?</h2>
                    <p>Schedule a strategy call to map out a HIPAA-compliant portal and patient alert workflow.</p>
                    <div style={{ marginTop: '2rem' }}>
                        <Link 
                            href="/contact?reason=healthcare-consultation" 
                            className="btn"
                            onClick={() => handleCtaClick('Request Practice Assessment')}
                        >
                            Request Practice Assessment
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
