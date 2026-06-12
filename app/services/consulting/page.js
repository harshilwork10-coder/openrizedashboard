'use client';

import { useEffect } from 'react';
import PageHero from '../../../components/PageHero/PageHero';
import Link from 'next/link';
import styles from './consulting.module.css';
import { trackEvent } from '../../../lib/analytics';

const services = [
    {
        title: 'Digital Transformation',
        icon: '🔄',
        desc: 'Modernize legacy systems, migrate databases to secure cloud networks, and construct operational dashboards that keep your company agile.'
    },
    {
        title: 'Technology Selection',
        icon: '⚙️',
        desc: 'Audit your current software bills. We assist you in selecting and configuring the right CRM, POS, email marketing, and web tools to prevent licensing waste.'
    },
    {
        title: 'Process Improvement',
        icon: '📈',
        desc: 'Map administrative workflows, trace data movements, identify bottlenecks, and script automation blueprints that cut hours of manual work.'
    },
    {
        title: 'Growth Strategy',
        icon: '🚀',
        desc: 'Structure tiered pricing plans, design high-converting marketing funnels, and setup automated reviews loops to scale organic lead generation.'
    }
];

const faqs = [
    { q: 'What kind of businesses do you consult for?', a: 'We focus on small and growing businesses, local restaurants, retailers, and professional services firms looking to automate administration.' },
    { q: 'How long does a consulting engagement take?', a: 'Bespoke process audits and technology selections take 1–3 weeks. Ongoing fractional strategy consulting runs on monthly retainer contracts.' }
];

export default function ConsultingServicePage() {
    useEffect(() => {
        trackEvent('consulting_page_view', { page: 'Consulting Service' });
        trackEvent('service_page_view', { service: 'Consulting' });
    }, []);

    const handleStrategyClick = (btnLabel) => {
        trackEvent('strategy_session_request', { button: btnLabel });
        trackEvent('service_cta_click', { service: 'Consulting', button: btnLabel });
    };

    const handleLeadClick = (btnLabel) => {
        trackEvent('consulting_lead', { button: btnLabel });
        trackEvent('service_cta_click', { service: 'Consulting', button: btnLabel });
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
            { "@type": "ListItem", "position": 3, "name": "Consulting", "item": "https://openrize.com/services/consulting" }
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
                title="Technology & Growth Consulting"
                description="Align your technology investments, map out operational workflows, and scale your operations with modern strategy sessions."
                backgroundImage="/services-tech.png"
            />

            {/* Services List */}
            <section className="container" style={{ padding: '6rem 0 3rem' }}>
                <div className={styles.sectionHeader}>
                    <p className={styles.eyebrow}>Strategic Strategy</p>
                    <h2 className={styles.sectionTitle}>Operational Growth Consulting</h2>
                    <p className={styles.subText}>Generic agencies just build tools. Openrize audits your complete operational pipelines to design systems that maximize profit margins.</p>
                </div>
                <div className={styles.servicesGrid}>
                    {services.map((sol, i) => (
                        <div key={i} className={styles.serviceCard}>
                            <span className={styles.icon}>{sol.icon}</span>
                            <h3>{sol.title}</h3>
                            <p>{sol.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Case Studies proof */}
            <section className={styles.darkSection}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <p className={styles.eyebrow}>Client Success</p>
                        <h2 className={styles.sectionTitle}>Consulting in Action</h2>
                    </div>
                    <div className={styles.caseCard}>
                        <h4>Fintech Operations Case Study</h4>
                        <h3>Best Financial Technologies Setup</h3>
                        <p>Challenge: Payment provider required automated verification workflows to scale merchant approvals speed.</p>
                        <p>Solution: Designed custom compliance routing pipelines and automated KYC database updates.</p>
                        <p><strong>Result:</strong> Merchant onboarding turnaround decreased from 3 business days to under 4 hours.</p>
                        <Link 
                            href="/case-studies/best-fintech" 
                            className={styles.caseLink}
                            onClick={() => handleStrategyClick('Best Fintech Consulting Case Study')}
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
                    <h2>Ready to Optimize Your Technology?</h2>
                    <p>Schedule a strategy session to outline workflow blueprints, select target tools, and review automation goals.</p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem', flexWrap: 'wrap' }}>
                        <Link 
                            href="/contact?reason=strategy-session" 
                            className="btn"
                            onClick={() => handleStrategyClick('Schedule Strategy Session')}
                        >
                            Schedule Strategy Session
                        </Link>
                        <Link 
                            href="/contact?reason=consulting-lead" 
                            className={styles.secondaryBtn || 'btn'}
                            style={{ border: '2px solid var(--accent)', background: 'transparent', color: 'var(--text)' }}
                            onClick={() => handleLeadClick('Contact a Consultant')}
                        >
                            Contact a Consultant
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
