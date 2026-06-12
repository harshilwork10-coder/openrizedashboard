'use client';

import { useEffect } from 'react';
import { notFound } from 'next/navigation';
import { getCaseStudyBySlug } from '../../../lib/case-studies';
import PageHero from '../../../components/PageHero/PageHero';
import Link from 'next/link';
import styles from './case-study-detail.module.css';
import { trackEvent } from '../../../lib/analytics';

export default function CaseStudyDetailPage({ params }) {
    const { slug } = params;
    const study = getCaseStudyBySlug(slug);

    if (!study) {
        notFound();
    }

    useEffect(() => {
        // Track case study view
        trackEvent('case_study_view', { client: study.client, slug: study.slug });

        // Scroll depth tracking (50% threshold)
        let scrollTracked = false;
        const handleScroll = () => {
            if (scrollTracked) return;
            const scrollY = window.scrollY;
            const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
            if (pageHeight <= 0) return;
            
            const scrollPercentage = (scrollY / pageHeight) * 100;
            if (scrollPercentage >= 50) {
                scrollTracked = true;
                trackEvent('case_study_scroll', { client: study.client, slug: study.slug, depth: '50%' });
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [study]);

    const handleCtaClick = (btnLabel) => {
        trackEvent('case_study_cta_click', { button: btnLabel, client: study.client });
        trackEvent('contact_from_case_study', { button: btnLabel, client: study.client });
    };

    // Helper to get service links based on category
    const getCategoryLinks = (category) => {
        switch (category) {
            case 'Immigration':
                return {
                    industryLink: '/industries/immigration',
                    industryLabel: 'Immigration Industry Hub',
                    serviceLink: '/services/web-design',
                    serviceLabel: 'Custom Website Design'
                };
            case 'Restaurants':
                return {
                    industryLink: '/industries/restaurants',
                    industryLabel: 'Restaurant Growth Solutions',
                    serviceLink: '/services/pos-solutions',
                    serviceLabel: 'Point of Sale Systems'
                };
            case 'SaaS':
                return {
                    industryLink: '/services/review-management',
                    industryLabel: 'Review Management Systems',
                    serviceLink: '/services/automation',
                    serviceLabel: 'Workflow Automations'
                };
            case 'Logistics':
                return {
                    industryLink: '/industries/logistics',
                    industryLabel: 'Logistics Sourcing Center',
                    serviceLink: '/services/automation',
                    serviceLabel: 'API Integration & Automations'
                };
            case 'Fintech':
                return {
                    industryLink: '/industries/professional-services',
                    industryLabel: 'Professional Services',
                    serviceLink: '/services/consulting',
                    serviceLabel: 'Technology Strategy Consulting'
                };
            case 'Retail':
                return {
                    industryLink: '/industries/retail',
                    industryLabel: 'Retail Optimization Portal',
                    serviceLink: '/services/web-design',
                    serviceLabel: 'E-commerce Custom Web Design'
                };
            default:
                return {
                    industryLink: '/industries/professional-services',
                    industryLabel: 'Professional Services Hub',
                    serviceLink: '/services/automation',
                    serviceLabel: 'Automation Services'
                };
        }
    };

    const links = getCategoryLinks(study.category);

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": `What challenge did ${study.client} face?`,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": study.challenge
                }
            },
            {
                "@type": "Question",
                "name": `What solution did Openrize build for ${study.client}?`,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": study.solution
                }
            },
            {
                "@type": "Question",
                "name": `What results were achieved by ${study.client}?`,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": study.results
                }
            }
        ]
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://openrize.com"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "Case Studies",
                "item": "https://openrize.com/case-studies"
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": study.client,
                "item": `https://openrize.com/case-studies/${study.slug}`
            }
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
                title={study.client}
                description={`${study.industry} | Case Study`}
                backgroundImage="/services-tech.png"
            />

            <section className="container" style={{ padding: '6rem 0' }}>
                <div className={styles.detailGrid}>
                    <div className={styles.leftCol}>
                        <div className={styles.card}>
                            <h3>Client Profile</h3>
                            <p><strong>Industry:</strong> {study.industry}</p>
                            <p><strong>Partner Focus:</strong> Growth Systems & Automation</p>
                        </div>

                        <div className={styles.card} style={{ marginTop: '2rem' }}>
                            <h3>Technologies Deployed</h3>
                            <div className={styles.tags}>
                                {study.technology.map((tech, i) => (
                                    <span key={i} className={styles.tag}>{tech}</span>
                                ))}
                            </div>
                        </div>

                        <div className={styles.card} style={{ marginTop: '2rem' }}>
                            <h3>SEO Connections</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.9rem' }}>
                                <Link href={links.industryLink} className={styles.caseLink}>
                                    View {links.industryLabel} →
                                </Link>
                                <Link href={links.serviceLink} className={styles.caseLink}>
                                    Explore {links.serviceLabel} →
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className={styles.rightCol}>
                        <div className={styles.detailSection}>
                            <h2>The Challenge</h2>
                            <p className={styles.detailText}>{study.challenge}</p>
                        </div>

                        <div className={styles.detailSection}>
                            <h2>The Openrize Solution</h2>
                            <p className={styles.detailText}>{study.solution}</p>
                        </div>

                        <div className={`${styles.detailSection} ${styles.resultBlock}`}>
                            <h2>Operational Results & Metrics</h2>
                            <p className={styles.resultText}>{study.results}</p>
                        </div>

                        <div className={styles.mockupContainer}>
                            <h3>Visual System Outline</h3>
                            <div className={styles.mockupGraphic}>
                                <div className={styles.mockupHeader}>
                                    <span className={styles.dot}></span>
                                    <span className={styles.dot}></span>
                                    <span className={styles.dot}></span>
                                    <span className={styles.mockupTitle}>{study.client} Client Interface</span>
                                </div>
                                <div className={styles.mockupBody}>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>System status: 🟢 Active and syncing with local database APIs</p>
                                    <div className={styles.miniResults}>
                                        <p>📈 {study.results.split(',')[0]}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className={styles.actions}>
                            <Link 
                                href={study.ctaLink} 
                                className="btn"
                                onClick={() => handleCtaClick(study.ctaText)}
                            >
                                {study.ctaText}
                            </Link>
                            <Link href="/case-studies" className={styles.backLink}>
                                ← Back to Case Studies
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
