'use client';

import { useEffect } from 'react';
import PageHero from '../../../components/PageHero/PageHero';
import Link from 'next/link';
import styles from './ai-marketing.module.css';
import { trackEvent } from '../../../lib/analytics';

const features = [
    {
        title: 'Blog Generation',
        icon: '✍️',
        desc: 'Generate high-quality, long-form industry blog posts targeted at specific search queries. Our models analyze keyword rankings to write readable, SEO-optimized copy.'
    },
    {
        title: 'Social Content Engine',
        icon: '📱',
        desc: 'Never run out of social ideas. Instantly produce Twitter threads, LinkedIn thought-leadership posts, and Instagram captions tailored to your brand voice.'
    },
    {
        title: 'Optimized Ad Copy',
        icon: '🎯',
        desc: 'Write high-converting ads for Google, Facebook, and LinkedIn. Generate AIDA/PAS frameworks and headline variations designed to boost CTR.'
    },
    {
        title: 'Automated SEO Audits',
        icon: '🔍',
        desc: 'Understand what\'s holding your site back. Crawl landing pages automatically to locate missing alt tags, header structures, and internal linking opportunities.'
    },
    {
        title: 'Smart Content Calendar',
        icon: '📅',
        desc: 'Plan, schedule, and organize your marketing workflows. Maintain a consistent content schedule with automated prompts and platform integrations.'
    }
];

const faqs = [
    { q: 'How does page-aware AI copywriting work?', a: 'Our AI crawls your landing page URL, extracts your unique selling propositions, reviews competitor angles, and outputs target-matched copy in seconds.' },
    { q: 'Does AI-generated content rank on Google?', a: 'Yes. Google ranks content based on quality, relevance, and value. By blending keyword research with structured headings, our AI helps you construct search-compliant blogs.' },
    { q: 'Can I choose different brand tones?', a: 'Yes. You can select multiple writing styles (e.g. Bold, Professional, Friendly, Creative) to match your company brand guidelines.' }
];

export default function AIMarketingServicePage() {
    useEffect(() => {
        trackEvent('marketing_consultation', { page: 'AI Marketing Service' });
        trackEvent('service_page_view', { service: 'AI Marketing' });
    }, []);

    const handleCtaClick = (btnLabel) => {
        trackEvent('audit_request', { button: btnLabel });
        trackEvent('service_cta_click', { service: 'AI Marketing', button: btnLabel });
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
            { "@type": "ListItem", "position": 3, "name": "AI Marketing", "item": "https://openrize.com/services/ai-marketing" }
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
                title="AI Marketing & Content Solutions"
                description="Scale your organic and paid marketing funnel. Deploy automated copy, audits, and social planners designed to book client consultations."
                backgroundImage="/services-tech.png"
            />

            {/* Features section */}
            <section className="container" style={{ padding: '6rem 0 3rem' }}>
                <div className={styles.sectionHeader}>
                    <p className={styles.eyebrow}>AI-Driven Growth</p>
                    <h2 className={styles.sectionTitle}>Bespoke Marketing Capabilities</h2>
                    <p className={styles.subText}>Manual creative writing takes hours. We build and integrate intelligent marketing systems that scale your content production in seconds.</p>
                </div>
                <div className={styles.featuresGrid}>
                    {features.map((feat, i) => (
                        <div key={i} className={styles.featureCard}>
                            <span className={styles.icon}>{feat.icon}</span>
                            <h3>{feat.title}</h3>
                            <p>{feat.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Case Studies proof */}
            <section className={styles.darkSection}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <p className={styles.eyebrow}>Success Stories</p>
                        <h2 className={styles.sectionTitle}>AI Marketing Case Study</h2>
                    </div>
                    <div className={styles.caseCard}>
                        <h4>Agency Optimization Case Study</h4>
                        <h3>Vibe Ad Studio Campaign</h3>
                        <p>Challenge: Marketing writers spent 15+ hours weekly drafting creative hooks and ad copy split-tests.</p>
                        <p>Solution: Deployed an automated AI copywriting platform that crawled URLs and generated multi-variant AIDA outlines.</p>
                        <p><strong>Result:</strong> Scaled copywriting drafts output by 500%, dropping creative writing hours by 50 hours/month.</p>
                        <Link href="/case-studies/vibe-ad-studio" className={styles.caseLink} onClick={() => handleCtaClick('Vibe Ad Studio Case Study')}>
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
                    <h2>Ready to Scale Your Marketing?</h2>
                    <p>Schedule a strategy booking call to map out an automated content engine that drives customers to your business.</p>
                    <div style={{ marginTop: '2rem' }}>
                        <Link 
                            href="/contact?reason=marketing-audit" 
                            className="btn"
                            onClick={() => handleCtaClick('Request Marketing Audit')}
                        >
                            Request Marketing Audit
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
