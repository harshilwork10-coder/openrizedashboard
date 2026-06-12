'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './ProductsHighlight.module.css';
import AnimatedSection from '../AnimatedSection';
import Link from 'next/link';
import { trackEvent } from '../../lib/analytics';

const products = [
    {
        title: 'ReviewManagement SaaS',
        badge: 'Automate Reputation',
        price: '$49 - $199 / mo',
        desc: 'Request, monitor, and display Google Reviews automatically via SMS/Email campaign workflows. Boost local search authority.',
        features: ['SMS & Email invites', 'Testimonial widgets', 'Auto-review responses'],
        link: '/products#review-management'
    },
    {
        title: 'AI Marketing Studio',
        badge: 'Generative Marketing',
        price: '$29 - $199 / mo',
        desc: 'Extract ad hooks, copy formats, and creative landing assets directly from any URL. Driven by advanced page-aware LLMs.',
        features: ['Instant URL-to-copy', 'Tone selection & testing', 'Proven marketing hooks'],
        link: '/products#marketing-studio'
    },
    {
        title: 'Foodies POS Projects',
        badge: 'Restaurant Software',
        price: '$3,000 - $15,000',
        desc: 'Turnkey POS implementation with custom floor table mappings, cloud inventory, unified online ordering, and loyalty rewards.',
        features: ['Table layout mapping', 'Online order integration', 'Kitchen display system'],
        link: '/products#foodies-pos'
    },
    {
        title: 'Buddy I Know A Guy',
        badge: 'Service Directory',
        price: 'Contact for Access',
        desc: 'A premium connector network matching growing businesses with vetted, high-performing independent contractors and specialists.',
        features: ['Pre-vetted specialists', 'Fast project matches', 'Direct introduction loops'],
        link: '/products#buddy-network'
    }
];

export default function ProductsHighlight() {
    useEffect(() => {
        // Track product view event on mount
        trackEvent('product_view', { section: 'Homepage Grid' });
    }, []);

    const handleDemoClick = (productName) => {
        trackEvent('demo_click', { product: productName, label: 'Get Started' });
    };

    const handleProductClick = (productName) => {
        trackEvent('product_click', { product: productName, label: 'Details Link' });
    };

    return (
        <section className={styles.section} id="products">
            <div className="container">
                <AnimatedSection>
                    <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                        <p className="text-gradient" style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 'bold', marginBottom: '0.5rem' }}>Our Software & Products</p>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                            Engineered Products Built for Growth
                        </h2>
                    </div>

                    <div className={styles.grid}>
                        {products.map((product, index) => (
                            <motion.div
                                key={index}
                                className={styles.card}
                                whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(160, 82, 45, 0.1)' }}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <span className={styles.badge}>{product.badge}</span>
                                <h3 className={styles.title}>{product.title}</h3>
                                <div className={styles.price}>{product.price}</div>
                                <p className={styles.desc}>{product.desc}</p>
                                <ul className={styles.featureList}>
                                    {product.features.map((feat, i) => (
                                        <li key={i}>✓ {feat}</li>
                                    ))}
                                </ul>
                                <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto', paddingTop: '1.5rem' }}>
                                    <Link 
                                        href="/contact" 
                                        className={styles.ctaBtn}
                                        onClick={() => handleDemoClick(product.title)}
                                    >
                                        Get Started
                                    </Link>
                                    <Link 
                                        href={product.link} 
                                        className={styles.learnLink}
                                        onClick={() => handleProductClick(product.title)}
                                    >
                                        Details →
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
