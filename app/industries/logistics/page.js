'use client';

import { useEffect } from 'react';
import PageHero from '../../../components/PageHero/PageHero';
import Link from 'next/link';
import styles from '../industry-detail.module.css';
import { trackEvent } from '../../../lib/analytics';

const problems = [
    'Manual workflows requiring dispatchers to manually check shipping status updates on ocean and rail portals.',
    'Reporting inefficiencies with scattered container milestones, customs holds, and delay logs.',
    'Customer communication lag when shipping exceptions or border customs hold notices occur.'
];

const solutions = [
    { title: 'Workflow Automation', desc: 'Aggregate carrier tracking endpoints and Make/Zapier connections to dispatch SMS exceptions alerts automatically.' },
    { title: 'Custom Dashboards', desc: 'Secure tracking portals displaying container locations, documentation checklists, and billing integrations in one view.' },
    { title: 'Website Development & API Sync', desc: 'Create logistics tracking websites that let cargo clients track shipping milestones in real-time.' }
];

const faqs = [
    { q: 'What shipping APIs do you integrate with?', a: 'We regularly hook into major tracking providers (including project44, ocean carrier endpoints, and DHL/FedEx API structures).' },
    { q: 'Can this alert customs brokers automatically?', a: 'Yes. We program custom webhook triggers that dispatch compliance files to customs agents when cargo enters destination waters.' }
];

export default function LogisticsIndustryPage() {
    useEffect(() => {
        trackEvent('logistics_view', { page: 'Logistics Industry Page' });
        trackEvent('industry_page_view', { industry: 'Logistics' });
    }, []);

    const handleCtaClick = (btnLabel) => {
        trackEvent('logistics_cta_click', { button: btnLabel });
        trackEvent('logistics_consultation_request', { button: btnLabel });
        trackEvent('industry_cta_click', { industry: 'Logistics', button: btnLabel });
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
                title="Workflow & Tracking for Logistics"
                description="Connect shipment tracking APIs, automate exception SMS alerts, and aggregate compliance documents to cut transport delays."
                backgroundImage="/services-tech.png"
            />

            <section className="container" style={{ padding: '6rem 0' }}>
                <div className={styles.problemsBox}>
                    <h2>Common Logistics Bottlenecks</h2>
                    <ul className={styles.problemsList}>
                        {problems.map((prob, i) => (
                            <li key={i}>{prob}</li>
                        ))}
                    </ul>
                </div>

                <div className={styles.solutionsBox}>
                    <h2>Logistics Operational Solutions</h2>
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
                    <h3>GlobalBridge Supply Tracking Pipeline</h3>
                    <p>Challenge: Sourcing coordinator manually verified container updates on ocean portals, causing notification lag.</p>
                    <p>Solution: Connected carrier tracking endpoints to SMS/email alert databases.</p>
                    <p><strong>Result:</strong> 80% reduction in tracking staff overhead and 40% fewer customs delays.</p>
                    <Link 
                        href="/case-studies/globalbridge-logistics" 
                        className={styles.caseLink}
                        onClick={() => trackEvent('logistics_case_study_click')}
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
                    <h2>Ready to Automate Your Cargo Tracking?</h2>
                    <p>Schedule a strategy call to map out a freight API data sync and automatic notification pipeline.</p>
                    <div style={{ marginTop: '2rem' }}>
                        <Link 
                            href="/contact?reason=logistics-automation" 
                            className="btn"
                            onClick={() => handleCtaClick('Schedule Logistics Consultation')}
                        >
                            Schedule Logistics Consultation
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
