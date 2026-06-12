'use client';

import { useEffect } from 'react';
import PageHero from '../../../components/PageHero/PageHero';
import Link from 'next/link';
import styles from './automation.module.css';
import { trackEvent } from '../../../lib/analytics';

const solutions = [
    {
        title: 'CRM Automation',
        icon: '👥',
        desc: 'Keep your pipelines organized. Automatically log leads, assign tags, route opportunities to sales reps, and trigger SMS follow-ups instantly.',
        bullets: ['Automated lead routing & assignment', 'Instant SMS/Email lead notifications', 'Pipeline status change actions', 'HubSpot, Salesforce & custom CRM sync']
    },
    {
        title: 'Email & Marketing Automation',
        icon: '✉️',
        desc: 'Nurture clients without lifting a finger. Deploy automated drip sequences, customer onboarding flows, and customer review requests after transactions.',
        bullets: ['Onboarding and welcome sequences', 'Abandoned cart & booking recovery', 'Post-purchase review requests', 'ActiveCampaign, Mailchimp & Klaviyo setups']
    },
    {
        title: 'Reporting & Invoicing Automation',
        icon: '📊',
        desc: 'Ditch manual data exports. Generate automated PDF reports, sync invoice entries to Quickbooks or Xero, and receive real-time notifications in Slack.',
        bullets: ['Auto-synced Stripe & QuickBooks billing', 'Daily summary reports to email/Slack', 'Multi-channel analytics dashboards', 'Error-free database sync and exports']
    },
    {
        title: 'Custom Workflow Integration',
        icon: '🤖',
        desc: 'Connect the apps your team uses daily. We construct custom Make/Zapier automation blueprints and code dedicated webhooks to sync databases.',
        bullets: ['Make.com & Zapier workspace optimization', 'Bespoke webhooks and API triggers', 'Data duplication elimination', 'Legacy system connections']
    }
];

const faqs = [
    { q: 'What software platforms do you automate?', a: 'We regularly integrate CRMs (HubSpot, Salesforce, Pipedrive), billing systems (Stripe, QuickBooks), booking platforms (Calendly, Cal.com), and productivity tools (Slack, Google Workspace, Airtable) using Make, Zapier, and custom API connections.' },
    { q: 'How much time can workflow automation save?', a: 'Our clients average a savings of 10 to 15 hours per week per administrator by automating lead entry, invoice syncs, status updates, and report generation.' },
    { q: 'How do you ensure data security during integrations?', a: 'We strictly follow API security standards, utilize OAuth token authentications, configure environment variables securely, and run thorough testing in sandbox environments before deployment.' }
];

export default function AutomationServicePage() {
    useEffect(() => {
        trackEvent('service_page_view', { service: 'Automation' });
    }, []);

    const handleCtaClick = (btnLabel) => {
        trackEvent('automation_cta_click', { button: btnLabel });
        trackEvent('service_cta_click', { service: 'Automation', button: btnLabel });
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
            { "@type": "ListItem", "position": 3, "name": "Automation", "item": "https://openrize.com/services/automation" }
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
                title="Business Workflow Automation"
                description="Help SMBs and professional services streamline operations, connect databases, and eliminate manual administration through modern automated workflows."
                backgroundImage="/services-tech.png"
            />

            {/* Target Clients & Pain points */}
            <section className="container" style={{ padding: '6rem 0 3rem' }}>
                <div className={styles.sectionHeader}>
                    <p className={styles.eyebrow}>Eliminate Manual Work</p>
                    <h2 className={styles.sectionTitle}>Stop Wasting Time on Repetitive Tasks</h2>
                    <p className={styles.subText}>If your employees are manually copying data between sheets, sending individual follow-ups, or running manual billing updates, your business is losing efficiency. We build error-free automated systems.</p>
                </div>
            </section>

            {/* Solutions Grid */}
            <section className={styles.darkSection}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <p className={styles.eyebrow}>Our Solutions</p>
                        <h2 className={styles.sectionTitle}>Enterprise-Grade Automations Built for SMBs</h2>
                    </div>
                    <div className={styles.solutionsGrid}>
                        {solutions.map((sol, i) => (
                            <div key={i} className={styles.solutionCard}>
                                <div className={styles.cardHeader}>
                                    <span className={styles.icon}>{sol.icon}</span>
                                    <h3>{sol.title}</h3>
                                </div>
                                <p>{sol.desc}</p>
                                <ul className={styles.bulletList}>
                                    {sol.bullets.map((bullet, idx) => (
                                        <li key={idx}>✓ {bullet}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Case Studies proof */}
            <section className="container" style={{ padding: '6rem 0' }}>
                <div className={styles.sectionHeader}>
                    <p className={styles.eyebrow}>Case Studies</p>
                    <h2 className={styles.sectionTitle}>Automation in Action</h2>
                </div>
                <div className={styles.caseStack}>
                    <div className={styles.caseCard}>
                        <div>
                            <h4>Logistics Automation</h4>
                            <h3>GlobalBridge Supply Pipeline</h3>
                            <p>Challenge: Manually tracking international shipments and documenting compliance updates delayed clients notifications.</p>
                            <p>Solution: Built automated API tracking pipelines and SMS notifications triggered by geographic coordinates.</p>
                            <p><strong>Result:</strong> 80% reduction in manual tracking hours and 40% reduction in custom hold-ups.</p>
                            <Link href="/case-studies/globalbridge-logistics" className={styles.caseLink} onClick={() => handleCtaClick('GlobalBridge Sourcing Automation Case Study Link')}>Read Case Study →</Link>
                        </div>
                    </div>
                    <div className={styles.caseCard}>
                        <div>
                            <h4>Healthcare Scheduling</h4>
                            <h3>CareFlow Diagnostics Patient Portal</h3>
                            <p>Challenge: Clinic coordinators spent hours managing phone appointments and notifying diagnostic test results.</p>
                            <p>Solution: Integrated automated HIPAA-compliant booking loops and instant portal text result triggers.</p>
                            <p><strong>Result:</strong> Clinic phone volume fell by 60% and appointment booking errors dropped to zero.</p>
                            <Link href="/case-studies/careflow-diagnostics" className={styles.caseLink} onClick={() => handleCtaClick('CareFlow Diagnostics Healthcare Case Study Link')}>Read Case Study →</Link>
                        </div>
                    </div>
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
                        <h2>Ready to Optimize Your Systems?</h2>
                        <p>Book a free 30-minute operational workflow audit. We will review your current systems and hand you a custom automation plan.</p>
                        <div style={{ marginTop: '2rem' }}>
                            <Link href="/contact?reason=automation-assessment" className="btn" onClick={() => handleCtaClick('Schedule Automation Assessment')}>
                                Schedule Automation Assessment
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
