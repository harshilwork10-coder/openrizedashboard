'use client';

import { motion } from 'framer-motion';
import styles from './ServiceHighlights.module.css';
import AnimatedSection from '../AnimatedSection';
import Link from 'next/link';
import { trackEvent } from '../../lib/analytics';

const services = [
    {
        title: 'Website Design',
        icon: '💻',
        desc: 'Custom, high-converting websites ($2,500–$15,000) built for small businesses, restaurants, and professional services.',
        link: '/services/web-design'
    },
    {
        title: 'Automation',
        icon: '🤖',
        desc: 'Connect your CRMs, billing, and project management apps to eliminate manual data entry and save hours daily.',
        link: '/services/automation'
    },
    {
        title: 'AI Marketing',
        icon: '🚀',
        desc: 'Deploy page-aware AI copywriting, ad hook generation, and machine-learning ad campaigns to maximize ROI.',
        link: '/services/ai-marketing'
    },
    {
        title: 'Review Management',
        icon: '⭐',
        desc: 'Aggregate and automate reviews via SMS/Email templates to build your local search ranking and online authority.',
        link: '/services/review-management'
    },
    {
        title: 'POS Solutions',
        icon: '🧾',
        desc: 'Custom food & retail POS systems ($3,000–$15,000) with table maps, online ordering, and live inventory breaks.',
        link: '/services/pos-solutions'
    },
    {
        title: 'Consulting',
        icon: '📊',
        desc: 'Expert technology strategy, process audits, and ongoing software maintenance plans ($99–$499/mo).',
        link: '/services#consulting'
    }
];

export default function ServiceHighlights() {
    const handleCardClick = (title) => {
        trackEvent('service_card_click', { service: title });
    };

    const handleCtaClick = (title) => {
        trackEvent('service_cta_click', { service: title, label: 'Explore Solutions' });
    };

    return (
        <section className={styles.section} id="services">
            <div className="container">
                <AnimatedSection>
                    <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                        <p className="text-gradient" style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 'bold', marginBottom: '0.5rem' }}>Our Services</p>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                            Core Capabilities Built to Grow Your Business
                        </h2>
                    </div>

                    <div className={styles.grid}>
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                className={styles.card}
                                whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(139, 69, 19, 0.1)' }}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                onClick={() => handleCardClick(service.title)}
                                style={{ cursor: 'pointer' }}
                            >
                                <div className={styles.icon}>{service.icon}</div>
                                <h3 className={styles.title}>{service.title}</h3>
                                <p className={styles.desc}>{service.desc}</p>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: 'auto' }}>
                                    <Link 
                                        href={service.link} 
                                        className={styles.link}
                                        onClick={(e) => {
                                            e.stopPropagation(); // prevent card click event firing twice
                                            handleCtaClick(service.title);
                                        }}
                                    >
                                        Learn More →
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </AnimatedSection>
            </div>
        </section>
    );
}
