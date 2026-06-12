'use client';

import Link from 'next/link';
import styles from './Hero.module.css';
import { motion } from 'framer-motion';
import { trackEvent } from '../../lib/analytics';

const services = [
    { icon: '💻', title: 'High-Converting Web Design', desc: 'Custom website projects designed to turn visitors into leads.' },
    { icon: '🤖', title: 'Business Workflow Automation', desc: 'Save hours by connecting your apps and automating workflows.' },
    { icon: '⭐', title: 'Automated Review SaaS', desc: 'Reputation tools that boost your Google reviews and local rankings.' },
    { icon: '🚀', title: 'AI Marketing Studio', desc: 'Scale marketing creatives and copy testing with generative AI.' },
];

const Hero = () => {
    const handlePrimaryClick = () => {
        trackEvent('hero_primary_cta_click', {
            label: 'Book Consultation',
            destination: '/contact?type=calendly'
        });
    };

    const handleSecondaryClick = () => {
        trackEvent('hero_secondary_cta_click', {
            label: 'Explore Services',
            destination: '#services'
        });
    };

    return (
        <section className={styles.hero}>
            <div className={styles.grid}></div>
            <div className={`container ${styles.content}`} style={{ position: 'relative', zIndex: 2 }}>

                {/* Left — Software Services */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                    className={styles.servicesBlock}
                >
                    <p className={styles.servicesEyebrow}>Growth Solutions</p>
                    <h2 className={styles.servicesHeading}>
                        <span className="text-gradient">Get More Customers, Reviews, and Revenue</span> — Without the Tech Headache
                    </h2>
                    <p className={styles.servicesSubtext}>
                        Openrize helps local businesses build high-converting websites, automate manual processes, and run smart growth systems — effortlessly.
                    </p>
                    <ul className={styles.servicesList}>
                        {services.map((svc, i) => (
                            <motion.li
                                key={svc.title}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: 0.4 + i * 0.1, ease: 'easeOut' }}
                                className={styles.serviceItem}
                            >
                                <span className={styles.serviceIcon}>{svc.icon}</span>
                                <div>
                                    <strong className={styles.serviceTitle}>{svc.title}</strong>
                                    <p className={styles.serviceDesc}>{svc.desc}</p>
                                </div>
                            </motion.li>
                        ))}
                    </ul>
                </motion.div>

                {/* Center — Visual Device Placeholder */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                    className={styles.globeWrapper}
                >
                    <div className={styles.globeInner}>
                        <img src="/contact-tech.png" alt="AI, Automation and Growth Systems for Businesses" className={styles.globeImage} style={{ borderRadius: '12px' }} />
                    </div>
                </motion.div>

                {/* Right — Hero Title & Actions */}
                <div className={styles.textBlock}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className={styles.badge}
                    >
                        AI, Automation & Growth Solutions
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                        className={styles.title}
                    >
                        Grow Faster With <span className="text-gradient">AI, Automation & Digital Systems</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
                        className={styles.description}
                    >
                        Openrize helps businesses scale through websites, automation, reputation management, AI-powered marketing, and custom business solutions.
                    </motion.p>

                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '1.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                        <span>⭐⭐⭐⭐⭐ 4.9/5 Rating</span> | <span>Over 50+ Systems Deployed</span>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
                        className={styles.actions}
                    >
                        <Link 
                            href="/contact?type=calendly" 
                            className="btn"
                            onClick={handlePrimaryClick}
                        >
                            Book Consultation
                        </Link>
                        <Link 
                            href="#services" 
                            className={styles.secondaryLink}
                            onClick={handleSecondaryClick}
                        >
                            Explore Services &rarr;
                        </Link>
                    </motion.div>
                </div>

            </div>
        </section>
    );
};

export default Hero;
